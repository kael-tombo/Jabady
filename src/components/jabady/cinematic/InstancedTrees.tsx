'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * InstancedTrees — Optimized forest rendering using InstancedMesh
 *
 * Instead of creating 28+ separate mesh objects (each with multiple draw calls
 * for trunk + wireframe + canopy), this uses THREE.InstancedMesh to render
 * all trees of the same type in a single draw call.
 *
 * Five instance groups:
 * 1. Trunks — Dark metallic cylinders
 * 2. Wireframe trunks — Electric Blue wireframe cylinders
 * 3. Canopies — Dark metallic icosahedrons
 * 4. Wireframe canopies — Electric Blue wireframe icosahedrons
 * 5. Canopy glow — Emissive blue icosahedrons
 *
 * This reduces draw calls from ~140 (28 trees × 5 meshes) to just 5.
 *
 * Matrices are set via useEffect (not requestAnimationFrame in useMemo)
 * to ensure reliable, deterministic initialization.
 */

interface TreeData {
  position: [number, number, number];
  height: number;
  variant: 'sentinel' | 'bush' | 'standard';
}

interface InstancedTreesProps {
  trees: TreeData[];
  quality: 'high' | 'medium' | 'low';
}

// Shared geometries (created once, reused for all instances)
const TRUNK_GEO = new THREE.CylinderGeometry(0.1, 0.18, 1, 6);
const TRUNK_WIRE_GEO = new THREE.CylinderGeometry(0.12, 0.2, 1, 6);
const CANOPY_GEO = new THREE.IcosahedronGeometry(1, 1);
const CANOPY_GLOW_GEO = new THREE.IcosahedronGeometry(1, 1);

