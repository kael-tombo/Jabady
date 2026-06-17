'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import InstancedTrees from './InstancedTrees';

/**
 * ForestEnvironment — Enhanced abstract Madagascar night forest
 *
 * v4 Enhancements:
 * - Reflective obsidian terrain with CubeCamera
 * - Volumetric god rays through forest canopy
 * - Cursor-ground interaction (Electric Blue glow pool)
 * - Falling leaf particles
 * - Terrain ripple system (civet footstep impact)
 * - Sky dome with GLSL shader (gradient, stars, aurora)
 * - Firefly particles with pulse and drift
 * - InstancedMesh trees for performance
 */

interface ForestProps {
  quality: 'high' | 'medium' | 'low';
  scrollProgress: number;
  /** Normalized cursor position for ground interaction */
  cursorPosition?: { x: number; y: number };
  /** Civet world position for terrain ripples */
  civetPosition?: THREE.Vector3;
}

// ─── Reflective Obsidian Terrain ────────────────────────────────────
function ObsidianTerrain({ quality, scrollProgress }: {
  quality: 'high' | 'medium' | 'low';
  scrollProgress: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { gl, scene } = useThree();

  // Create CubeCamera imperatively for reflections
  const cubeCamera = useMemo(() => {
    if (quality !== 'high') return null;
    const renderTarget = new THREE.WebGLCubeRenderTarget(128, {
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
    });
    const camera = new THREE.CubeCamera(0.1, 100, renderTarget);
    camera.position.set(0, 0.5, -15);
    return camera;
  }, [quality]);

  // Custom terrain shader with obsidian reflection + ripples
  const terrainMat = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uScrollProgress: { value: 0 },
      uBaseColor: { value: new THREE.Color(0x060d18) },
      uReflectColor: { value: new THREE.Color(0x00B8FF) },
      uReflectIntensity: { value: 0.3 },
      uRippleCenter1: { value: new THREE.Vector3(0, 0, 0) },
      uRippleCenter2: { value: new THREE.Vector3(2, 0, -5) },
      uRippleTime1: { value: 0 },
      uRippleTime2: { value: 0 },
      uCursorPos: { value: new THREE.Vector2(0.5, 0.5) },
      uHasCursor: { value: 0 },
    },
    vertexShader: `
      uniform float uTime;
      uniform float uScrollProgress;
      uniform vec3 uRippleCenter1;
      uniform vec3 uRippleCenter2;
      uniform float uRippleTime1;
      uniform float uRippleTime2;

      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec2 vUv;
      varying float vDistToRipple1;
      varying float vDistToRipple2;

      void main() {
        vec3 pos = position;

        // Subtle terrain undulation
        float wave = sin(pos.x * 0.3 + uTime * 0.2) * cos(pos.y * 0.2 + uTime * 0.15) * 0.15;
        pos.z += wave;

        // Ripple effect from civet footsteps
        float dist1 = distance(pos.xz, uRippleCenter1.xz);
        float dist2 = distance(pos.xz, uRippleCenter2.xz);

        if (uRippleTime1 > 0.0) {
          float rippleRadius = uRippleTime1 * 3.0;
          float rippleWidth = 0.5;
          float ripple1 = exp(-pow(dist1 - rippleRadius, 2.0) / rippleWidth) *
                         sin(dist1 * 8.0 - uRippleTime1 * 12.0) *
                         exp(-uRippleTime1 * 2.0);
          pos.z += ripple1 * 0.08;
        }
        if (uRippleTime2 > 0.0) {
          float rippleRadius2 = uRippleTime2 * 3.0;
          float rippleWidth2 = 0.5;
          float ripple2 = exp(-pow(dist2 - rippleRadius2, 2.0) / rippleWidth2) *
                         sin(dist2 * 8.0 - uRippleTime2 * 12.0) *
                         exp(-uRippleTime2 * 2.0);
          pos.z += ripple2 * 0.08;
        }

        vWorldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
        vNormal = normalize(normalMatrix * normal);
        vUv = uv;
        vDistToRipple1 = dist1;
        vDistToRipple2 = dist2;

        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uBaseColor;
      uniform vec3 uReflectColor;
      uniform float uReflectIntensity;
      uniform vec2 uCursorPos;
      uniform float uHasCursor;

      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec2 vUv;
      varying float vDistToRipple1;
      varying float vDistToRipple2;

      void main() {
        // Base obsidian color with subtle variation
        vec3 color = uBaseColor;
        color += vec3(0.01, 0.02, 0.04) * sin(vWorldPos.x * 0.5 + uTime * 0.1);

        // Fresnel-like reflection at glancing angles
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 3.0);
        color += uReflectColor * fresnel * uReflectIntensity;

        // Electric Blue reflection pools scattered on the terrain
        float pool1 = exp(-pow(vWorldPos.x + 3.0, 2.0) * 0.1) * exp(-pow(vWorldPos.z + 10.0, 2.0) * 0.05);
        float pool2 = exp(-pow(vWorldPos.x - 5.0, 2.0) * 0.08) * exp(-pow(vWorldPos.z + 20.0, 2.0) * 0.04);
        float pool3 = exp(-pow(vWorldPos.x + 1.0, 2.0) * 0.12) * exp(-pow(vWorldPos.z + 35.0, 2.0) * 0.06);
        float pools = (pool1 + pool2 + pool3) * (0.6 + 0.4 * sin(uTime * 0.8));
        color += uReflectColor * pools * 0.15;

        // Cursor-ground interaction — Electric Blue glow follows the cursor
        if (uHasCursor > 0.5) {
          // Map cursor to world XZ
          float cursorWorldX = (uCursorPos.x - 0.5) * 20.0;
          float cursorWorldZ = -uCursorPos.y * 40.0 - 5.0;
          float cursorDist = distance(vWorldPos.xz, vec2(cursorWorldX, cursorWorldZ));
          float cursorGlow = exp(-cursorDist * cursorDist * 0.3) * 0.25;
          color += uReflectColor * cursorGlow;
        }

        // Pulsing env map intensity
        float pulse = 0.6 + sin(uTime * 0.5) * 0.15;

        gl_FragColor = vec4(color * pulse, 0.75);
      }
    `,
    transparent: true,
    side: THREE.DoubleSide,
  }), []);

  useFrame((state) => {
    terrainMat.uniforms.uTime.value = state.clock.elapsedTime;
    terrainMat.uniforms.uScrollProgress.value = scrollProgress;

    // Update CubeCamera for reflections every 4th frame on high quality
    if (cubeCamera && Math.floor(state.clock.elapsedTime * 15) % 4 === 0) {
      // Hide terrain mesh before rendering cube map to avoid self-reflection
      if (meshRef.current) meshRef.current.visible = false;
      cubeCamera.update(gl, scene);
      if (meshRef.current) meshRef.current.visible = true;
    }
  });

  const terrainResolution = quality === 'high' ? 1 : quality === 'medium' ? 0.5 : 0.3;

  return (
    <>
      {/* CubeCamera added to scene imperatively */}
      {cubeCamera && <primitive object={cubeCamera} />}
      <mesh
        ref={meshRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.15, -15]}
        receiveShadow
        material={terrainMat}
      >
        <planeGeometry args={[
          50, 70,
          Math.round(30 * terrainResolution),
          Math.round(40 * terrainResolution)
        ]} />
      </mesh>
    </>
  );
}

