'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneData } from './SceneData';
import { useZoneStore } from './ZoneStore';

/**
 * HoverScanEffect — Game-like scanning effect from civet to UI elements
 *
 * When the user hovers over a service card or interactive element:
 * - A laser-like beam extends from the civet's eye position toward the element
 * - Data pulses travel along the beam
 * - The element's 3D "shadow" glows Electric Blue
 *
 * This creates a "civet is scanning/analyzing" interaction feel.
 */

interface ScanEffectProps {
  sceneData: React.MutableRefObject<SceneData>;
}

export default function HoverScanEffect({ sceneData }: ScanEffectProps) {
  const beamRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const gridRef = useRef<THREE.Group>(null);

  // Pre-allocated vectors to avoid per-frame GC pressure
  const _eyePos = useMemo(() => new THREE.Vector3(), []);
  const _targetPos = useMemo(() => new THREE.Vector3(), []);
  const _midPoint = useMemo(() => new THREE.Vector3(), []);
  const _pulsePos = useMemo(() => new THREE.Vector3(), []);

  const beamMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0xF5A623,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  const pulseMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0xF5A623,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  useFrame((state) => {
    const data = sceneData.current;
    // Read Zustand state inside useFrame to avoid React re-renders on every scan toggle
    const isScanning = useZoneStore.getState().isScanning;

    if (!isScanning || !beamRef.current || !pulseRef.current || !gridRef.current) {
      // Fade out
      if (beamRef.current) {
        beamMat.opacity *= 0.9;
        pulseMat.opacity *= 0.9;
        if (gridRef.current) {
          gridRef.current.children.forEach((child) => {
            if ((child as THREE.Mesh).material) {
              ((child as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity *= 0.9;
            }
          });
        }
      }
      return;
    }

    const time = state.clock.elapsedTime;
    const civetPos = data.civetWorldPos;

    // Beam from civet eye to forward direction (using pre-allocated vectors)
    _eyePos.set(civetPos.x + 0.5, civetPos.y + 1.3, civetPos.z);
    _targetPos.set(
      civetPos.x + (data.cursor.x - 0.5) * 8,
      civetPos.y + 0.5,
      civetPos.z - 3
    );

    // Position and orient beam
    _midPoint.copy(_eyePos).lerp(_targetPos, 0.5);
    beamRef.current.position.copy(_midPoint);
    beamRef.current.lookAt(_targetPos);

    const beamLength = _eyePos.distanceTo(_targetPos);
    beamRef.current.scale.set(0.01, 0.01, beamLength);

    // Pulse effect travels along beam
    const pulseProgress = (time * 2) % 1;
    _pulsePos.copy(_eyePos).lerp(_targetPos, pulseProgress);
    pulseRef.current.position.copy(_pulsePos);
    pulseRef.current.scale.setScalar(0.05 + Math.sin(time * 8) * 0.02);

    // Fade in
    beamMat.opacity += (0.15 - beamMat.opacity) * 0.1;
    pulseMat.opacity += (0.4 - pulseMat.opacity) * 0.1;

    // Grid scanning effect at target
    gridRef.current.position.copy(_targetPos);
    gridRef.current.rotation.x = -Math.PI / 2;
    gridRef.current.children.forEach((child, i) => {
      if ((child as THREE.Mesh).material) {
        ((child as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity =
          0.1 + Math.sin(time * 3 + i * 0.5) * 0.05;
      }
    });
  });

  return (
    <group>
      {/* Scanning beam */}
      <mesh ref={beamRef} material={beamMat}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>

      {/* Traveling pulse */}
      <mesh ref={pulseRef} material={pulseMat}>
        <sphereGeometry args={[1, 8, 6]} />
      </mesh>

      {/* Scan grid at target */}
      <group ref={gridRef}>
        {Array.from({ length: 3 }).map((_, i) => (
          <mesh key={i} position={[0, 0, 0]} rotation={[0, 0, (i * Math.PI) / 6]} scale={[1 + i * 0.3, 1 + i * 0.3, 1]}>
            <ringGeometry args={[0.8, 0.82, 16]} />
            <meshBasicMaterial color={0xF5A623} transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