export default function InstancedTrees({ trees, quality }: InstancedTreesProps) {
  const count = trees.length;

  // Shared materials
  const trunkMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x0a1628, roughness: 0.25, metalness: 0.7,
    transparent: true, opacity: 0.5, side: THREE.DoubleSide,
  }), []);

  const wireMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0x00B8FF, wireframe: true, transparent: true, opacity: 0.15,
  }), []);

  const leafMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x0B1F3B, roughness: 0.15, metalness: 0.85,
    transparent: true, opacity: 0.35, side: THREE.DoubleSide,
  }), []);

  const glowMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x00B8FF, emissive: new THREE.Color(0x00B8FF), emissiveIntensity: 0.3,
    roughness: 0.3, metalness: 0.6, transparent: true, opacity: 0.08, side: THREE.DoubleSide,
  }), []);

  // Compute instance matrices
  const { trunkMatrices, canopyMatrices, canopyWireMatrices, glowMatrices, lightPositions } = useMemo(() => {
    const tM: THREE.Matrix4[] = [];
    const cM: THREE.Matrix4[] = [];
    const cWM: THREE.Matrix4[] = [];
    const gM: THREE.Matrix4[] = [];
    const lP: [number, number, number][] = [];

    const tempMatrix = new THREE.Matrix4();
    const tempPosition = new THREE.Vector3();
    const tempQuaternion = new THREE.Quaternion();
    const tempScale = new THREE.Vector3();

    trees.forEach((tree) => {
      const canopySize = tree.variant === 'sentinel' ? 0.9 : tree.variant === 'bush' ? 0.45 : 0.7;

      // Trunk instance — positioned at base, scaled to height
      tempPosition.set(tree.position[0], tree.position[1], tree.position[2]);
      tempQuaternion.identity();
      tempScale.set(1, tree.height, 1);
      tempMatrix.compose(tempPosition, tempQuaternion, tempScale);
      tM.push(tempMatrix.clone());

      // Canopy instance — positioned at top of trunk
      tempPosition.set(tree.position[0], tree.position[1] + tree.height * 0.5, tree.position[2]);
      tempScale.set(canopySize, canopySize, canopySize);
      tempMatrix.compose(tempPosition, tempQuaternion, tempScale);
      cM.push(tempMatrix.clone());

      // Canopy wireframe — slightly larger
      tempScale.set(canopySize * 1.05, canopySize * 1.05, canopySize * 1.05);
      tempMatrix.compose(tempPosition, tempQuaternion, tempScale);
      cWM.push(tempMatrix.clone());

      // Canopy glow — even larger
      tempScale.set(canopySize * 1.15, canopySize * 1.15, canopySize * 1.15);
      tempMatrix.compose(tempPosition, tempQuaternion, tempScale);
      gM.push(tempMatrix.clone());

      // Light position at tree base
      lP.push([tree.position[0], 0.5, tree.position[2]]);
    });

    return { trunkMatrices: tM, canopyMatrices: cM, canopyWireMatrices: cWM, glowMatrices: gM, lightPositions: lP };
  }, [trees]);

  // Set instance matrices via useEffect (reliable, not rAF-in-useMemo)
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const canopyRef = useRef<THREE.InstancedMesh>(null);
  const canopyWireRef = useRef<THREE.InstancedMesh>(null);
  const glowRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    if (trunkRef.current) {
      trunkMatrices.forEach((m, i) => trunkRef.current!.setMatrixAt(i, m));
      trunkRef.current.instanceMatrix.needsUpdate = true;
    }
    if (canopyRef.current) {
      canopyMatrices.forEach((m, i) => canopyRef.current!.setMatrixAt(i, m));
      canopyRef.current.instanceMatrix.needsUpdate = true;
    }
    if (canopyWireRef.current) {
      canopyWireMatrices.forEach((m, i) => canopyWireRef.current!.setMatrixAt(i, m));
      canopyWireRef.current.instanceMatrix.needsUpdate = true;
    }
    if (glowRef.current) {
      glowMatrices.forEach((m, i) => glowRef.current!.setMatrixAt(i, m));
      glowRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [trunkMatrices, canopyMatrices, canopyWireMatrices, glowMatrices]);

  // Pre-allocated vectors for canopy sway — avoid per-frame allocations
  const _swayMatrix = useMemo(() => new THREE.Matrix4(), []);
  const _swayPos = useMemo(() => new THREE.Vector3(), []);
  const _swayQuat = useMemo(() => new THREE.Quaternion(), []);
  const _swayScale = useMemo(() => new THREE.Vector3(), []);

  // Gentle canopy sway on high quality
  useFrame((state) => {
    if (quality !== 'high') return;
    const time = state.clock.elapsedTime;

    if (canopyRef.current && canopyWireRef.current && glowRef.current) {
      // Subtle breathing — slightly scale canopy instances based on time
      // This is very lightweight since we only update every few frames
      if (Math.floor(time * 10) % 3 === 0) return; // Skip 2/3 frames

      trees.forEach((tree, i) => {
        const sway = 1 + Math.sin(time * 0.5 + tree.position[0] * 0.5) * 0.02;
        const canopySize = tree.variant === 'sentinel' ? 0.9 : tree.variant === 'bush' ? 0.45 : 0.7;

        _swayPos.set(tree.position[0], tree.position[1] + tree.height * 0.5, tree.position[2]);
        _swayQuat.identity();

        _swayScale.set(canopySize * sway, canopySize, canopySize * sway);
        _swayMatrix.compose(_swayPos, _swayQuat, _swayScale);
        canopyRef.current!.setMatrixAt(i, _swayMatrix);

        _swayScale.set(canopySize * 1.05 * sway, canopySize * 1.05, canopySize * 1.05 * sway);
        _swayMatrix.compose(_swayPos, _swayQuat, _swayScale);
        canopyWireRef.current!.setMatrixAt(i, _swayMatrix);

        _swayScale.set(canopySize * 1.15 * sway, canopySize * 1.15, canopySize * 1.15 * sway);
        _swayMatrix.compose(_swayPos, _swayQuat, _swayScale);
        glowRef.current!.setMatrixAt(i, _swayMatrix);
      });

      canopyRef.current.instanceMatrix.needsUpdate = true;
      canopyWireRef.current.instanceMatrix.needsUpdate = true;
      glowRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Trunks */}
      <instancedMesh ref={trunkRef} args={[TRUNK_GEO, trunkMat, count]} castShadow />
      {/* Trunk wireframes */}
      <instancedMesh ref={canopyWireRef} args={[TRUNK_WIRE_GEO, wireMat, count]} />
      {/* Canopies */}
      <instancedMesh ref={canopyRef} args={[CANOPY_GEO, leafMat, count]} />
      {/* Canopy glow */}
      <instancedMesh ref={glowRef} args={[CANOPY_GLOW_GEO, glowMat, count]} />

      {/* Per-tree point lights (only for some trees on high quality) */}
      {quality === 'high' && lightPositions.slice(0, 10).map((pos, i) => (
        <pointLight key={i} position={pos} color={0x00B8FF} intensity={0.15} distance={5} />
      ))}
    </group>
  );
}
