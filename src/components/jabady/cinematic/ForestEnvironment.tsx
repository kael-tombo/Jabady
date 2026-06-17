'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * ForestEnvironment — Abstract geometric Madagascar night forest
 *
 * KEY VISUAL GOALS:
 * - Glass-like translucent trees with prominent Electric Blue wireframes
 * - Obsidian terrain that reflects the civet's blue glow
 * - Atmospheric fog and floating dust particles
 * - All elements are abstract digital interpretations
 *
 * VISIBILITY FIXES:
 * - Tree opacity increased (trunk 0.5, wireframe 0.15, canopy 0.35)
 * - More trees placed strategically along the civet's path
 * - Electric Blue point lights placed near trees for glow
 * - Terrain more reflective (metalness 0.95, roughness 0.1)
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
  const s = quality === 'high' ? 1 : quality === 'medium' ? 0.6 : 0.3;

  const trunkMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x0a1628,
    roughness: 0.25,
    metalness: 0.7,
    transparent: true,
    opacity: 0.5,
    side: THREE.DoubleSide,
  }), []);

  const wireframeMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0x00B8FF,
    wireframe: true,
    transparent: true,
    opacity: 0.15,
  }), []);

  const leafMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x0B1F3B,
    roughness: 0.15,
    metalness: 0.85,
    transparent: true,
    opacity: 0.35,
    side: THREE.DoubleSide,
  }), []);

  const leafGlowMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x00B8FF,
    emissive: new THREE.Color(0x00B8FF),
    emissiveIntensity: 0.3,
    roughness: 0.3,
    metalness: 0.6,
    transparent: true,
    opacity: 0.08,
    side: THREE.DoubleSide,
  }), []);

  return (
    <group position={position}>
      {/* Trunk */}
      <mesh material={trunkMat} castShadow>
        <cylinderGeometry args={[0.1, 0.18, height, Math.round(6 * s)]} />
      </mesh>
      {/* Wireframe overlay */}
      <mesh material={wireframeMat}>
        <cylinderGeometry args={[0.12, 0.2, height, Math.round(6 * s)]} />
      </mesh>
      {/* Main canopy */}
      <group position={[0, height * 0.5, 0]}>
        <mesh material={leafMat}>
          <icosahedronGeometry args={[0.7, Math.round(1 * s)]} />
        </mesh>
        <mesh material={wireframeMat} scale={1.05}>
          <icosahedronGeometry args={[0.7, Math.round(1 * s)]} />
        </mesh>
        {/* Glow canopy */}
        <mesh material={leafGlowMat} scale={1.15}>
          <icosahedronGeometry args={[0.7, Math.round(1 * s)]} />
        </mesh>
      </group>
      {/* Secondary canopy clusters */}
      <group position={[0.25, height * 0.35, 0.2]}>
        <mesh material={leafMat}>
          <octahedronGeometry args={[0.4, Math.round(1 * s)]} />
        </mesh>
        <mesh material={wireframeMat} scale={1.05}>
          <octahedronGeometry args={[0.4, Math.round(1 * s)]} />
        </mesh>
      </group>
      <group position={[-0.2, height * 0.4, -0.15]}>
        <mesh material={leafMat}>
          <dodecahedronGeometry args={[0.35, 0]} />
        </mesh>
      </group>
      {/* Small glow point at tree base */}
      <pointLight
        position={[0, 0.5, 0]}
        color={0x00B8FF}
        intensity={0.15}
        distance={5}
      />
    </group>
  );
}

// ─── Floating Dust Particles ─────────────────────────────────────
function DustParticles({ quality }: { quality: 'high' | 'medium' | 'low' }) {
  const particlesRef = useRef<THREE.Points>(null);
  const count = quality === 'high' ? 250 : quality === 'medium' ? 120 : 50;

  const [positions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 1] = Math.random() * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
    }
    return [pos];
  }, [count]);

  const particleMat = useMemo(() => new THREE.PointsMaterial({
    color: 0x00B8FF,
    size: 0.05,
    transparent: true,
    opacity: 0.25,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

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
      posAttr.array[idx + 1] += Math.sin(time * 0.3 + i * 0.5) * 0.0008;
    }
    posAttr.needsUpdate = true;
  });

  return <points ref={particlesRef} material={particleMat} geometry={geometry} />;
}

// ─── Main Forest Component ───────────────────────────────────────
export default function ForestEnvironment({ quality, scrollProgress }: ForestProps) {
  const fogRef = useRef<THREE.Group>(null);
  const terrainRef = useRef<THREE.Mesh>(null);

  // Tree positions — dense forest along the civet's path
  const trees = useMemo(() => {
    const positions: { pos: [number, number, number]; height: number }[] = [];
    const count = quality === 'high' ? 24 : quality === 'medium' ? 14 : 7;
    for (let i = 0; i < count; i++) {
      const x = (i % 2 === 0 ? -1 : 1) * (2 + Math.random() * 6);
      const z = -i * 3 - 1;
      const height = 1.8 + Math.random() * 2.5;
      positions.push({ pos: [x, height * 0.5, z], height });
    }
    return positions;
  }, [quality]);

  // Terrain material — obsidian reflective surface
  const terrainMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x060d18,
    roughness: 0.1,
    metalness: 0.95,
    transparent: true,
    opacity: 0.7,
    envMapIntensity: 0.8,
  }), []);

  // Volumetric fog planes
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
    color: 0x0B1F3B,
    transparent: true,
    opacity: 0.04,
    side: THREE.DoubleSide,
    depthWrite: false,
  }), []);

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
            <planeGeometry args={[35, 14]} />
          </mesh>
        ))}
      </group>

      {/* ─── Dust Particles ──────────────────────────────── */}
      <DustParticles quality={quality} />

      {/* ─── Accent Lights ───────────────────────────────── */}
      {/* Rim light — cinematic edge */}
      <pointLight
        position={[-5, 3, -5]}
        color={0x00B8FF}
        intensity={0.4}
        distance={18}
      />
      <pointLight
        position={[5, 2, -10]}
        color={0x00B8FF}
        intensity={0.2}
        distance={15}
      />
      {/* Deep forest ambient */}
      <pointLight
        position={[0, 4, -20]}
        color={0x0044aa}
        intensity={0.15}
        distance={25}
      />
      {/* Moonlight */}
      <directionalLight
        position={[2, 10, -5]}
        color={0x4488cc}
        intensity={0.15}
      />
    </group>
  );
}
