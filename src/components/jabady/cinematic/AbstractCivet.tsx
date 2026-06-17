'use client';

import { useRef, useMemo, useState, useEffect, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ScrollState } from './useScrollTracker';
import type { CursorState } from './useCursorTracker';

/**
 * AbstractCivet — Stylized geometric 3D civet entity
 *
 * A deliberate abstraction of the Malagasy Civet using geometric primitives.
 * Digital interpretation that captures the civet's signature silhouette:
 * elongated body, ringed tail, alert ears, bioluminescent accents.
 *
 * Movement states:
 * - IDLE: Slow prowl, ears twitch, breathing
 * - PROWL: Gentle walking motion, head scanning
 * - GALLOP: Scroll-driven powerful gallop with limb cycling
 * - OBSERVE: Cursor proximity — head tracks, sits alert
 * - FOCUS: Cursor over CTA — freezes, stares at element
 *
 * All materials use Deep Navy (#0B1F3B) with Electric Blue (#00B8FF)
 * bioluminescent accents on spine, eyes, and tail rings.
 */

// ─── Color Constants ─────────────────────────────────────────────
const NAVY = 0x0B1F3B;
const NAVY_LIGHT = 0x142d4f;
const CHARCOAL = 0x1a1a2e;
const ELECTRIC = 0x00B8FF;
const ELECTRIC_DIM = 0x005577;

// ─── Locomotion states ───────────────────────────────────────────
type LocomotionState = 'idle' | 'prowl' | 'gallop' | 'observe' | 'focus';

interface CivetProps {
  scrollState: React.RefObject<ScrollState>;
  cursorState: React.RefObject<CursorState>;
  quality: 'high' | 'medium' | 'low';
}

