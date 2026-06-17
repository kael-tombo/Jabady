'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * CinematicLoader — Premium geometric loading animation
 *
 * Plays while the main scene assets are loading:
 * 1. Three Electric Blue dots pulse in sequence (0-1s)
 * 2. Connecting lines form between them (1-2s)
 * 3. The "A" shape (Jabady logo) constructs (2-3s)
 * 4. Everything dissolves as the main scene fades in (3-3.5s)
 *
 * After the loading is complete, the component fades out.
 */

interface CinematicLoaderProps {
  /** Progress 0-1 of the loading animation */
  progress: number;
}

export default function CinematicLoader({ progress }: CinematicLoaderProps) {
  const groupRef = useRef<THREE.Group>(null);
  const dotsRef = useRef<THREE.Mesh[]>([]);
  const linesRef = useRef<THREE.Line[]>([]);

  // Node positions for the "A" formation (Jabady logo)
  // 3 primary nodes + 2 connecting nodes
  const nodePositions = useMemo(() => [
    new THREE.Vector3(0, 0.5, 0),       // Apex
    new THREE.Vector3(-0.4, -0.3, 0),    // Bottom left
    new THREE.Vector3(0.4, -0.3, 0),     // Bottom right
  ], []);

  // Animation phases
  const dotMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0x00B8FF,
    transparent: true,
    opacity: 0,
  }), []);

  const lineMat = useMemo(() => new THREE.LineBasicMaterial({
    color: 0x00B8FF,
    transparent: true,
    opacity: 0,
  }), []);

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
      linesRef.current.forEach((line) => {
        if (!line) return;
        (line.material as THREE.LineBasicMaterial).opacity = lineP * 0.4;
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

      linesRef.current.forEach((line) => {
        if (!line) return;
        (line.material as THREE.LineBasicMaterial).opacity = fadeOut * 0.4;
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

      {/* Connecting lines (apex to each base) */}
      {[1, 2].map((targetIdx, i) => (
        <line key={i} ref={(el) => { if (el) linesRef.current[i] = el; }}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([
                nodePositions[0].x, nodePositions[0].y, nodePositions[0].z,
                nodePositions[targetIdx].x, nodePositions[targetIdx].y, nodePositions[targetIdx].z,
              ])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color={0x00B8FF} transparent opacity={0} />
        </line>
      ))}

      {/* Crossbar of the "A" */}
      <line ref={(el) => { if (el) linesRef.current[2] = el; }}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([
              nodePositions[1].x * 0.5, 0, 0,
              nodePositions[2].x * 0.5, 0, 0,
            ])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={0x00B8FF} transparent opacity={0} />
      </line>

      {/* Ambient glow */}
      <pointLight position={[0, 0, 1]} color={0x00B8FF} intensity={0.5} distance={3} />
    </group>
  );
}