// ─── Volumetric God Rays ────────────────────────────────────────────
function GodRays({ quality }: { quality: 'high' | 'medium' | 'low' }) {
  const groupRef = useRef<THREE.Group>(null);
  const rayCount = quality === 'high' ? 6 : quality === 'medium' ? 3 : 0;

  const rayData = useMemo(() => {
    if (rayCount === 0) return [];
    const rays: { position: [number, number, number]; rotation: [number, number, number]; scale: [number, number, number]; opacity: number }[] = [];
    for (let i = 0; i < rayCount; i++) {
      const x = (Math.random() - 0.5) * 16;
      const z = -Math.random() * 30 - 3;
      const angle = -0.15 + Math.random() * 0.3;
      rays.push({
        position: [x, 6, z],
        rotation: [0, 0, angle],
        scale: [0.5 + Math.random() * 0.8, 8 + Math.random() * 4, 1],
        opacity: 0.015 + Math.random() * 0.02,
      });
    }
    return rays;
  }, [rayCount]);

  const rayMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0x00B8FF,
    transparent: true,
    opacity: 0.02,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;

    // Gentle sway of god rays
    groupRef.current.children.forEach((child, i) => {
      child.position.x += Math.sin(time * 0.1 + i * 1.5) * 0.002;
      (child as THREE.Mesh).material = rayMat;
    });

    // Pulse opacity
    (rayMat as THREE.MeshBasicMaterial).opacity = 0.015 + Math.sin(time * 0.3) * 0.008;
  });

  if (rayCount === 0) return null;

  return (
    <group ref={groupRef}>
      {rayData.map((ray, i) => (
        <mesh key={i} position={ray.position} rotation={ray.rotation} scale={ray.scale} material={rayMat}>
          <planeGeometry args={[1, 1]} />
        </mesh>
      ))}
    </group>
  );
}

