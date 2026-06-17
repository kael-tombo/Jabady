'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * ForestEnvironment — Abstract geometric Madagascar night forest
 *
 * Flora: Translucent glass-like trees with Electric Blue wireframe accents
 * Atmosphere: Volumetric fog particles, floating dust motes
 * Ground: Dark obsidian-like terrain that subtly mirrors the civet
 *
 * All elements are deliberately abstract — digital interpretations
 * of the Madagascar night forest, not literal representations.
 */

interface ForestProps {
  quality: 'high' | 'medium' | 'low';
  scrollProgress: number;
}

// ─── Glass Tree Component ────────────────────────────────────────
function GlassTree({ position, height, quality }: {
  position: [number, number, number];
  height: number;
  quality: 'high' | 'medium' | 'low';
}) {
  const trunkRef = useRef<THREE.Group>(null);

  const trunkMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x0a1628,
    roughness: 0.3,
    metalness: 0.6,
    transparent: true,
    opacity: 0.4,
    side: THREE.DoubleSide,
  }), []);

  const wireframeMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0x00B8FF,
    wireframe: true,
    transparent: true,
    opacity: 0.08,
  }), []);

  const leafMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x0B1F3B,
    roughness: 0.2,
    metalness: 0.8,
    transparent: true,
    opacity: 0.25,
    side: THREE.DoubleSide,
  }), []);

  const segScale = quality === 'high' ? 1 : quality === 'medium' ? 0.6 : 0.3;

  return (
    <group ref={trunkRef} position={position}>
      {/* Trunk — tapered cylinder */}
      <mesh material={trunkMat} castShadow>
        <cylinderGeometry args={[0.08, 0.15, height, Math.round(6 * segScale)]} />
      </mesh>
      {/* Wireframe overlay */}
      <mesh material={wireframeMat}>
        <cylinderGeometry args={[0.09, 0.16, height, Math.round(6 * segScale)]} />
      </mesh>
      {/* Canopy — abstract geometric clusters */}
      <group position={[0, height * 0.5, 0]}>
        <mesh material={leafMat}>
          <icosahedronGeometry args={[0.6, Math.round(1 * segScale)]} />
        </mesh>
        <mesh material={wireframeMat} scale={1.05}>
          <icosahedronGeometry args={[0.6, Math.round(1 * segScale)]} />
        </mesh>
      </group>
      <group position={[0.2, height * 0.35, 0.15]}>
        <mesh material={leafMat}>
          <octahedronGeometry args={[0.35, Math.round(1 * segScale)]} />
        </mesh>
      </group>
      <group position={[-0.15, height * 0.4, -0.1]}>
        <mesh material={leafMat}>
          <dodecahedronGeometry args={[0.3, Math.round(0 * segScale)]} />
        </mesh>
      </group>
    </group>
  );
}

// ─── Floating Dust Particles ─────────────────────────────────────
function DustParticles({ quality }: { quality: 'high' | 'medium' | 'low' }) {
  const particlesRef = useRef<THREE.Points>(null);

  const count = quality === 'high' ? 200 : quality === 'medium' ? 100 : 40;

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = Math.random() * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
      sz[i] = Math.random() * 2 + 0.5;
    }
    return [pos, sz];
  }, [count]);

  const particleMat = useMemo(() => new THREE.PointsMaterial({
    color: 0x00B8FF,
    size: 0.03,
    transparent: true,
    opacity: 0.15,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    const time = state.clock.elapsedTime;
    const posAttr = particlesRef.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      // Gentle floating motion
      const idx = i * 3;
      posAttr.array[idx + 1] += Math.sin(time * 0.3 + i * 0.5) * 0.001;
      // Pulse opacity via y-position oscillation
    }
    posAttr.needsUpdate = true;
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, sizes]);

  return (
    <points ref={particlesRef} material={particleMat} geometry={geometry} />
  );
}

// ─── Main Forest Component ───────────────────────────────────────
export default function ForestEnvironment({ quality, scrollProgress }: ForestProps) {
  const fogRef = useRef<THREE.Group>(null);
  const terrainRef = useRef<THREE.Mesh>(null);

  // Tree positions — sparse, strategic placement
  const trees = useMemo(() => {
    const positions: { pos: [number, number, number]; height: number }[] = [];
    const count = quality === 'high' ? 18 : quality === 'medium' ? 10 : 5;
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20;
      const z = -i * 4 - 2;
      const height = 1.5 + Math.random() * 2;
      positions.push({ pos: [x, height * 0.5, z], height });
    }
    return positions;
  }, [quality]);

  // Terrain material — obsidian-like reflective surface
  const terrainMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x060d18,
    roughness: 0.15,
    metalness: 0.95,
    transparent: true,
    opacity: 0.6,
    envMapIntensity: 0.5,
  }), []);

  // Volumetric fog planes
  const fogPlanes = useMemo(() => {
    const planes: { pos: [number, number, number]; opacity: number }[] = [];
    const count = quality === 'high' ? 6 : quality === 'medium' ? 3 : 1;
    for (let i = 0; i < count; i++) {
      planes.push({
        pos: [0, 0.3 + Math.random() * 0.5, -i * 8 - 3],
        opacity: 0.02 + Math.random() * 0.03,
      });
    }
    return planes;
  }, [quality]);

  const fogMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0x0B1F3B,
    transparent: true,
    opacity: 0.03,
    side: THREE.DoubleSide,
    depthWrite: false,
  }), []);

  useFrame((state) => {
    // Subtle terrain reflection shimmer
    if (terrainRef.current) {
      const time = state.clock.elapsedTime;
      (terrainRef.current.material as THREE.MeshStandardMaterial).envMapIntensity =
        0.4 + Math.sin(time * 0.5) * 0.1;
    }

    // Fog drift
    if (fogRef.current) {
      fogRef.current.children.forEach((plane, i) => {
        plane.position.x = Math.sin(state.clock.elapsedTime * 0.1 + i) * 2;
      });
    }
  });

  return (
    <group>
      {/* ─── Terrain ─────────────────────────────────────── */}
      <mesh
        ref={terrainRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.1, -15]}
        receiveShadow
        material={terrainMat}
      >
        <planeGeometry args={[40, 60, Math.round(20 * (quality === 'high' ? 1 : 0.5)), Math.round(30 * (quality === 'high' ? 1 : 0.5))]} />
      </mesh>

      {/* ─── Trees ───────────────────────────────────────── */}
      {trees.map((tree, i) => (
        <GlassTree
          key={i}
          position={tree.pos}
          height={tree.height}
          quality={quality}
        />
      ))}

      {/* ─── Volumetric Fog Planes ───────────────────────── */}
      <group ref={fogRef}>
        {fogPlanes.map((plane, i) => (
          <mesh
            key={i}
            position={plane.pos}
            rotation={[-Math.PI / 2, 0, 0]}
            material={fogMat}
          >
            <planeGeometry args={[30, 12]} />
          </mesh>
        ))}
      </group>

      {/* ─── Dust Particles ──────────────────────────────── */}
      <DustParticles quality={quality} />

      {/* ─── Ambient Light Accents ───────────────────────── */}
      {/* Rim light — cinematic edge lighting */}
      <pointLight
        position={[-5, 3, -5]}
        color={0x00B8FF}
        intensity={0.3}
        distance={15}
      />
      <pointLight
        position={[5, 2, -10]}
        color={0x00B8FF}
        intensity={0.15}
        distance={12}
      />
      {/* Moonlight */}
      <directionalLight
        position={[2, 8, -5]}
        color={0x4488cc}
        intensity={0.12}
      />
    </group>
  );
}
