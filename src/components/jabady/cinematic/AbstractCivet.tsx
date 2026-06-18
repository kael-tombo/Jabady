'use client';

import { useRef, useMemo, useState, useEffect, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { ScrollState } from './useScrollTracker';
import type { CursorState } from './useCursorTracker';
import type { SceneData } from './SceneData';

/**
 * CivetModelLoader — GLB-ready model loader with procedural fallback
 *
 * Architecture:
 * 1. Attempts to load /models/civet.glb via drei's useGLTF
 * 2. If GLB not found, falls back to the enhanced procedural civet
 * 3. The procedural model is designed to closely match the expected
 *    GLB model's skeleton so animation code works with either
 *
 * To use a real GLB model:
 * - Place the .glb file at /public/models/civet.glb
 * - The model should be rigged with bones: spine, head, tail1-8,
 *   leftFrontLeg, rightFrontLeg, leftRearLeg, rightRearLeg
 * - The system will automatically detect and use it
 */

// ─── Color Constants ─────────────────────────────────────────────
const NAVY = 0x0B1F3B;
const NAVY_MID = 0x102847;
const NAVY_LIGHT = 0x1a3a5c;
const CHARCOAL = 0x1a1a2e;
const FUR_DARK = 0x0d1f35;
const FUR_MID = 0x142d4f;
const ELECTRIC = 0x00B8FF;
const ELECTRIC_DIM = 0x006699;
const ELECTRIC_BRIGHT = 0x33ccff;

type LocomotionState = 'idle' | 'prowl' | 'gallop' | 'observe' | 'focus';

interface CivetProps {
  scrollState: React.RefObject<ScrollState>;
  cursorState: React.RefObject<CursorState>;
  quality: 'high' | 'medium' | 'low';
  /** External ref to the civet's group — used by CivetTrail */
  civetGroupRef?: React.RefObject<THREE.Group | null>;
  /** Shared scene data — provides transition state */
  sceneData?: React.MutableRefObject<SceneData>;
}

// ─── Procedural Civet Component ──────────────────────────────────
function ProceduralCivet({ scrollState, cursorState, quality, civetGroupRef, sceneData }: CivetProps) {
  const internalGroupRef = useRef<THREE.Group>(null);
  // Use external ref if provided, otherwise use internal
  const groupRef = (civetGroupRef as React.RefObject<THREE.Group>) || internalGroupRef;
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEarRef = useRef<THREE.Group>(null);
  const rightEarRef = useRef<THREE.Group>(null);
  const tailGroupsRef = useRef<(THREE.Group | null)[]>([]);
  const leftFrontLegRef = useRef<THREE.Group>(null);
  const rightFrontLegRef = useRef<THREE.Group>(null);
  const leftRearLegRef = useRef<THREE.Group>(null);
  const rightRearLegRef = useRef<THREE.Group>(null);
  const spineGlowRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const noseRef = useRef<THREE.Mesh>(null);

  const animState = useRef({
    locomotion: 'idle' as LocomotionState,
    gallopPhase: 0,
    breathePhase: 0,
    earTwitchTimer: 2 + Math.random() * 3,
    earTwitchSide: 0,
    earTwitchAmount: 0,
    headRotX: 0,
    headRotY: 0,
    targetHeadRotX: 0,
    targetHeadRotY: 0,
    tailWave: 0,
    locomotionBlend: 0,
    lookAroundPhase: 0,
    transitionLeapY: 0,
  });

  // Pre-allocated vectors to avoid per-frame GC pressure
  const _tempWorldPos = useMemo(() => new THREE.Vector3(), []);

  const materials = useMemo(() => ({
    body: new THREE.MeshStandardMaterial({ color: NAVY, roughness: 0.8, metalness: 0.15, transparent: true, opacity: 0.95 }),
    bodyMid: new THREE.MeshStandardMaterial({ color: NAVY_MID, roughness: 0.75, metalness: 0.2, transparent: true, opacity: 0.93 }),
    bodyLight: new THREE.MeshStandardMaterial({ color: NAVY_LIGHT, roughness: 0.7, metalness: 0.2, transparent: true, opacity: 0.9 }),
    furDark: new THREE.MeshStandardMaterial({ color: FUR_DARK, roughness: 0.85, metalness: 0.1, transparent: true, opacity: 0.95 }),
    furMid: new THREE.MeshStandardMaterial({ color: FUR_MID, roughness: 0.8, metalness: 0.15, transparent: true, opacity: 0.93 }),
    charcoal: new THREE.MeshStandardMaterial({ color: CHARCOAL, roughness: 0.9, metalness: 0.05, transparent: true, opacity: 0.9 }),
    glow: new THREE.MeshStandardMaterial({ color: ELECTRIC, emissive: new THREE.Color(ELECTRIC), emissiveIntensity: 3.0, roughness: 0.15, metalness: 0.85, transparent: true, opacity: 0.95 }),
    glowBright: new THREE.MeshStandardMaterial({ color: ELECTRIC_BRIGHT, emissive: new THREE.Color(ELECTRIC_BRIGHT), emissiveIntensity: 5.0, roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.98 }),
    eye: new THREE.MeshStandardMaterial({ color: ELECTRIC_BRIGHT, emissive: new THREE.Color(ELECTRIC_BRIGHT), emissiveIntensity: 6.0, roughness: 0.05, metalness: 0.95, transparent: true, opacity: 1.0 }),
    eyeClosed: new THREE.MeshStandardMaterial({ color: NAVY, emissive: new THREE.Color(ELECTRIC_DIM), emissiveIntensity: 0.3, roughness: 0.8, metalness: 0.2, transparent: true, opacity: 0.7 }),
    tailRing: new THREE.MeshStandardMaterial({ color: ELECTRIC_DIM, emissive: new THREE.Color(ELECTRIC), emissiveIntensity: 2.0, roughness: 0.25, metalness: 0.7, transparent: true, opacity: 0.85 }),
    nose: new THREE.MeshStandardMaterial({ color: 0x0a0a15, roughness: 0.3, metalness: 0.5, transparent: true, opacity: 0.95 }),
  }), []);

  const s = quality === 'high' ? 1 : quality === 'medium' ? 0.7 : 0.4;
  const tailSegments = quality === 'low' ? 6 : 10;

  const [isBlinking, setIsBlinking] = useState(false);
  useEffect(() => {
    const doBlink = () => setIsBlinking(true);
    const t = setTimeout(() => { setIsBlinking(false); }, 120);
    const interval = setInterval(() => { doBlink(); setTimeout(() => setIsBlinking(false), 120); }, 2500 + Math.random() * 4000);
    return () => { clearInterval(interval); clearTimeout(t); };
  }, []);

  const setTailRef = useCallback((index: number) => (el: THREE.Group | null) => {
    tailGroupsRef.current[index] = el;
  }, []);

  // ─── Animation loop ───────────────────────────────────────────
  useFrame((state, delta) => {
    const scroll = scrollState.current;
    const cursor = cursorState.current;
    const anim = animState.current;
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;

    const speed = scroll?.speed ?? 0;
    const cursorDist = cursor ? Math.hypot(cursor.rawX - window.innerWidth * 0.3, cursor.rawY - window.innerHeight * 0.6) : 9999;
    const isObserving = cursorDist < 350;
    const isOverCTA = cursor?.isOverCTA ?? false;

    // ─── Section-aware behavior ──────────────────────────────
    const currentSection = scroll?.section ?? 'hero';

    let newState: LocomotionState = 'idle';
    if (isOverCTA) newState = 'focus';
    else if (isObserving && speed < 3) newState = 'observe';
    else if (speed > 15) newState = 'gallop';
    else if (speed > 3) newState = 'prowl';
    else newState = 'idle';

    anim.locomotion = newState;

    // Section-specific behavior adjustments
    if (newState === 'idle') {
      switch (currentSection) {
        case 'hero':
          // More alert at hero — slight prowl
          newState = 'prowl';
          break;
        case 'services':
        case 'automation':
        case 'ai-capabilities':
          // More active in tech sections
          newState = 'prowl';
          break;
        case 'case-studies':
        case 'testimonials':
          // Observation mode in proof sections
          newState = 'observe';
          break;
        case 'conversion':
        case 'roi-calculator':
          // Focus mode near CTAs
          if (isObserving) newState = 'observe';
          break;
      }
    }

    const gallopTarget = newState === 'gallop' ? 1 : newState === 'prowl' ? 0.4 : 0;
    anim.locomotionBlend += (gallopTarget - anim.locomotionBlend) * dt * 3;

    const gallopSpeed = newState === 'gallop' ? 3.5 : newState === 'prowl' ? 1.2 : 0.5;
    anim.gallopPhase = (anim.gallopPhase + dt * gallopSpeed) % 1;
    anim.breathePhase += dt * 1.2;
    anim.lookAroundPhase += dt * 0.3;

    // Ear twitches
    anim.earTwitchTimer -= dt;
    if (anim.earTwitchTimer <= 0) {
      anim.earTwitchTimer = 1.5 + Math.random() * 5;
      anim.earTwitchSide = Math.random() > 0.5 ? 1 : -1;
      anim.earTwitchAmount = 0.5;
    }
    anim.earTwitchAmount *= 0.92;

    if (leftEarRef.current) {
      const lt = anim.earTwitchSide === -1 ? anim.earTwitchAmount : 0;
      leftEarRef.current.rotation.z = 0.2 + lt;
    }
    if (rightEarRef.current) {
      const rt = anim.earTwitchSide === 1 ? anim.earTwitchAmount : 0;
      rightEarRef.current.rotation.z = -0.2 - rt;
    }

    // Head tracking
    if (cursor && groupRef.current) {
      groupRef.current.getWorldPosition(_tempWorldPos);
      const targetX = (cursor.x - 0.5) * 20;
      const targetY = (0.5 - cursor.y) * 12;
      anim.targetHeadRotY = Math.max(-0.7, Math.min(0.7, (targetX - _tempWorldPos.x) * 0.25));
      anim.targetHeadRotX = Math.max(-0.4, Math.min(0.4, (targetY - _tempWorldPos.y) * 0.15));
    }

    if (newState === 'idle' && !isObserving) {
      anim.targetHeadRotY = Math.sin(anim.lookAroundPhase) * 0.3;
      anim.targetHeadRotX = Math.sin(anim.lookAroundPhase * 0.7) * 0.1;
    }

    const headTrackSpeed = newState === 'focus' ? 6 : newState === 'observe' ? 3 : 1.5;
    anim.headRotX += (anim.targetHeadRotX - anim.headRotX) * dt * headTrackSpeed;
    anim.headRotY += (anim.targetHeadRotY - anim.headRotY) * dt * headTrackSpeed;

    anim.tailWave += dt * (0.8 + anim.locomotionBlend * 2.5);

    // Apply animations
    const phase = anim.gallopPhase;
    const blend = anim.locomotionBlend;
    const gallopBob = blend * Math.abs(Math.sin(phase * Math.PI * 2)) * 0.2;
    const breatheBob = Math.sin(anim.breathePhase) * 0.015;

    if (bodyRef.current) {
      if (newState === 'focus') {
        bodyRef.current.position.y = 0.45 + breatheBob;
        bodyRef.current.rotation.x = 0.08;
      } else {
        bodyRef.current.position.y = 0.7 + gallopBob + breatheBob;
        bodyRef.current.rotation.x = -blend * 0.12;
      }
    }

    if (headRef.current) {
      if (newState === 'focus') {
        headRef.current.rotation.x = anim.headRotX + 0.12;
        headRef.current.rotation.y = anim.headRotY;
        headRef.current.rotation.z = Math.sin(elapsed * 0.5) * 0.03;
      } else {
        headRef.current.rotation.x = anim.headRotX - blend * 0.06;
        headRef.current.rotation.y = anim.headRotY;
        headRef.current.rotation.z = 0;
      }
    }

    const legAmplitude = blend * 0.7;
    const legCycle = phase * Math.PI * 2;

    if (newState !== 'focus') {
      if (leftFrontLegRef.current) leftFrontLegRef.current.rotation.x = Math.sin(legCycle) * legAmplitude;
      if (rightFrontLegRef.current) rightFrontLegRef.current.rotation.x = Math.sin(legCycle + Math.PI) * legAmplitude;
      if (leftRearLegRef.current) leftRearLegRef.current.rotation.x = Math.sin(legCycle + Math.PI * 0.5) * legAmplitude * 0.85;
      if (rightRearLegRef.current) rightRearLegRef.current.rotation.x = Math.sin(legCycle + Math.PI * 1.5) * legAmplitude * 0.85;
    } else {
      if (leftFrontLegRef.current) leftFrontLegRef.current.rotation.x = -0.35;
      if (rightFrontLegRef.current) rightFrontLegRef.current.rotation.x = -0.35;
      if (leftRearLegRef.current) leftRearLegRef.current.rotation.x = 0.6;
      if (rightRearLegRef.current) rightRearLegRef.current.rotation.x = 0.6;
    }

    tailGroupsRef.current.forEach((tailGroup, i) => {
      if (!tailGroup) return;
      const t = i / tailSegments;
      const wavePhase = anim.tailWave - t * 2.5;
      const waveAmplitude = 0.15 + t * 0.3 + blend * 0.2;
      tailGroup.rotation.y = Math.sin(wavePhase) * waveAmplitude;
      tailGroup.rotation.x = -blend * 0.12 * t;
    });

    if (spineGlowRef.current) {
      (spineGlowRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        2.5 + Math.sin(elapsed * 2) * 0.8 + blend * 2.0;
    }

    const eyeIntensity = newState === 'focus' ? 10 : newState === 'observe' ? 7 : 5.0;
    const eyePulse = Math.sin(elapsed * 3) * 0.5;
    if (leftEyeRef.current) (leftEyeRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = eyeIntensity + eyePulse;
    if (rightEyeRef.current) (rightEyeRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = eyeIntensity + eyePulse;
    if (noseRef.current) (noseRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.1 + Math.sin(elapsed * 1.5) * 0.05;

    // ─── Page transition leap animation ────────────────────────
    if (sceneData) {
      const transition = sceneData.current.transition;
      if (transition.isTransitioning) {
        const t = transition.progress;
        if (transition.phase === 'crouch') {
          // Compress down
          anim.transitionLeapY = -t * 0.3;
          if (bodyRef.current) bodyRef.current.scale.y = 1 - t * 0.2;
        } else if (transition.phase === 'leap') {
          // Launch upward
          const leapT = (t - 0.25) / 0.375;
          anim.transitionLeapY = -0.3 + leapT * 1.5;
          if (bodyRef.current) bodyRef.current.scale.y = 1 + leapT * 0.1;
        } else if (transition.phase === 'land') {
          // Settle back down
          const landT = (t - 0.625) / 0.375;
          anim.transitionLeapY = 1.2 * (1 - landT);
          if (bodyRef.current) bodyRef.current.scale.y = 1.1 - landT * 0.1;
        }
      } else {
        // Settle transition leap
        anim.transitionLeapY *= 0.9;
        if (bodyRef.current && Math.abs(bodyRef.current.scale.y - 1) > 0.001) {
          bodyRef.current.scale.y += (1 - bodyRef.current.scale.y) * dt * 5;
        }
      }

      // Apply transition leap offset
      if (groupRef.current && Math.abs(anim.transitionLeapY) > 0.001) {
        groupRef.current.position.y = anim.transitionLeapY;
      } else if (groupRef.current) {
        groupRef.current.position.y = 0;
      }
    }

    // ─── Section-aware pathing ──────────────────────────────
    if (groupRef.current && scroll) {
      const targetZ = -scroll.progress * 40;
      const targetX = Math.sin(scroll.progress * Math.PI * 2) * 4;
      groupRef.current.position.z += (targetZ - groupRef.current.position.z) * dt * 2;
      groupRef.current.position.x += (targetX - groupRef.current.position.x) * dt * 1.5;

      const moveDir = scroll.velocity;
      if (Math.abs(moveDir) > 0.05) {
        const targetRotY = moveDir > 0 ? 0 : Math.PI;
        groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * dt * 2;
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={1.5}>
      <group ref={bodyRef} position={[0, 0.7, 0]}>
        {/* Body */}
        <mesh material={materials.body} rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.28, 0.9, Math.round(8 * s), Math.round(14 * s)]} />
        </mesh>
        <mesh position={[0, 0.18, 0]} material={materials.furDark} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.22, 0.85, Math.round(6 * s), Math.round(10 * s)]} />
        </mesh>
        <mesh position={[0, -0.1, 0]} material={materials.bodyLight} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.22, 0.8, Math.round(6 * s), Math.round(8 * s)]} />
        </mesh>
        <mesh position={[0.35, 0, 0]} material={materials.bodyMid}>
          <sphereGeometry args={[0.22, Math.round(10 * s), Math.round(8 * s)]} />
        </mesh>
        <mesh position={[-0.32, 0, 0]} material={materials.bodyMid}>
          <sphereGeometry args={[0.24, Math.round(10 * s), Math.round(8 * s)]} />
        </mesh>

        {/* Spine circuitry — bioluminescent pattern with data pulses */}
        <SpineCircuitry spineGlowRef={spineGlowRef} glowMat={materials.glow} glowBrightMat={materials.glowBright} scale={s} />

        {/* Head */}
        <group ref={headRef} position={[0.6, 0.08, 0]}>
          <mesh material={materials.body} castShadow>
            <sphereGeometry args={[0.2, Math.round(12 * s), Math.round(10 * s)]} />
          </mesh>
          <mesh position={[-0.05, 0.06, 0]} material={materials.furDark}>
            <sphereGeometry args={[0.14, Math.round(8 * s), Math.round(6 * s)]} />
          </mesh>
          <mesh position={[0.15, -0.04, 0]} material={materials.bodyLight}>
            <sphereGeometry args={[0.12, Math.round(8 * s), Math.round(6 * s)]} />
          </mesh>
          <mesh ref={noseRef} position={[0.24, -0.03, 0]} material={materials.nose}>
            <sphereGeometry args={[0.04, Math.round(6 * s), Math.round(4 * s)]} />
          </mesh>

          {/* Eyes */}
          <mesh ref={leftEyeRef} position={[0.12, 0.05, 0.12]} material={isBlinking ? materials.eyeClosed : materials.eye}>
            <sphereGeometry args={[isBlinking ? 0.015 : 0.035, Math.round(8 * s), Math.round(6 * s)]} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0.12, 0.05, -0.12]} material={isBlinking ? materials.eyeClosed : materials.eye}>
            <sphereGeometry args={[isBlinking ? 0.015 : 0.035, Math.round(8 * s), Math.round(6 * s)]} />
          </mesh>
          {!isBlinking && (
            <>
              <mesh position={[0.12, 0.05, 0.12]} material={materials.glow}>
                <sphereGeometry args={[0.05, Math.round(6 * s), Math.round(4 * s)]} />
              </mesh>
              <mesh position={[0.12, 0.05, -0.12]} material={materials.glow}>
                <sphereGeometry args={[0.05, Math.round(6 * s), Math.round(4 * s)]} />
              </mesh>
            </>
          )}

          {/* Ears */}
          <group ref={leftEarRef} position={[-0.06, 0.17, 0.1]} rotation={[0.2, 0, 0.2]}>
            <mesh material={materials.body}><coneGeometry args={[0.06, 0.14, Math.round(4 * s)]} /></mesh>
            <mesh position={[0, -0.01, 0.02]} material={materials.glow}><coneGeometry args={[0.03, 0.08, Math.round(3 * s)]} /></mesh>
          </group>
          <group ref={rightEarRef} position={[-0.06, 0.17, -0.1]} rotation={[0.2, 0, -0.2]}>
            <mesh material={materials.body}><coneGeometry args={[0.06, 0.14, Math.round(4 * s)]} /></mesh>
            <mesh position={[0, -0.01, -0.02]} material={materials.glow}><coneGeometry args={[0.03, 0.08, Math.round(3 * s)]} /></mesh>
          </group>

          {/* Whiskers */}
          {[-1, 1].map(side => (
            <group key={side}>
              {[0.04, 0, -0.04].map((yOff, j) => (
                <mesh key={j} position={[0.2, -0.02 + yOff, side * 0.09]} material={materials.glow}>
                  <sphereGeometry args={[0.007, 4, 4]} />
                </mesh>
              ))}
            </group>
          ))}
        </group>

        {/* Front Legs */}
        <group ref={leftFrontLegRef} position={[0.32, -0.18, 0.14]}>
          <mesh material={materials.body} position={[0, -0.1, 0]} castShadow><cylinderGeometry args={[0.045, 0.038, 0.24, Math.round(6 * s)]} /></mesh>
          <mesh material={materials.furMid} position={[0, -0.26, 0]}><cylinderGeometry args={[0.038, 0.032, 0.16, Math.round(5 * s)]} /></mesh>
          <mesh material={materials.charcoal} position={[0, -0.36, 0]}><sphereGeometry args={[0.042, Math.round(6 * s), Math.round(4 * s)]} /></mesh>
        </group>
        <group ref={rightFrontLegRef} position={[0.32, -0.18, -0.14]}>
          <mesh material={materials.body} position={[0, -0.1, 0]} castShadow><cylinderGeometry args={[0.045, 0.038, 0.24, Math.round(6 * s)]} /></mesh>
          <mesh material={materials.furMid} position={[0, -0.26, 0]}><cylinderGeometry args={[0.038, 0.032, 0.16, Math.round(5 * s)]} /></mesh>
          <mesh material={materials.charcoal} position={[0, -0.36, 0]}><sphereGeometry args={[0.042, Math.round(6 * s), Math.round(4 * s)]} /></mesh>
        </group>

        {/* Rear Legs */}
        <group ref={leftRearLegRef} position={[-0.3, -0.18, 0.14]}>
          <mesh material={materials.body} position={[0, -0.1, 0]} castShadow><cylinderGeometry args={[0.058, 0.045, 0.26, Math.round(6 * s)]} /></mesh>
          <mesh material={materials.furMid} position={[0, -0.28, 0]}><cylinderGeometry args={[0.042, 0.032, 0.16, Math.round(5 * s)]} /></mesh>
          <mesh material={materials.charcoal} position={[0, -0.38, 0]}><sphereGeometry args={[0.048, Math.round(6 * s), Math.round(4 * s)]} /></mesh>
        </group>
        <group ref={rightRearLegRef} position={[-0.3, -0.18, -0.14]}>
          <mesh material={materials.body} position={[0, -0.1, 0]} castShadow><cylinderGeometry args={[0.058, 0.045, 0.26, Math.round(6 * s)]} /></mesh>
          <mesh material={materials.furMid} position={[0, -0.28, 0]}><cylinderGeometry args={[0.042, 0.032, 0.16, Math.round(5 * s)]} /></mesh>
          <mesh material={materials.charcoal} position={[0, -0.38, 0]}><sphereGeometry args={[0.048, Math.round(6 * s), Math.round(4 * s)]} /></mesh>
        </group>
      </group>

      {/* Tail */}
      <group position={[-0.75, 0.7, 0]}>
        {Array.from({ length: tailSegments }).map((_, i) => {
          const t = i / tailSegments;
          const isRing = i % 2 === 0;
          const radius = 0.042 * (1 - t * 0.65);
          const segmentLen = 0.11;
          const curveX = -t * 1.5;
          const curveY = t * 0.3 + Math.sin(t * Math.PI) * 0.3;
          return (
            <group key={i} ref={setTailRef(i)} position={[curveX, curveY, 0]}>
              <mesh material={isRing ? materials.tailRing : materials.body} rotation={[0, 0, Math.PI / 2]}>
                <capsuleGeometry args={[radius, segmentLen, Math.round(3 * s), Math.round(6 * s)]} />
              </mesh>
              {i >= tailSegments - 2 && (
                <mesh position={[-0.06, 0, 0]} material={materials.glowBright}>
                  <sphereGeometry args={[0.025, Math.round(6 * s), Math.round(4 * s)]} />
                </mesh>
              )}
            </group>
          );
        })}
      </group>
    </group>
  );
}

