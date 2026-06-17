'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * CivetEnvironment — Three.js terrain mesh with cursor ripple system
 * 
 * The civet is NEVER rendered — only its environmental impact is shown:
 * - Terrain ripples outward from click position
 * - 3 Electric Blue nodes form a "civet path"
 * - Path fades with 0.4s easing (scent trail dissipation)
 */
export default function CivetEnvironment() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0B1F3B, 0.0015);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.set(0, 80, 120);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Dynamic LOD: fewer vertices on mobile
    const isMobile = window.innerWidth < 768;
    const segments = isMobile ? 60 : 100;

    // Terrain Mesh
    const geometry = new THREE.PlaneGeometry(300, 300, segments, segments);
    geometry.rotateX(-Math.PI / 2);

    const material = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uNavy: { value: new THREE.Color(0x0B1F3B) },
        uElectric: { value: new THREE.Color(0x00B8FF) },
        uRippleCenter: { value: new THREE.Vector2(0.5, 0.5) },
        uRippleTime: { value: -1.0 },
      },
      vertexShader: `
        uniform float uTime;
        uniform vec2 uRippleCenter;
        uniform float uRippleTime;
        varying float vElevation;
        varying float vRippleInfluence;
        
        void main() {
          vec3 pos = position;
          
          // Base terrain undulation (1.5% height variation)
          float wave1 = sin(pos.x * 0.02 + uTime * 0.15) * 0.8;
          float wave2 = sin(pos.z * 0.03 + uTime * 0.1) * 0.5;
          float wave3 = sin((pos.x + pos.z) * 0.015 + uTime * 0.08) * 0.3;
          pos.y += (wave1 + wave2 + wave3) * 0.6;
          
          // Ripple from cursor (civet movement impact)
          if (uRippleTime >= 0.0) {
            float dist = distance(pos.xz, (uRippleCenter - 0.5) * 300.0);
            float rippleAge = uRippleTime;
            float rippleRadius = rippleAge * 40.0;
            float rippleWidth = 15.0;
            float ripple = exp(-pow(dist - rippleRadius, 2.0) / rippleWidth) 
                         * sin(dist * 0.3 - rippleAge * 8.0) 
                         * exp(-rippleAge * 2.0) * 2.0;
            pos.y += ripple;
            vRippleInfluence = abs(ripple) * 0.5;
          } else {
            vRippleInfluence = 0.0;
          }
          
          vElevation = pos.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uNavy;
        uniform vec3 uElectric;
        varying float vElevation;
        varying float vRippleInfluence;
        
        void main() {
          vec3 color = mix(uNavy, uNavy * 1.2, (vElevation + 2.0) * 0.25);
          color = mix(color, uElectric, vRippleInfluence * 0.4);
          float alpha = 0.06 + vRippleInfluence * 0.12;
          gl_FragColor = vec4(color, alpha);
        }
      `,
      depthWrite: false,
    });

    const terrain = new THREE.Mesh(geometry, material);
    terrain.position.y = -10;
    scene.add(terrain);

    // Ambient light
    scene.add(new THREE.AmbientLight(0x00B8FF, 0.02));

    // Moonlight
    const moonlight = new THREE.DirectionalLight(0x4488cc, 0.05);
    moonlight.position.set(0, 100, 50);
    scene.add(moonlight);

    // State
    const ripples: { x: number; z: number; time: number; strength: number }[] = [];
    const paths: THREE.Line[] = [];
    const clock = new THREE.Clock();
    let rafId = 0;

    // Create civet path (3 Electric Blue nodes)
    const createCivetPath = (worldX: number, worldZ: number) => {
      const elapsed = clock.getElapsedTime();
      const points: THREE.Vector3[] = [];
      for (let i = 0; i < 3; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = i * 5;
        points.push(new THREE.Vector3(
          worldX + Math.cos(angle) * dist,
          0.5 + Math.random() * 0.3,
          worldZ + Math.sin(angle) * dist
        ));
      }
      const pathGeom = new THREE.BufferGeometry().setFromPoints(points);
      const pathMat = new THREE.LineBasicMaterial({
        color: 0x00B8FF,
        transparent: true,
        opacity: 0.3,
        linewidth: 1,
      });
      const path = new THREE.Line(pathGeom, pathMat);
      path.userData.createdAt = elapsed;
      scene.add(path);
      paths.push(path);
    };

    // Animation loop
    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Update terrain uniforms
      const mat = terrain.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = elapsed;

      // Subtle camera sway (observation)
      camera.position.x = Math.sin(elapsed * 0.05) * 5;
      camera.position.z = 120 + Math.cos(elapsed * 0.03) * 3;
      camera.lookAt(0, 0, 0);

      // Process ripples
      if (ripples.length > 0) {
        const latestRipple = ripples[ripples.length - 1];
        const rippleAge = elapsed - latestRipple.time;
        if (rippleAge < 2.0) {
          mat.uniforms.uRippleCenter.value.set(latestRipple.x, latestRipple.z);
          mat.uniforms.uRippleTime.value = rippleAge;
        } else {
          mat.uniforms.uRippleTime.value = -1.0;
          ripples.length = 0;
        }
      }

      // Clean up old paths
      for (let i = paths.length - 1; i >= 0; i--) {
        const path = paths[i];
        const age = elapsed - (path.userData.createdAt || 0);
        if (age > 0.8) {
          scene.remove(path);
          path.geometry.dispose();
          (path.material as THREE.LineBasicMaterial).dispose();
          paths.splice(i, 1);
        } else {
          (path.material as THREE.LineBasicMaterial).opacity = Math.max(0, 0.3 * (1 - age / 0.8));
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    // Throttled ripple creation
    let lastRippleTime = 0;
    const handleClick = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastRippleTime < 800) return;
      lastRippleTime = now;

      const worldX = (e.clientX / window.innerWidth - 0.5) * 300;
      const worldZ = (e.clientY / window.innerHeight - 0.5) * 300;

      ripples.push({
        x: e.clientX / window.innerWidth,
        z: e.clientY / window.innerHeight,
        time: clock.getElapsedTime(),
        strength: 1.0,
      });

      createCivetPath(worldX, worldZ);
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (hasFinePointer) {
      window.addEventListener('click', handleClick, { passive: true });
    }
    window.addEventListener('resize', handleResize, { passive: true });

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      if (hasFinePointer) {
        window.removeEventListener('click', handleClick);
      }
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      renderer.domElement.remove();
      geometry.dispose();
      material.dispose();
      paths.forEach(p => {
        p.geometry.dispose();
        (p.material as THREE.LineBasicMaterial).dispose();
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.5 }}
      aria-hidden="true"
    />
  );
}
