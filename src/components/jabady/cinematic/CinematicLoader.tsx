'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * CinematicLoader — Premium geometric loading animation
 *
 * Plays while the main scene assets are loading:
 * 1. Three Electric Blue dots pulse in sequence (0-30%)
 * 2. Connecting lines form between them (30-70%)
 * 3. Everything dissolves as the main scene fades in (70-100%)
 *
 * Uses imperative THREE.Line to avoid R3F <line> + <bufferAttribute> TS issues.
 */

interface CinematicLoaderProps {
  /** Progress 0-1 of the loading animation */
  progress: number;
}

export default function CinematicLoader({ progress }: CinematicLoaderProps) {
  const groupRef = useRef<THREE.Group>(null);
  const dotsRef = useRef<THREE.Mesh[]>([]);
  const line1Ref = useRef<THREE.Line>(null);
  const line2Ref = useRef<THREE.Line>(null);
  const line3Ref = useRef<THREE.Line>(null);

  // Node positions for the "A" formation (Jabady logo)
  const nodePositions = useMemo(() => [
    new THREE.Vector3(0, 0.5, 0),       // Apex
    new THREE.Vector3(-0.4, -0.3, 0),    // Bottom left
    new THREE.Vector3(0.4, -0.3, 0),     // Bottom right
  ], []);

  // Shared materials
  const dotMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0xF5A623,
    transparent: true,
    opacity: 0,
  }), []);

  const lineMat = useMemo(() => new THREE.LineBasicMaterial({
    color: 0xF5A623,
    transparent: true,
    opacity: 0,
  }), []);

  // Create line geometries imperatively (avoids <bufferAttribute> TS errors)
  const line1Geo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array([
      nodePositions[0].x, nodePositions[0].y, nodePositions[0].z,
      nodePositions[1].x, nodePositions[1].y, nodePositions[1].z,
    ]);
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [nodePositions]);

  const line2Geo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array([
      nodePositions[0].x, nodePositions[0].y, nodePositions[0].z,
      nodePositions[2].x, nodePositions[2].y, nodePositions[2].z,
    ]);
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [nodePositions]);

  const line3Geo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array([
      nodePositions[1].x * 0.5, 0, 0,
      nodePositions[2].x * 0.5, 0, 0,
    ]);
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [nodePositions]);

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    const p = progress;

    // Phase 1 (0-0.3): Dots pulse in
    if (p < 0.3) {
      const phase1P = p / 0.3;
      dotsRef.current.forEach((dot, i) => {
        if (!dot) return;
        const delay = i * 0.15;
        const dotP = Math.max(0, Math.min(1, (phase1P - delay) / 0.3));
        (dot.material as THREE.MeshBasicMaterial).opacity = dotP * 0.8;
        dot.scale.setScalar(0.5 + dotP * 0.5 + Math.sin(elapsed * 3 + i) * 0.1);
      });
    }
    // Phase 2 (0.3-0.7): Lines connect
    else if (p < 0.7) {
      dotsRef.current.forEach((dot) => {
        if (!dot) return;
        (dot.material as THREE.MeshBasicMaterial).opacity = 0.8;
        dot.scale.setScalar(1 + Math.sin(elapsed * 2) * 0.05);
      });

      const lineP = (p - 0.3) / 0.4;
      [line1Ref, line2Ref, line3Ref].forEach((ref) => {
        if (!ref.current) return;
        (ref.current.material as THREE.LineBasicMaterial).opacity = lineP * 0.4;
      });
    }
    // Phase 3 (0.7-1.0): Dissolve out
    else {
      const dissolveP = (p - 0.7) / 0.3;
      const fadeOut = 1 - dissolveP;

      dotsRef.current.forEach((dot) => {
        if (!dot) return;
        (dot.material as THREE.MeshBasicMaterial).opacity = fadeOut * 0.8;
        dot.scale.setScalar(1 + dissolveP * 0.5);
      });

      [line1Ref, line2Ref, line3Ref].forEach((ref) => {
        if (!ref.current) return;
        (ref.current.material as THREE.LineBasicMaterial).opacity = fadeOut * 0.4;
      });

      if (groupRef.current) {
        groupRef.current.rotation.y = dissolveP * Math.PI * 0.5;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Three Electric Blue dots */}
      {nodePositions.map((pos, i) => (
        <mesh
          key={i}
          ref={(el) => { if (el) dotsRef.current[i] = el; }}
          position={pos}
          material={dotMat}
        >
          <sphereGeometry args={[0.05, 8, 8]} />
        </mesh>
      ))}

      {/* Connecting lines — imperative THREE.Line avoids <bufferAttribute> TS issues */}
      <primitive ref={line1Ref} object={new THREE.Line(line1Geo, lineMat)} />
      <primitive ref={line2Ref} object={new THREE.Line(line2Geo, lineMat.clone())} />
      <primitive ref={line3Ref} object={new THREE.Line(line3Geo, lineMat.clone())} />

      {/* Ambient glow */}
      <pointLight position={[0, 0, 1]} color={0xF5A623} intensity={0.5} distance={3} />
    </group>
  );
}