export default function AbstractCivet({ scrollState, cursorState, quality }: CivetProps) {
  // ─── Refs for all animated parts ─────────────────────────────
  const groupRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEarRef = useRef<THREE.Group>(null);
  const rightEarRef = useRef<THREE.Group>(null);
  const tailGroupsRef = useRef<THREE.Group[]>([]);
  const leftFrontLegRef = useRef<THREE.Group>(null);
  const rightFrontLegRef = useRef<THREE.Group>(null);
  const leftRearLegRef = useRef<THREE.Group>(null);
  const rightRearLegRef = useRef<THREE.Group>(null);
  const spineGlowRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);

  // ─── Animation state (mutable ref for performance) ──────────
  const animState = useRef({
    locomotion: 'idle' as LocomotionState,
    prevLocomotion: 'idle' as LocomotionState,
    gallopPhase: 0,
    breathePhase: 0,
    earTwitchTimer: 2 + Math.random() * 3,
    earTwitchSide: 0, // -1 left, 0 none, 1 right
    earTwitchAmount: 0,
    headRotX: 0,
    headRotY: 0,
    targetHeadRotX: 0,
    targetHeadRotY: 0,
    bodyBob: 0,
    tailWave: 0,
    opacity: 0,
    locomotionBlend: 0, // 0=idle, 1=gallop
    blinkTimer: 3 + Math.random() * 4,
    isBlinking: false,
  });

  // ─── Materials (memoized) ────────────────────────────────────
  const materials = useMemo(() => ({
    body: new THREE.MeshStandardMaterial({
      color: NAVY, roughness: 0.85, metalness: 0.1,
      transparent: true, opacity: 0.92,
    }),
    bodyLight: new THREE.MeshStandardMaterial({
      color: NAVY_LIGHT, roughness: 0.8, metalness: 0.15,
      transparent: true, opacity: 0.9,
    }),
    charcoal: new THREE.MeshStandardMaterial({
      color: CHARCOAL, roughness: 0.9, metalness: 0.05,
      transparent: true, opacity: 0.88,
    }),
    glow: new THREE.MeshStandardMaterial({
      color: ELECTRIC, emissive: ELECTRIC, emissiveIntensity: 2.0,
      roughness: 0.2, metalness: 0.8, transparent: true, opacity: 0.9,
    }),
    eye: new THREE.MeshStandardMaterial({
      color: ELECTRIC, emissive: ELECTRIC, emissiveIntensity: 4.0,
      roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.95,
    }),
    eyeClosed: new THREE.MeshStandardMaterial({
      color: NAVY, emissive: new THREE.Color(ELECTRIC_DIM), emissiveIntensity: 0.5,
      roughness: 0.8, metalness: 0.2, transparent: true, opacity: 0.7,
    }),
    tailRing: new THREE.MeshStandardMaterial({
      color: ELECTRIC_DIM, emissive: new THREE.Color(ELECTRIC_DIM), emissiveIntensity: 1.2,
      roughness: 0.3, metalness: 0.6, transparent: true, opacity: 0.7,
    }),
  }), []);

  // ─── Quality-scaled geometry segments ────────────────────────
  const s = quality === 'high' ? 1 : quality === 'medium' ? 0.7 : 0.4;
  const tailSegments = quality === 'low' ? 6 : 10;

  // ─── Blink timer (manages eye blinks) ────────────────────────
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3000 + Math.random() * 4000);
    return () => clearInterval(interval);
  }, []);

  // ─── Per-frame animation ──────────────────────────────────────
  useFrame((state, delta) => {
    const scroll = scrollState.current;
    const cursor = cursorState.current;
    const anim = animState.current;
    const dt = Math.min(delta, 0.05);

    // Fade in
    if (anim.opacity < 1) {
      anim.opacity = Math.min(1, anim.opacity + dt * 0.4);
    }

    // ─── Determine locomotion state ──────────────────────────
    const speed = scroll?.speed ?? 0;
    const cursorDist = cursor
      ? Math.hypot(cursor.rawX - window.innerWidth * 0.3, cursor.rawY - window.innerHeight * 0.6)
      : 9999;
    const isObserving = cursorDist < 300;
    const isOverCTA = cursor?.isOverCTA ?? false;

    let newState: LocomotionState = 'idle';
    if (isOverCTA) newState = 'focus';
    else if (isObserving && speed < 3) newState = 'observe';
    else if (speed > 15) newState = 'gallop';
    else if (speed > 3) newState = 'prowl';
    else newState = 'idle';

    anim.prevLocomotion = anim.locomotion;
    anim.locomotion = newState;

    // Blend toward gallop (0-1)
    const gallopTarget = newState === 'gallop' ? 1 : newState === 'prowl' ? 0.4 : 0;
    anim.locomotionBlend += (gallopTarget - anim.locomotionBlend) * dt * 3;

    // ─── Gallop cycle ────────────────────────────────────────
    const gallopSpeed = newState === 'gallop' ? 3.5 : newState === 'prowl' ? 1.2 : 0.5;
    anim.gallopPhase = (anim.gallopPhase + dt * gallopSpeed) % 1;

    // ─── Breathing ───────────────────────────────────────────
    anim.breathePhase += dt * 1.2;

    // ─── Ear twitches ────────────────────────────────────────
    anim.earTwitchTimer -= dt;
    if (anim.earTwitchTimer <= 0) {
      anim.earTwitchTimer = 1.5 + Math.random() * 5;
      anim.earTwitchSide = Math.random() > 0.5 ? 1 : -1;
      anim.earTwitchAmount = 0.4;
    }
    anim.earTwitchAmount *= 0.92;

    if (leftEarRef.current) {
      const leftTwitch = anim.earTwitchSide === -1 ? anim.earTwitchAmount : 0;
      leftEarRef.current.rotation.z = 0.15 + leftTwitch;
    }
    if (rightEarRef.current) {
      const rightTwitch = anim.earTwitchSide === 1 ? anim.earTwitchAmount : 0;
      rightEarRef.current.rotation.z = -0.15 - rightTwitch;
    }

    // ─── Head tracking (cursor IK) ──────────────────────────
    if (cursor && groupRef.current) {
      const worldPos = new THREE.Vector3();
      groupRef.current.getWorldPosition(worldPos);

      const targetX = (cursor.x - 0.5) * 20;
      const targetY = (0.5 - cursor.y) * 12;

      anim.targetHeadRotY = Math.max(-0.7, Math.min(0.7, (targetX - worldPos.x) * 0.3));
      anim.targetHeadRotX = Math.max(-0.4, Math.min(0.4, (targetY - worldPos.y) * 0.2));
    }

    const headTrackSpeed = newState === 'focus' ? 6 : newState === 'observe' ? 3 : 1.5;
    anim.headRotX += (anim.targetHeadRotX - anim.headRotX) * dt * headTrackSpeed;
    anim.headRotY += (anim.targetHeadRotY - anim.headRotY) * dt * headTrackSpeed;

    // ─── Tail wave ───────────────────────────────────────────
    anim.tailWave += dt * (0.8 + anim.locomotionBlend * 2.5);

    // ─── Apply animations ────────────────────────────────────
    const phase = anim.gallopPhase;
    const blend = anim.locomotionBlend;
    const elapsed = state.clock.elapsedTime;

    // Body bob
    const gallopBob = blend * Math.abs(Math.sin(phase * Math.PI * 2)) * 0.18;
    const breatheBob = Math.sin(anim.breathePhase) * 0.012;
    anim.bodyBob = gallopBob + breatheBob;

    if (bodyRef.current) {
      if (newState === 'focus') {
        // Sitting pose
        bodyRef.current.position.y = 0.42 + breatheBob;
        bodyRef.current.rotation.x = 0.08;
      } else {
        bodyRef.current.position.y = 0.6 + anim.bodyBob;
        bodyRef.current.rotation.x = -blend * 0.1;
      }
    }

    // Head
    if (headRef.current) {
      if (newState === 'focus') {
        headRef.current.rotation.x = anim.headRotX + 0.1;
        headRef.current.rotation.y = anim.headRotY;
        headRef.current.rotation.z = Math.sin(elapsed * 0.5) * 0.03;
      } else {
        headRef.current.rotation.x = anim.headRotX - blend * 0.06;
        headRef.current.rotation.y = anim.headRotY;
        headRef.current.rotation.z = 0;
      }
    }

    // Legs — gallop cycling with realistic gait pattern
    const legAmplitude = blend * 0.65;
    const legCycle = phase * Math.PI * 2;

    if (newState !== 'focus') {
      // Walking/galloping gait: diagonal pairs move together
      if (leftFrontLegRef.current) {
        leftFrontLegRef.current.rotation.x = Math.sin(legCycle) * legAmplitude;
      }
      if (rightFrontLegRef.current) {
        rightFrontLegRef.current.rotation.x = Math.sin(legCycle + Math.PI) * legAmplitude;
      }
      if (leftRearLegRef.current) {
        leftRearLegRef.current.rotation.x = Math.sin(legCycle + Math.PI * 0.5) * legAmplitude * 0.8;
      }
      if (rightRearLegRef.current) {
        rightRearLegRef.current.rotation.x = Math.sin(legCycle + Math.PI * 1.5) * legAmplitude * 0.8;
      }
    } else {
      // Sitting pose: front legs tucked, rear legs folded
      if (leftFrontLegRef.current) leftFrontLegRef.current.rotation.x = -0.35;
      if (rightFrontLegRef.current) rightFrontLegRef.current.rotation.x = -0.35;
      if (leftRearLegRef.current) leftRearLegRef.current.rotation.x = 0.6;
      if (rightRearLegRef.current) rightRearLegRef.current.rotation.x = 0.6;
    }

    // Tail segments — wave propagates from base to tip
    tailGroupsRef.current.forEach((tailGroup, i) => {
      if (!tailGroup) return;
      const t = i / tailSegments;
      const wavePhase = anim.tailWave - t * 2; // wave propagation
      const waveAmplitude = 0.15 + t * 0.25 + blend * 0.15;
      tailGroup.rotation.y = Math.sin(wavePhase) * waveAmplitude;
      tailGroup.rotation.x = -blend * 0.1 * t;
    });

    // Spine glow pulsation
    if (spineGlowRef.current) {
      const glowPulse = 1.5 + Math.sin(elapsed * 2) * 0.5 + blend * 1.5;
      (spineGlowRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = glowPulse;
    }

    // Eye intensity — brighter when observing/focusing
    const eyeIntensity = newState === 'focus' ? 7 : newState === 'observe' ? 5 : 3.0;
    const eyePulse = Math.sin(elapsed * 3) * 0.3;

    if (leftEyeRef.current) {
      (leftEyeRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        eyeIntensity + eyePulse;
    }
    if (rightEyeRef.current) {
      (rightEyeRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        eyeIntensity + eyePulse;
    }

    // ─── Move along scene path based on scroll ───────────────
    if (groupRef.current && scroll) {
      const targetZ = -scroll.progress * 40;
      const targetX = Math.sin(scroll.progress * Math.PI * 2) * 3;
      groupRef.current.position.z += (targetZ - groupRef.current.position.z) * dt * 2;
      groupRef.current.position.x += (targetX - groupRef.current.position.x) * dt * 1.5;

      // Face movement direction
      const moveDir = scroll.velocity;
      if (Math.abs(moveDir) > 0.05) {
        const targetRotY = moveDir > 0 ? 0 : Math.PI;
        groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * dt * 2;
      }
    }
  });

  // ─── Set tail group refs ─────────────────────────────────────
  const setTailRef = useCallback((index: number) => (el: THREE.Group | null) => {
    if (el) tailGroupsRef.current[index] = el;
  }, []);

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* ─── Body ──────────────────────────────────────────── */}
      <group ref={bodyRef} position={[0, 0.6, 0]}>
        {/* Main body — elongated capsule */}
        <mesh material={materials.body} rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.25, 0.85, Math.round(8 * s), Math.round(12 * s)]} />
        </mesh>

        {/* Underbelly — lighter shade */}
        <mesh position={[0, -0.08, 0]} material={materials.bodyLight} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.2, 0.75, Math.round(6 * s), Math.round(8 * s)]} />
        </mesh>

        {/* Chest/shoulder definition */}
        <mesh position={[0.3, 0, 0]} material={materials.body}>
          <sphereGeometry args={[0.2, Math.round(10 * s), Math.round(8 * s)]} />
        </mesh>

        {/* Hip definition */}
        <mesh position={[-0.3, 0, 0]} material={materials.body}>
          <sphereGeometry args={[0.22, Math.round(10 * s), Math.round(8 * s)]} />
        </mesh>

        {/* ─── Spine Bioluminescent Accent ─────────────────── */}
        <mesh
          ref={spineGlowRef}
          position={[0, 0.27, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={materials.glow}
        >
          <capsuleGeometry args={[0.015, 0.8, Math.round(4 * s), Math.round(6 * s)]} />
        </mesh>

        {/* ─── Head ────────────────────────────────────────── */}
        <group ref={headRef} position={[0.55, 0.08, 0]}>
          {/* Head — slightly flattened sphere */}
          <mesh material={materials.body} castShadow>
            <sphereGeometry args={[0.18, Math.round(12 * s), Math.round(10 * s)]} />
          </mesh>

          {/* Snout */}
          <mesh position={[0.13, -0.04, 0]} material={materials.bodyLight}>
            <sphereGeometry args={[0.1, Math.round(8 * s), Math.round(6 * s)]} />
          </mesh>

          {/* Nose */}
          <mesh position={[0.21, -0.03, 0]} material={materials.charcoal}>
            <sphereGeometry args={[0.035, Math.round(6 * s), Math.round(4 * s)]} />
          </mesh>

          {/* ─── Eyes ──────────────────────────────────────── */}
          <mesh
            ref={leftEyeRef}
            position={[0.1, 0.04, 0.1]}
            material={isBlinking ? materials.eyeClosed : materials.eye}
          >
            <sphereGeometry args={[isBlinking ? 0.015 : 0.03, Math.round(8 * s), Math.round(6 * s)]} />
          </mesh>
          <mesh
            ref={rightEyeRef}
            position={[0.1, 0.04, -0.1]}
            material={isBlinking ? materials.eyeClosed : materials.eye}
          >
            <sphereGeometry args={[isBlinking ? 0.015 : 0.03, Math.round(8 * s), Math.round(6 * s)]} />
          </mesh>

          {/* ─── Ears ──────────────────────────────────────── */}
          <group ref={leftEarRef} position={[-0.06, 0.15, 0.09]} rotation={[0.15, 0, 0.15]}>
            <mesh material={materials.body}>
              <coneGeometry args={[0.05, 0.12, Math.round(4 * s)]} />
            </mesh>
            <mesh position={[0, -0.01, 0.015]} material={materials.glow}>
              <coneGeometry args={[0.025, 0.07, Math.round(3 * s)]} />
            </mesh>
          </group>
          <group ref={rightEarRef} position={[-0.06, 0.15, -0.09]} rotation={[0.15, 0, -0.15]}>
            <mesh material={materials.body}>
              <coneGeometry args={[0.05, 0.12, Math.round(4 * s)]} />
            </mesh>
            <mesh position={[0, -0.01, -0.015]} material={materials.glow}>
              <coneGeometry args={[0.025, 0.07, Math.round(3 * s)]} />
            </mesh>
          </group>

          {/* Whisker points — 3 small nodes on each side */}
          {[-1, 1].map(side => (
            <group key={side}>
              {[0, 0.04, -0.04].map((yOff, j) => (
                <mesh
                  key={j}
                  position={[0.18, -0.02 + yOff, side * 0.08]}
                  material={materials.glow}
                >
                  <sphereGeometry args={[0.006, 4, 4]} />
                </mesh>
              ))}
            </group>
          ))}
        </group>

        {/* ─── Front Legs ──────────────────────────────────── */}
        <group ref={leftFrontLegRef} position={[0.3, -0.15, 0.13]}>
          {/* Upper leg */}
          <mesh material={materials.body} position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.04, 0.035, 0.22, Math.round(6 * s)]} />
          </mesh>
          {/* Lower leg */}
          <mesh material={materials.bodyLight} position={[0, -0.25, 0]}>
            <cylinderGeometry args={[0.035, 0.03, 0.15, Math.round(5 * s)]} />
          </mesh>
          {/* Paw */}
          <mesh material={materials.charcoal} position={[0, -0.34, 0]}>
            <sphereGeometry args={[0.04, Math.round(6 * s), Math.round(4 * s)]} />
          </mesh>
        </group>
        <group ref={rightFrontLegRef} position={[0.3, -0.15, -0.13]}>
          <mesh material={materials.body} position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.04, 0.035, 0.22, Math.round(6 * s)]} />
          </mesh>
          <mesh material={materials.bodyLight} position={[0, -0.25, 0]}>
            <cylinderGeometry args={[0.035, 0.03, 0.15, Math.round(5 * s)]} />
          </mesh>
          <mesh material={materials.charcoal} position={[0, -0.34, 0]}>
            <sphereGeometry args={[0.04, Math.round(6 * s), Math.round(4 * s)]} />
          </mesh>
        </group>

        {/* ─── Rear Legs (thicker, more powerful) ──────────── */}
        <group ref={leftRearLegRef} position={[-0.28, -0.15, 0.13]}>
          <mesh material={materials.body} position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.055, 0.04, 0.24, Math.round(6 * s)]} />
          </mesh>
          <mesh material={materials.bodyLight} position={[0, -0.27, 0]}>
            <cylinderGeometry args={[0.04, 0.03, 0.15, Math.round(5 * s)]} />
          </mesh>
          <mesh material={materials.charcoal} position={[0, -0.36, 0]}>
            <sphereGeometry args={[0.045, Math.round(6 * s), Math.round(4 * s)]} />
          </mesh>
        </group>
        <group ref={rightRearLegRef} position={[-0.28, -0.15, -0.13]}>
          <mesh material={materials.body} position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.055, 0.04, 0.24, Math.round(6 * s)]} />
          </mesh>
          <mesh material={materials.bodyLight} position={[0, -0.27, 0]}>
            <cylinderGeometry args={[0.04, 0.03, 0.15, Math.round(5 * s)]} />
          </mesh>
          <mesh material={materials.charcoal} position={[0, -0.36, 0]}>
            <sphereGeometry args={[0.045, Math.round(6 * s), Math.round(4 * s)]} />
          </mesh>
        </group>
      </group>

      {/* ─── Tail (ringed, the civet's signature) ──────────── */}
      <group position={[-0.7, 0.6, 0]}>
        {Array.from({ length: tailSegments }).map((_, i) => {
          const t = i / tailSegments;
          const isRing = i % 2 === 0;
          const radius = 0.04 * (1 - t * 0.65);
          const segmentLen = 0.1;
          // Curve upward and backward
          const curveX = -t * 1.4;
          const curveY = t * 0.25 + Math.sin(t * Math.PI) * 0.25;

          return (
            <group
              key={i}
              ref={setTailRef(i)}
              position={[curveX, curveY, 0]}
            >
              <mesh
                material={isRing ? materials.tailRing : materials.body}
                rotation={[0, 0, Math.PI / 2]}
              >
                <capsuleGeometry args={[radius, segmentLen, Math.round(3 * s), Math.round(6 * s)]} />
              </mesh>
              {/* Electric Blue tip glow on last segment */}
              {i === tailSegments - 1 && (
                <mesh position={[-0.06, 0, 0]} material={materials.glow}>
                  <sphereGeometry args={[0.02, Math.round(6 * s), Math.round(4 * s)]} />
                </mesh>
              )}
            </group>
          );
        })}
      </group>
    </group>
  );
}