// ─── Cursor Ground Interaction ──────────────────────────────────────
function CursorGroundLight({ cursorPosition }: { cursorPosition?: { x: number; y: number } }) {
  const lightRef = useRef<THREE.PointLight>(null);
  const poolRef = useRef<THREE.Mesh>(null);
  const poolMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0x00B8FF,
    transparent: true,
    opacity: 0.06,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), []);

  useFrame(() => {
    if (!cursorPosition || !lightRef.current || !poolRef.current) return;

    // Map normalized cursor to world coordinates
    const worldX = (cursorPosition.x - 0.5) * 20;
    const worldZ = -cursorPosition.y * 40 - 5;

    // Smooth follow
    lightRef.current.position.x += (worldX - lightRef.current.position.x) * 0.05;
    lightRef.current.position.z += (worldZ - lightRef.current.position.z) * 0.05;

    poolRef.current.position.x += (worldX - poolRef.current.position.x) * 0.05;
    poolRef.current.position.z += (worldZ - poolRef.current.position.z) * 0.05;

    // Pulse
    const pulse = 0.04 + Math.sin(performance.now() * 0.003) * 0.02;
    (poolRef.current.material as THREE.MeshBasicMaterial).opacity = pulse;
  });

  return (
    <>
      <pointLight
        ref={lightRef}
        position={[0, 0.3, -10]}
        color={0x00B8FF}
        intensity={0.4}
        distance={8}
      />
      <mesh
        ref={poolRef}
        position={[0, -0.12, -10]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={poolMat}
      >
        <circleGeometry args={[1.5, 24]} />
      </mesh>
    </>
  );
}

// ─── Falling Leaf Particles ─────────────────────────────────────────
function FallingLeaves({ quality }: { quality: 'high' | 'medium' | 'low' }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = quality === 'high' ? 40 : quality === 'medium' ? 20 : 0;

  const [positions, velocities, phases, rotations] = useMemo(() => {
    if (count === 0) return [new Float32Array(0), new Float32Array(0), new Float32Array(0), new Float32Array(0)];

    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    const rot = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = Math.random() * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50 - 5;

      // Slow downward drift with horizontal sway
      vel[i * 3] = (Math.random() - 0.5) * 0.3;
      vel[i * 3 + 1] = -(0.2 + Math.random() * 0.3);
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.1;

      ph[i] = Math.random() * Math.PI * 2;
      rot[i] = Math.random() * Math.PI * 2;
    }
    return [pos, vel, ph, rot];
  }, [count]);

  const geometry = useMemo(() => {
    if (count === 0) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions, count]);

  const material = useMemo(() => {
    if (count === 0) return null;
    return new THREE.PointsMaterial({
      color: 0x0B1F3B,
      size: 0.08,
      transparent: true,
      opacity: 0.35,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current || !geometry || count === 0) return;
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;

      // Apply velocity with sway
      posAttr.array[idx] += (velocities[idx] + Math.sin(time * 0.5 + phases[i]) * 0.1) * dt;
      posAttr.array[idx + 1] += velocities[idx + 1] * dt;
      posAttr.array[idx + 2] += velocities[idx + 2] * dt;

      // Reset when leaf hits ground
      if (posAttr.array[idx + 1] < -0.2) {
        posAttr.array[idx] = (Math.random() - 0.5) * 30;
        posAttr.array[idx + 1] = 12 + Math.random() * 5;
        posAttr.array[idx + 2] = (Math.random() - 0.5) * 50 - 5;
      }
    }
    posAttr.needsUpdate = true;

    // Pulse opacity
    (pointsRef.current.material as THREE.PointsMaterial).opacity =
      0.25 + Math.sin(time * 0.6) * 0.1;
  });

  if (count === 0 || !geometry || !material) return null;

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