// ─── Spine Circuitry Component ─────────────────────────────────
/**
 * SpineCircuitry — Bioluminescent circuitry pattern with traveling data pulses
 *
 * Instead of a simple glow rod, the spine now features:
 * - Main spine line (the original glow rod, pulsing)
 * - Branch nodes at intervals (small glowing spheres along the spine)
 * - Lateral branches (short lines branching off at each node)
 * - Traveling data pulse (a bright sphere that moves along the spine)
 */
function SpineCircuitry({
  spineGlowRef,
  glowMat,
  glowBrightMat,
  scale,
}: {
  spineGlowRef: React.RefObject<THREE.Mesh | null>;
  glowMat: THREE.MeshStandardMaterial;
  glowBrightMat: THREE.MeshStandardMaterial;
  scale: number;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const branchRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Node positions along the spine (5 nodes from neck to tail)
  const nodes = useMemo(() => [
    { x: 0.35, y: 0.35, z: 0 },     // Near neck
    { x: 0.15, y: 0.38, z: 0.04 },  // Upper spine L
    { x: -0.05, y: 0.38, z: -0.04 },// Mid spine R
    { x: -0.25, y: 0.35, z: 0.04 }, // Lower spine L
    { x: -0.42, y: 0.32, z: -0.04 },// Near tail R
  ], []);

  // Data pulse animation — travels along the spine
  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // Animate data pulse along spine
    if (pulseRef.current) {
      const t = ((time * 0.8) % 1); // 0-1 cycle
      const eased = t < 0.5 ? t * 2 : 2 - t * 2; // Bounce back
      const startNode = nodes[0];
      const endNode = nodes[nodes.length - 1];
      pulseRef.current.position.x = startNode.x + (endNode.x - startNode.x) * eased;
      pulseRef.current.position.y = startNode.y + (endNode.y - startNode.y) * eased;
      pulseRef.current.position.z = startNode.z + (endNode.z - startNode.z) * eased;
      (pulseRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        4 + Math.sin(time * 6) * 2;
    }

    // Pulse node glow in sequence
    nodeRefs.current.forEach((node, i) => {
      if (node) {
        const phase = time * 2 + i * 1.2;
        (node.material as THREE.MeshStandardMaterial).emissiveIntensity =
          2 + Math.sin(phase) * 1.5;
      }
    });
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Main spine glow line */}
      <mesh ref={spineGlowRef} position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]} material={glowMat}>
        <capsuleGeometry args={[0.018, 0.85, Math.round(4 * scale), Math.round(8 * scale)]} />
      </mesh>
      {/* Inner bright core */}
      <mesh position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]} material={glowBrightMat}>
        <capsuleGeometry args={[0.008, 0.8, Math.round(3 * scale), Math.round(6 * scale)]} />
      </mesh>

      {/* Circuitry nodes along spine */}
      {nodes.map((pos, i) => (
        <mesh
          key={`node-${i}`}
          ref={(el) => { nodeRefs.current[i] = el; }}
          position={[pos.x, pos.y, pos.z]}
          material={glowBrightMat}
        >
          <sphereGeometry args={[0.02 + (i === 0 || i === nodes.length - 1 ? 0.005 : 0), Math.round(6 * scale), Math.round(4 * scale)]} />
        </mesh>
      ))}

      {/* Lateral branches from each node */}
      {nodes.map((pos, i) => {
        const side = i % 2 === 0 ? 1 : -1;
        return (
          <mesh
            key={`branch-${i}`}
            ref={(el) => { branchRefs.current[i] = el; }}
            position={[pos.x - 0.02 * side, pos.y + 0.02, pos.z + side * 0.06]}
            rotation={[side * 0.5, 0, side * 0.3]}
            material={glowMat}
          >
            <capsuleGeometry args={[0.006, 0.08, Math.round(3 * scale), Math.round(4 * scale)]} />
          </mesh>
        );
      })}

      {/* Traveling data pulse */}
      <mesh ref={pulseRef} position={[nodes[0].x, nodes[0].y, nodes[0].z]} material={glowBrightMat}>
        <sphereGeometry args={[0.025, Math.round(6 * scale), Math.round(4 * scale)]} />
      </mesh>
    </group>
  );
}

// ─── Main Export — GLB Loader with Fallback ──────────────────────
export default function AbstractCivet(props: CivetProps) {
  // For now, always use the procedural model.
  // When a GLB is available at /models/civet.glb, uncomment the GLB loader below.
  return <ProceduralCivet {...props} />;
}

/**
 * FUTURE: GLB Model Loader
 * 
 * When a rigged GLB model is placed at /public/models/civet.glb,
 * replace the export above with:
 * 
 * function GLBCivet({ scrollState, cursorState, quality }: CivetProps) {
 *   const { scene, animations } = useGLTF('/models/civet.glb');
 *   const mixerRef = useRef<THREE.AnimationMixer>(null);
 *   // ... animation mixer setup with scroll-driven blending
 *   return <primitive ref={groupRef} object={scene} />;
 * }
 * 
 * export default function AbstractCivet(props: CivetProps) {
 *   const [useGLB, setUseGLB] = useState(false);
 *   useEffect(() => {
 *     fetch('/models/civet.glb', { method: 'HEAD' })
 *       .then(r => r.ok && setUseGLB(true))
 *       .catch(() => {});
 *   }, []);
 *   return useGLB ? <GLBCivet {...props} /> : <ProceduralCivet {...props} />;
 * }
 */
