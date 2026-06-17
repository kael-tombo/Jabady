'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * CivetTrail — 3D Electric Blue particle trail following the civet
 *
 * The civet leaves a scent trail as it moves:
 * - Particles spawn at the civet's tail position
 * - They fade over 1.5 seconds
 * - Electric Blue with additive blending for glow
 * - Trail intensity scales with movement speed
 * - When idle, trail dissipates; when galloping, trail intensifies
 *
 * Max 80 concurrent particles for performance.
 * Handles null civetRef gracefully — no trail when ref is null.
 */

interface CivetTrailProps {
  /** The civet's group ref — trail follows this. May be null on first render. */
  civetRef: React.RefObject<THREE.Group | null> | React.MutableRefObject<THREE.Group | null>;
  quality: 'high' | 'medium' | 'low';
}

interface TrailParticle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  size: number;
}

export default function CivetTrail({ civetRef, quality }: CivetTrailProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const particlesRef = useRef<TrailParticle[]>([]);
  const spawnTimer = useRef(0);

  const maxParticles = quality === 'high' ? 80 : quality === 'medium' ? 40 : 20;

  // Particle positions buffer (pre-allocated)
  const positions = useMemo(() => new Float32Array(maxParticles * 3), [maxParticles]);
  const sizes = useMemo(() => new Float32Array(maxParticles), [maxParticles]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, sizes]);

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      color: 0x00B8FF,
      size: 0.08,
      transparent: true,
      opacity: 0.4,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, []);

  // Track last known civet position for speed estimation
  const lastCivetPos = useRef<THREE.Vector3 | null>(null);

  // Pre-allocated vectors to avoid per-frame GC pressure
  const _tempWorldPos = useMemo(() => new THREE.Vector3(), []);
  const _tailOffset = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    const dt = Math.min(delta, 0.05);
    const particles = particlesRef.current;

    // Null-check the civet ref — skip spawning if ref not yet assigned
    const civetObj = civetRef.current;
    if (!civetObj) {
      // Still update existing particles even if civet is null
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.position.x += p.velocity.x * dt;
        p.position.y += p.velocity.y * dt;
        p.position.z += p.velocity.z * dt;
        p.velocity.multiplyScalar(0.95);
      }

      // Update buffer
      const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < maxParticles; i++) {
        if (i < particles.length) {
          const p = particles[i];
          positions[i * 3] = p.position.x;
          positions[i * 3 + 1] = p.position.y;
          positions[i * 3 + 2] = p.position.z;
        } else {
          positions[i * 3] = 0;
          positions[i * 3 + 1] = -100;
          positions[i * 3 + 2] = 0;
          sizes[i] = 0;
        }
      }
      posAttr.needsUpdate = true;
      return;
    }

    // Get civet world position (reusing pre-allocated vector)
    civetObj.getWorldPosition(_tempWorldPos);

    // Estimate civet speed from position delta
    let civetSpeed = 0;
    if (lastCivetPos.current) {
      civetSpeed = _tempWorldPos.distanceTo(lastCivetPos.current) / Math.max(dt, 0.001);
      // Update last position in-place
      lastCivetPos.current.copy(_tempWorldPos);
    } else {
      lastCivetPos.current = _tempWorldPos.clone();
    }

    // Spawn new particles based on speed
    spawnTimer.current += dt;
    const spawnInterval = civetSpeed > 0.5 ? 0.02 : 0.08;

    if (spawnTimer.current > spawnInterval && particles.length < maxParticles) {
      spawnTimer.current = 0;

      // Spawn at tail position (reusing pre-allocated vector)
      _tailOffset.set(-0.8, 0.5, 0);
      _tailOffset.applyQuaternion(civetObj.quaternion);

      particles.push({
        position: new THREE.Vector3(
          _tempWorldPos.x + _tailOffset.x + (Math.random() - 0.5) * 0.3,
          _tempWorldPos.y + _tailOffset.y + Math.random() * 0.2,
          _tempWorldPos.z + _tailOffset.z + (Math.random() - 0.5) * 0.3
        ),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.2,
          Math.random() * 0.3 + 0.1,
          (Math.random() - 0.5) * 0.2
        ),
        life: 0,
        maxLife: 1.0 + Math.random() * 0.5,
        size: 0.04 + Math.random() * 0.06,
      });
    }

    // Update particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;

      if (p.life >= p.maxLife) {
        particles.splice(i, 1);
        continue;
      }

      // Move particle upward with slight drift
      p.position.x += p.velocity.x * dt;
      p.position.y += p.velocity.y * dt;
      p.position.z += p.velocity.z * dt;

      // Slow down
      p.velocity.multiplyScalar(0.95);
    }

    // Update buffer geometry
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const sizeAttr = pointsRef.current.geometry.attributes.size as THREE.BufferAttribute;

    for (let i = 0; i < maxParticles; i++) {
      if (i < particles.length) {
        const p = particles[i];
        positions[i * 3] = p.position.x;
        positions[i * 3 + 1] = p.position.y;
        positions[i * 3 + 2] = p.position.z;

        const lifeRatio = p.life / p.maxLife;
        sizes[i] = p.size * (1 - lifeRatio * 0.5);
      } else {
        // Hide unused particles
        positions[i * 3] = 0;
        positions[i * 3 + 1] = -100; // Below scene
        positions[i * 3 + 2] = 0;
        sizes[i] = 0;
      }
    }

    posAttr.needsUpdate = true;
    sizeAttr.needsUpdate = true;

    // Dynamic opacity based on particle count
    (pointsRef.current.material as THREE.PointsMaterial).opacity =
      Math.min(0.5, particles.length * 0.008);
  });

  return <points ref={pointsRef} material={material} geometry={geometry} />;
}