// ─── Firefly Particles (enhanced dust with pulsing) ──────────────
function FireflyParticles({ quality }: { quality: 'high' | 'medium' | 'low' }) {
  const particlesRef = useRef<THREE.Points>(null);
  const count = quality === 'high' ? 300 : quality === 'medium' ? 150 : 60;

  const [positions, phases] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = Math.random() * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 55;
      ph[i] = Math.random() * Math.PI * 2;
    }
    return [pos, ph];
  }, [count]);

  const particleMat = useMemo(() => new THREE.PointsMaterial({
    color: 0x00B8FF,
    size: quality === 'high' ? 0.06 : 0.04,
    transparent: true,
    opacity: 0.3,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), [quality]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  useFrame((state) => {
    if (!particlesRef.current) return;
    const time = state.clock.elapsedTime;
    const posAttr = particlesRef.current.geometry.attributes.position;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      // Gentle floating motion
      posAttr.array[idx] += Math.sin(time * 0.2 + phases[i]) * 0.001;
      posAttr.array[idx + 1] += Math.sin(time * 0.3 + phases[i] * 2) * 0.0008;
      posAttr.array[idx + 2] += Math.cos(time * 0.15 + phases[i]) * 0.0005;

      // Wrap around if too far
      if (posAttr.array[idx + 1] > 12) posAttr.array[idx + 1] = 0;
      if (posAttr.array[idx + 1] < 0) posAttr.array[idx + 1] = 12;
    }
    posAttr.needsUpdate = true;

    // Pulse opacity for firefly effect
    (particlesRef.current.material as THREE.PointsMaterial).opacity =
      0.2 + Math.sin(time * 0.8) * 0.1;
  });

  return <points ref={particlesRef} material={particleMat} geometry={geometry} />;
}

