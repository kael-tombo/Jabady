'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * ForestEnvironment — Enhanced abstract Madagascar night forest
 *
 * v3 Enhancements:
 * - Cinematic sky dome with gradient from deep navy to horizon glow
 * - Ground with subtle terrain undulation via custom shader
 * - Firefly particles that pulse and drift
 * - More tree variety (tall sentinels, short bushes)
 * - Ground-level Electric Blue light pools
 */

interface ForestProps {
  quality: 'high' | 'medium' | 'low';
  scrollProgress: number;
}

// ─── Glass Tree Component ────────────────────────────────────────
function GlassTree({ position, height, quality, variant }: {
  position: [number, number, number];
  height: number;
  quality: 'high' | 'medium' | 'low';
  variant?: 'sentinel' | 'bush' | 'standard';
}) {
  const s = quality === 'high' ? 1 : quality === 'medium' ? 0.6 : 0.3;
  const v = variant || 'standard';

  const trunkMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x0a1628, roughness: 0.25, metalness: 0.7,
    transparent: true, opacity: 0.5, side: THREE.DoubleSide,
  }), []);

  const wireframeMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0x00B8FF, wireframe: true, transparent: true, opacity: 0.15,
  }), []);

  const leafMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x0B1F3B, roughness: 0.15, metalness: 0.85,
    transparent: true, opacity: 0.35, side: THREE.DoubleSide,
  }), []);

  const leafGlowMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x00B8FF, emissive: new THREE.Color(0x00B8FF), emissiveIntensity: 0.3,
    roughness: 0.3, metalness: 0.6, transparent: true, opacity: 0.08, side: THREE.DoubleSide,
  }), []);

  const canopySize = v === 'sentinel' ? 0.9 : v === 'bush' ? 0.45 : 0.7;

  return (
    <group position={position}>
      <mesh material={trunkMat} castShadow>
        <cylinderGeometry args={[0.1, 0.18, height, Math.round(6 * s)]} />
      </mesh>
      <mesh material={wireframeMat}>
        <cylinderGeometry args={[0.12, 0.2, height, Math.round(6 * s)]} />
      </mesh>
      <group position={[0, height * 0.5, 0]}>
        <mesh material={leafMat}>
          <icosahedronGeometry args={[canopySize, Math.round(1 * s)]} />
        </mesh>
        <mesh material={wireframeMat} scale={1.05}>
          <icosahedronGeometry args={[canopySize, Math.round(1 * s)]} />
        </mesh>
        <mesh material={leafGlowMat} scale={1.15}>
          <icosahedronGeometry args={[canopySize, Math.round(1 * s)]} />
        </mesh>
      </group>
      {v !== 'bush' && (
        <>
          <group position={[0.25, height * 0.35, 0.2]}>
            <mesh material={leafMat}><octahedronGeometry args={[0.4, Math.round(1 * s)]} /></mesh>
            <mesh material={wireframeMat} scale={1.05}><octahedronGeometry args={[0.4, Math.round(1 * s)]} /></mesh>
          </group>
          <group position={[-0.2, height * 0.4, -0.15]}>
            <mesh material={leafMat}><dodecahedronGeometry args={[0.35, 0]} /></mesh>
          </group>
        </>
      )}
      <pointLight position={[0, 0.5, 0]} color={0x00B8FF} intensity={0.15} distance={5} />
    </group>
  );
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
        vec3 zenith = vec3(0.008, 0.03, 0.06);    // Very dark
        vec3 horizon = vec3(0.04, 0.12, 0.24);      // Navy
        vec3 groundColor = vec3(0.02, 0.05, 0.09);   // Dark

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
        starField *= pow(t, 2.0) * 0.5; // Only at high angles
        color += vec3(1.0) * starField;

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
      <sphereGeometry args={[48, 20, 20]} />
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

// ─── Main Forest Component ───────────────────────────────────────
export default function ForestEnvironment({ quality, scrollProgress }: ForestProps) {
  const fogRef = useRef<THREE.Group>(null);
  const terrainRef = useRef<THREE.Mesh>(null);

  // Tree positions — varied types along the civet's path
  const trees = useMemo(() => {
    const positions: { pos: [number, number, number]; height: number; variant: 'sentinel' | 'bush' | 'standard' }[] = [];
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
      positions.push({ pos: [x, height * 0.5, z], height, variant });
    }
    return positions;
  }, [quality]);

  const terrainMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x060d18, roughness: 0.1, metalness: 0.95,
    transparent: true, opacity: 0.7, envMapIntensity: 0.8,
  }), []);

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
    if (terrainRef.current) {
      const time = state.clock.elapsedTime;
      (terrainRef.current.material as THREE.MeshStandardMaterial).envMapIntensity =
        0.6 + Math.sin(time * 0.5) * 0.15;
    }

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

      {/* ─── Terrain ─────────────────────────────────────── */}
      <mesh
        ref={terrainRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.15, -15]}
        receiveShadow
        material={terrainMat}
      >
        <planeGeometry args={[50, 70, Math.round(20 * (quality === 'high' ? 1 : 0.5)), Math.round(30 * (quality === 'high' ? 1 : 0.5))]} />
      </mesh>

      {/* ─── Ground Light Pools ──────────────────────────── */}
      {lightPools.map((pos, i) => (
        <GroundLightPool key={i} position={pos} />
      ))}

      {/* ─── Trees ───────────────────────────────────────── */}
      {trees.map((tree, i) => (
        <GlassTree
          key={i}
          position={tree.pos}
          height={tree.height}
          quality={quality}
          variant={tree.variant}
        />
      ))}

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

      {/* ─── Accent Lights ───────────────────────────────── */}
      <pointLight position={[-5, 3, -5]} color={0x00B8FF} intensity={0.4} distance={18} />
      <pointLight position={[5, 2, -10]} color={0x00B8FF} intensity={0.2} distance={15} />
      <pointLight position={[0, 4, -20]} color={0x0044aa} intensity={0.15} distance={25} />
      <directionalLight position={[2, 10, -5]} color={0x4488cc} intensity={0.15} />
    </group>
  );
}