// ─── Sky Dome (shader-based for reliability + cinematic quality) ──
function SkyDome() {
  const skyMat = useMemo(() => new THREE.ShaderMaterial({
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPos.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec3 vWorldPosition;

      void main() {
        // Height-based gradient (bottom = horizon, top = zenith)
        float height = normalize(vWorldPosition).y;
        float t = max(0.0, height);

        // Deep navy zenith → slightly lighter horizon
        vec3 zenith = vec3(0.008, 0.03, 0.06);
        vec3 horizon = vec3(0.04, 0.12, 0.24);
        vec3 groundColor = vec3(0.02, 0.05, 0.09);

        vec3 color;
        if (t > 0.0) {
          color = mix(horizon, zenith, pow(t, 0.6));
        } else {
          color = mix(horizon, groundColor, pow(-t, 0.4));
        }

        // Electric Blue horizon glow (subtle band near the horizon)
        float horizonDist = abs(height);
        float horizonGlow = exp(-horizonDist * 8.0) * 0.15;
        color += vec3(0.0, 0.72, 1.0) * horizonGlow;

        // Subtle pulsing aurora effect
        float aurora = sin(vWorldPosition.x * 0.1 + uTime * 0.15) *
                       sin(vWorldPosition.z * 0.08 + uTime * 0.1) *
                       exp(-abs(height - 0.3) * 4.0) * 0.03;
        color += vec3(0.0, 0.4, 0.8) * max(0.0, aurora);

        // Stars at the zenith
        float starField = step(0.998, fract(sin(dot(vWorldPosition.xz, vec2(12.9898, 78.233))) * 43758.5453));
        starField *= pow(t, 2.0) * 0.5;
        color += vec3(1.0) * starField;

        // Second layer of dimmer stars
        float starField2 = step(0.997, fract(sin(dot(vWorldPosition.xz, vec2(93.989, 67.345))) * 23421.631));
        starField2 *= pow(t, 1.5) * 0.25;
        color += vec3(0.7, 0.85, 1.0) * starField2;

        gl_FragColor = vec4(color, 0.9);
      }
    `,
  }), []);

  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (skyMat.uniforms.uTime) {
      skyMat.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh ref={meshRef} material={skyMat}>
      <sphereGeometry args={[48, 24, 24]} />
    </mesh>
  );
}

// ─── Ground Light Pool ───────────────────────────────────────────
function GroundLightPool({ position }: { position: [number, number, number] }) {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0x00B8FF,
    transparent: true,
    opacity: 0.03,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), []);

  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} material={mat}>
      <circleGeometry args={[2, 16]} />
    </mesh>
  );
}

// ─── Terrain Ripple System ──────────────────────────────────────────
function TerrainRipples({ civetPosition }: { civetPosition?: THREE.Vector3 }) {
  const ripplesRef = useRef<{ center: THREE.Vector3; time: number; active: boolean }[]>([]);
  const lastCivetPos = useRef(new THREE.Vector3());
  const rippleTimer = useRef(0);
  const meshRefs = useRef<THREE.Mesh[]>([]);

  const rippleMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0x00B8FF,
    transparent: true,
    opacity: 0.15,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), []);

  // Create pool of ripple mesh objects
  const MAX_RIPPLES = 4;
  const rippleMeshes = useMemo(() => {
    const meshes: { position: [number, number, number]; scale: [number, number, number] }[] = [];
    for (let i = 0; i < MAX_RIPPLES; i++) {
      meshes.push({
        position: [0, -100, 0], // Hidden below
        scale: [0.1, 0.1, 0.1],
      });
    }
    return meshes;
  }, []);

  useFrame((state, delta) => {
    if (!civetPosition) return;
    const dt = Math.min(delta, 0.05);

    // Track civet movement and spawn ripples
    rippleTimer.current += dt;
    const dist = civetPosition.distanceTo(lastCivetPos.current);

    if (dist > 1.5 && rippleTimer.current > 0.4) {
      rippleTimer.current = 0;
      // Find an inactive ripple slot or reuse oldest
      let slot = ripplesRef.current.findIndex(r => !r.active);
      if (slot === -1) slot = 0;

      ripplesRef.current[slot] = {
        center: civetPosition.clone(),
        time: 0,
        active: true,
      };
      lastCivetPos.current.copy(civetPosition);
    }

    // Update ripples
    ripplesRef.current.forEach((ripple, i) => {
      if (!ripple.active) return;
      ripple.time += dt;

      const mesh = meshRefs.current[i];
      if (!mesh) return;

      const progress = ripple.time / 1.5; // 1.5s lifetime
      if (progress >= 1) {
        ripple.active = false;
        mesh.position.y = -100; // Hide
        return;
      }

      // Expand ring
      const radius = 0.5 + progress * 3;
      mesh.position.set(ripple.center.x, -0.1, ripple.center.z);
      mesh.scale.set(radius, radius, 1);
      (mesh.material as THREE.MeshBasicMaterial).opacity = 0.12 * (1 - progress);
    });
  });

  return (
    <>
      {rippleMeshes.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => { if (el) meshRefs.current[i] = el; }}
          position={[0, -100, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          material={rippleMat.clone()}
        >
          <ringGeometry args={[0.8, 1, 24]} />
        </mesh>
      ))}
    </>
  );
}

// ─── Main Forest Component ───────────────────────────────────────
export default function ForestEnvironment({ quality, scrollProgress, cursorPosition, civetPosition }: ForestProps) {
  const fogRef = useRef<THREE.Group>(null);

  // Tree positions — varied types along the civet's path
  const trees = useMemo(() => {
    const positions: { position: [number, number, number]; height: number; variant: 'sentinel' | 'bush' | 'standard' }[] = [];
    const count = quality === 'high' ? 28 : quality === 'medium' ? 16 : 8;
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (2 + Math.random() * 7);
      const z = -i * 2.8 - 1;
      const variantRoll = Math.random();
      const variant: 'sentinel' | 'bush' | 'standard' =
        variantRoll < 0.15 ? 'sentinel' : variantRoll < 0.3 ? 'bush' : 'standard';
      const height = variant === 'sentinel' ? 3 + Math.random() * 2
        : variant === 'bush' ? 0.8 + Math.random() * 0.5
        : 1.8 + Math.random() * 2.5;
      positions.push({ position: [x, height * 0.5, z], height, variant });
    }
    return positions;
  }, [quality]);

  const fogPlanes = useMemo(() => {
    const planes: { pos: [number, number, number]; opacity: number }[] = [];
    const count = quality === 'high' ? 6 : quality === 'medium' ? 3 : 1;
    for (let i = 0; i < count; i++) {
      planes.push({
        pos: [0, 0.4 + Math.random() * 0.5, -i * 8 - 4],
        opacity: 0.02 + Math.random() * 0.02,
      });
    }
    return planes;
  }, [quality]);

  const fogMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0x0B1F3B, transparent: true, opacity: 0.04,
    side: THREE.DoubleSide, depthWrite: false,
  }), []);

  // Ground light pools — scattered Electric Blue puddles
  const lightPools = useMemo(() => {
    const pools: [number, number, number][] = [];
    const count = quality === 'high' ? 8 : quality === 'medium' ? 4 : 2;
    for (let i = 0; i < count; i++) {
      pools.push([
        (Math.random() - 0.5) * 15,
        -0.1,
        -i * 7 - 3,
      ]);
    }
    return pools;
  }, [quality]);

  useFrame((state) => {
    if (fogRef.current) {
      fogRef.current.children.forEach((plane, i) => {
        plane.position.x = Math.sin(state.clock.elapsedTime * 0.1 + i) * 2;
      });
    }
  });

  return (
    <group>
      {/* ─── Sky Dome ─────────────────────────────────────── */}
      {quality !== 'low' && <SkyDome />}

      {/* ─── Reflective Obsidian Terrain ────────────────────── */}
      <ObsidianTerrain quality={quality} scrollProgress={scrollProgress} />

      {/* ─── Ground Light Pools ──────────────────────────── */}
      {lightPools.map((pos, i) => (
        <GroundLightPool key={i} position={pos} />
      ))}

      {/* ─── Trees (Instanced for performance) ────────────── */}
      <InstancedTrees trees={trees} quality={quality} />

      {/* ─── Volumetric God Rays ──────────────────────────── */}
      <GodRays quality={quality} />

      {/* ─── Cursor Ground Interaction ────────────────────── */}
      <CursorGroundLight cursorPosition={cursorPosition} />

      {/* ─── Terrain Ripples (civet footstep impact) ──────── */}
      <TerrainRipples civetPosition={civetPosition} />

      {/* ─── Volumetric Fog Planes ───────────────────────── */}
      <group ref={fogRef}>
        {fogPlanes.map((plane, i) => (
          <mesh key={i} position={plane.pos} rotation={[-Math.PI / 2, 0, 0]} material={fogMat}>
            <planeGeometry args={[35, 14]} />
          </mesh>
        ))}
      </group>

      {/* ─── Firefly Particles ───────────────────────────── */}
      <FireflyParticles quality={quality} />

      {/* ─── Falling Leaf Particles ───────────────────────── */}
      <FallingLeaves quality={quality} />

      {/* ─── Accent Lights ───────────────────────────────── */}
      <pointLight position={[-5, 3, -5]} color={0x00B8FF} intensity={0.4} distance={18} />
      <pointLight position={[5, 2, -10]} color={0x00B8FF} intensity={0.2} distance={15} />
      <pointLight position={[0, 4, -20]} color={0x0044aa} intensity={0.15} distance={25} />
      <directionalLight position={[2, 10, -5]} color={0x4488cc} intensity={0.15} />
    </group>
  );
}
