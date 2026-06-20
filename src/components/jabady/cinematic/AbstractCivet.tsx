'use client';

import { useRef, useMemo, useCallback, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ScrollState } from './useScrollTracker';
import type { CursorState } from './useCursorTracker';
import type { SceneData } from './SceneData';
import { furShellVertexShader, furShellFragmentShader } from './shaders/furShellShaders';
import { eyeVertexShader, eyeFragmentShader, corneaVertexShader, corneaFragmentShader } from './shaders/eyeShaders';

// ─── Color Constants ─────────────────────────────────────────────
const NAVY = 0x0D3B2E;
const NAVY_MID = 0x0F4D3A;
const NAVY_LIGHT = 0x1A6B52;
const CHARCOAL = 0x121E1A;
const FUR_DARK = 0x0A1F17;
const FUR_MID = 0x0F2E23;
const ELECTRIC = 0xF5A623;
const ELECTRIC_DIM = 0xC4841A;
const ELECTRIC_BRIGHT = 0xFFD166;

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

// ─── Helper: Create Fur Shell Materials Array ────────────────────
function createFurShellMaterials(
  shellCount: number,
  baseColor: number,
  tipColor: number,
  accentColor: number,
  furLength: number,
  furDensity: number,
  accentStrength: number,
  sharedUniforms: {
    uTime: { value: number };
    uCameraPos: { value: THREE.Vector3 };
    uLightPos: { value: THREE.Vector3 };
  },
): THREE.ShaderMaterial[] {
  if (shellCount <= 0) return [];
  return Array.from({ length: shellCount }, (_, i) => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: furShellVertexShader,
      fragmentShader: furShellFragmentShader,
      uniforms: {
        uShellIndex: { value: i },
        uShellCount: { value: shellCount },
        uFurLength: { value: furLength },
        uFurDensity: { value: furDensity },
        uTime: sharedUniforms.uTime,
        uBaseColor: { value: new THREE.Color(baseColor) },
        uTipColor: { value: new THREE.Color(tipColor) },
        uAccentColor: { value: new THREE.Color(accentColor) },
        uAccentStrength: { value: accentStrength },
        uLightPos: sharedUniforms.uLightPos,
        uCameraPos: sharedUniforms.uCameraPos,
      },
      transparent: true,
      side: THREE.FrontSide,
      depthWrite: i === 0,
    });
    return mat;
  });
}

// ─── Spine Circuitry Component (Enhanced) ────────────────────────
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

  const nodes = useMemo(() => [
    { x: 0.35, y: 0.35, z: 0 },
    { x: 0.15, y: 0.38, z: 0.04 },
    { x: -0.05, y: 0.38, z: -0.04 },
    { x: -0.25, y: 0.35, z: 0.04 },
    { x: -0.42, y: 0.32, z: -0.04 },
  ], []);

  // Glow halo materials — additive blending for volumetric glow
  const haloMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: ELECTRIC,
    transparent: true,
    opacity: 0.12,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  const haloMatBright = useMemo(() => new THREE.MeshBasicMaterial({
    color: ELECTRIC_BRIGHT,
    transparent: true,
    opacity: 0.08,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  // Mesh refs for halo opacity animation via material access
  const haloMeshRef = useRef<THREE.Mesh>(null);
  const haloBrightMeshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (pulseRef.current) {
      const t = ((time * 0.8) % 1);
      const eased = t < 0.5 ? t * 2 : 2 - t * 2;
      const startNode = nodes[0];
      const endNode = nodes[nodes.length - 1];
      pulseRef.current.position.x = startNode.x + (endNode.x - startNode.x) * eased;
      pulseRef.current.position.y = startNode.y + (endNode.y - startNode.y) * eased;
      pulseRef.current.position.z = startNode.z + (endNode.z - startNode.z) * eased;
      (pulseRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        4 + Math.sin(time * 6) * 2;
    }

    nodeRefs.current.forEach((node, i) => {
      if (node) {
        const phase = time * 2 + i * 1.2;
        (node.material as THREE.MeshStandardMaterial).emissiveIntensity =
          2 + Math.sin(phase) * 1.5;
      }
    });

    // Pulse the halo opacity via mesh ref material access
    const haloOpacity = 0.10 + Math.sin(time * 2.0) * 0.04;
    if (haloMeshRef.current) {
      (haloMeshRef.current.material as THREE.MeshBasicMaterial).opacity = haloOpacity;
    }
    if (haloBrightMeshRef.current) {
      (haloBrightMeshRef.current.material as THREE.MeshBasicMaterial).opacity = haloOpacity * 0.7;
    }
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

      {/* Volumetric glow halo — outer */}
      <mesh ref={haloMeshRef} position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]} material={haloMat}>
        <cylinderGeometry args={[0.045, 0.045, 0.88, 8, 1, true]} />
      </mesh>
      {/* Volumetric glow halo — inner brighter */}
      <mesh ref={haloBrightMeshRef} position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]} material={haloMatBright}>
        <cylinderGeometry args={[0.03, 0.03, 0.86, 8, 1, true]} />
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
      {/* Data pulse glow halo */}
      <mesh ref={(el) => { /* attach to pulse via position update */ }} position={[nodes[0].x, nodes[0].y, nodes[0].z]}>
        <sphereGeometry args={[0.05, Math.round(6 * scale), Math.round(4 * scale)]} />
        <meshBasicMaterial color={ELECTRIC} transparent opacity={0.15} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

// ─── Procedural Civet Component ──────────────────────────────────
function ProceduralCivet({ scrollState, cursorState, quality, civetGroupRef, sceneData }: CivetProps) {
  const internalGroupRef = useRef<THREE.Group>(null);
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

  const _tempWorldPos = useMemo(() => new THREE.Vector3(), []);

  // ─── Quality-derived constants ─────────────────────────────
  const s = quality === 'high' ? 1 : quality === 'medium' ? 0.7 : 0.4;
  const tailSegments = quality === 'low' ? 6 : 10;
  const bodyShellCount = quality === 'high' ? 16 : quality === 'medium' ? 8 : 4;
  const headShellCount = quality === 'high' ? 12 : quality === 'medium' ? 6 : 3;
  const legShellCount = quality === 'high' ? 6 : quality === 'medium' ? 3 : 0;
  const earShellCount = quality === 'high' ? 4 : 0;

  // ─── Shared Uniforms (useRef for safe mutation in useFrame) ─
  const sharedUniforms = useRef({
    uTime: { value: 0 },
    uCameraPos: { value: new THREE.Vector3(0, 2, 5) },
    uLightPos: { value: new THREE.Vector3(5, 10, 5) },
  });

  // ─── Geometries ────────────────────────────────────────────
  const bodyGeom = useMemo(() => {
    const profile = [
      new THREE.Vector2(0.03, -0.48),
      new THREE.Vector2(0.10, -0.42),
      new THREE.Vector2(0.20, -0.30),
      new THREE.Vector2(0.27, -0.15),
      new THREE.Vector2(0.29, 0.00),
      new THREE.Vector2(0.28, 0.10),
      new THREE.Vector2(0.25, 0.20),
      new THREE.Vector2(0.28, 0.32),
      new THREE.Vector2(0.31, 0.42),
      new THREE.Vector2(0.27, 0.52),
      new THREE.Vector2(0.20, 0.60),
      new THREE.Vector2(0.12, 0.66),
      new THREE.Vector2(0.06, 0.72),
    ];
    const geom = new THREE.LatheGeometry(profile, 24);
    // Deform: flatten belly, raise spine ridge for arched back
    const pos = geom.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i); // radial direction (outward from Y axis)
      const y = pos.getY(i); // along body length
      // Flatten belly (negative x in local = bottom in world after rotation)
      if (x < 0) {
        pos.setX(i, x * 0.72);
      } else {
        // Slight spine ridge raise
        const spineFactor = Math.exp(-((y - 0.1) * (y - 0.1)) / 0.15) * 0.06;
        pos.setX(i, x * (1.0 + spineFactor));
      }
    }
    pos.needsUpdate = true;
    geom.computeVertexNormals();
    return geom;
  }, []);

  const headGeom = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.2, Math.round(24 * s), Math.round(18 * s));
    const pos = geom.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Elongate snout direction (+X), flatten slightly vertically
      pos.setX(i, x * 1.25);
      pos.setY(i, y * 0.92);
      // Subtle snout protrusion
      if (x > 0.08) {
        const factor = (x - 0.08) * 0.4;
        pos.setX(i, pos.getX(i) + factor * 0.1);
        pos.setY(i, pos.getY(i) - factor * 0.05);
      }
    }
    pos.needsUpdate = true;
    geom.computeVertexNormals();
    return geom;
  }, [s]);

  const frontLegGeom = useMemo(() => {
    const profile = [
      new THREE.Vector2(0.058, 0.14),
      new THREE.Vector2(0.054, 0.08),
      new THREE.Vector2(0.048, 0.00),
      new THREE.Vector2(0.044, -0.08),
      new THREE.Vector2(0.040, -0.16),
      new THREE.Vector2(0.043, -0.24),
      new THREE.Vector2(0.038, -0.30),
    ];
    return new THREE.LatheGeometry(profile, 10);
  }, []);

  const rearLegGeom = useMemo(() => {
    const profile = [
      new THREE.Vector2(0.068, 0.14),
      new THREE.Vector2(0.064, 0.08),
      new THREE.Vector2(0.058, 0.00),
      new THREE.Vector2(0.050, -0.08),
      new THREE.Vector2(0.044, -0.18),
      new THREE.Vector2(0.046, -0.26),
      new THREE.Vector2(0.040, -0.32),
    ];
    return new THREE.LatheGeometry(profile, 10);
  }, []);

  const earGeom = useMemo(() => {
    return new THREE.ConeGeometry(0.06, 0.14, Math.round(8 * s), 1, true);
  }, [s]);

  const eyeGeom = useMemo(() => {
    // Swap X and Y so the iris pattern faces +X (forward) instead of +Y
    const geom = new THREE.SphereGeometry(0.035, Math.round(16 * s), Math.round(12 * s));
    const pos = geom.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setX(i, y);
      pos.setY(i, x);
    }
    pos.needsUpdate = true;
    geom.computeVertexNormals();
    return geom;
  }, [s]);

  const corneaGeom = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.038, Math.round(16 * s), Math.round(12 * s));
    const pos = geom.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setX(i, y);
      pos.setY(i, x);
    }
    pos.needsUpdate = true;
    geom.computeVertexNormals();
    return geom;
  }, [s]);

  // ─── Base Materials (SSS + standard) ──────────────────────
  const baseMats = useMemo(() => ({
    bodySSS: new THREE.MeshPhysicalMaterial({
      color: NAVY,
      roughness: 0.65,
      metalness: 0.1,
      transmission: 0.08,
      thickness: 0.5,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
    }),
    headSSS: new THREE.MeshPhysicalMaterial({
      color: NAVY_MID,
      roughness: 0.6,
      metalness: 0.1,
      transmission: 0.06,
      thickness: 0.4,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
    }),
    legSSS: new THREE.MeshPhysicalMaterial({
      color: FUR_DARK,
      roughness: 0.7,
      metalness: 0.08,
      transmission: 0.05,
      thickness: 0.3,
      transparent: true,
      opacity: 0.95,
    }),
    rearLegSSS: new THREE.MeshPhysicalMaterial({
      color: FUR_MID,
      roughness: 0.7,
      metalness: 0.08,
      transmission: 0.05,
      thickness: 0.3,
      transparent: true,
      opacity: 0.95,
    }),
    earSSS: new THREE.MeshPhysicalMaterial({
      color: NAVY,
      roughness: 0.65,
      metalness: 0.1,
      transmission: 0.05,
      thickness: 0.3,
      transparent: true,
      opacity: 0.95,
    }),
    glow: new THREE.MeshStandardMaterial({
      color: ELECTRIC,
      emissive: new THREE.Color(ELECTRIC),
      emissiveIntensity: 3.0,
      roughness: 0.15,
      metalness: 0.85,
      transparent: true,
      opacity: 0.95,
    }),
    glowBright: new THREE.MeshStandardMaterial({
      color: ELECTRIC_BRIGHT,
      emissive: new THREE.Color(ELECTRIC_BRIGHT),
      emissiveIntensity: 5.0,
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.98,
    }),
    charcoal: new THREE.MeshStandardMaterial({
      color: CHARCOAL,
      roughness: 0.9,
      metalness: 0.05,
      transparent: true,
      opacity: 0.9,
    }),
    nose: new THREE.MeshStandardMaterial({
      color: 0x080C0A,
      roughness: 0.3,
      metalness: 0.5,
      transparent: true,
      opacity: 0.95,
    }),
    tailRing: new THREE.MeshStandardMaterial({
      color: ELECTRIC_DIM,
      emissive: new THREE.Color(ELECTRIC),
      emissiveIntensity: 2.0,
      roughness: 0.25,
      metalness: 0.7,
      transparent: true,
      opacity: 0.85,
    }),
    tailBase: new THREE.MeshStandardMaterial({
      color: NAVY,
      roughness: 0.8,
      metalness: 0.15,
      transparent: true,
      opacity: 0.95,
    }),
    eyeLow: new THREE.MeshStandardMaterial({
      color: ELECTRIC_BRIGHT,
      emissive: new THREE.Color(ELECTRIC_BRIGHT),
      emissiveIntensity: 6.0,
      roughness: 0.05,
      metalness: 0.95,
      transparent: true,
      opacity: 1.0,
    }),
  }), []);

  // ─── Fur Shell Materials ───────────────────────────────────
  const bodyShellMats = useMemo(
    () => createFurShellMaterials(bodyShellCount, FUR_DARK, NAVY_LIGHT, ELECTRIC, 0.04, 40, 0.6, sharedUniforms.current),
    [bodyShellCount],
  );
  const headShellMats = useMemo(
    () => createFurShellMaterials(headShellCount, FUR_MID, NAVY_MID, ELECTRIC, 0.025, 50, 0.4, sharedUniforms.current),
    [headShellCount],
  );
  const frontLegShellMats = useMemo(
    () => createFurShellMaterials(legShellCount, FUR_DARK, NAVY_MID, ELECTRIC_DIM, 0.02, 35, 0.15, sharedUniforms.current),
    [legShellCount],
  );
  const rearLegShellMats = useMemo(
    () => createFurShellMaterials(legShellCount, FUR_MID, NAVY_MID, ELECTRIC_DIM, 0.022, 32, 0.18, sharedUniforms.current),
    [legShellCount],
  );
  const earShellMats = useMemo(
    () => createFurShellMaterials(earShellCount, NAVY, NAVY_LIGHT, ELECTRIC_DIM, 0.015, 30, 0.1, sharedUniforms.current),
    [earShellCount],
  );

  // ─── Eye Shader Materials ──────────────────────────────────
  const irisMat = useMemo(() => {
    if (quality === 'low') return null;
    return new THREE.ShaderMaterial({
      vertexShader: eyeVertexShader,
      fragmentShader: eyeFragmentShader,
      uniforms: {
        uIrisColor: { value: new THREE.Color(ELECTRIC) },
        uIrisColor2: { value: new THREE.Color(ELECTRIC_DIM) },
        uScleraColor: { value: new THREE.Color(0x1a1a1a) },
        uPupilColor: { value: new THREE.Color(0x000000) },
        uAccentColor: { value: new THREE.Color(ELECTRIC_BRIGHT) },
        uGlowIntensity: { value: 5.0 },
        uTime: sharedUniforms.current.uTime,
        uLightPos: sharedUniforms.current.uLightPos,
        uCameraPos: sharedUniforms.current.uCameraPos,
      },
    });
  }, [quality]);

  const corneaMat = useMemo(() => {
    if (quality !== 'high') return null;
    return new THREE.ShaderMaterial({
      vertexShader: corneaVertexShader,
      fragmentShader: corneaFragmentShader,
      uniforms: {
        uCameraPos: sharedUniforms.current.uCameraPos,
        uLightPos: sharedUniforms.current.uLightPos,
      },
      transparent: true,
      depthWrite: false,
    });
  }, [quality]);

  // ─── Blinking ──────────────────────────────────────────────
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

  // ─── Animation loop ───────────────────────────────────────
  useFrame((state, delta) => {
    const scroll = scrollState.current;
    const cursor = cursorState.current;
    const anim = animState.current;
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;

    // Update shared uniforms
    sharedUniforms.current.uTime.value = elapsed;
    state.camera.getWorldPosition(sharedUniforms.current.uCameraPos.value);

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
          newState = 'prowl';
          break;
        case 'services':
        case 'automation':
        case 'ai-capabilities':
          newState = 'prowl';
          break;
        case 'case-studies':
        case 'testimonials':
          newState = 'observe';
          break;
        case 'conversion':
        case 'roi-calculator':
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

    // Eye intensity updates — handle both ShaderMaterial and MeshStandardMaterial
    if (leftEyeRef.current) {
      const mat = leftEyeRef.current.material;
      if (mat instanceof THREE.ShaderMaterial && mat.uniforms.uGlowIntensity) {
        mat.uniforms.uGlowIntensity.value = eyeIntensity + eyePulse;
      } else if (mat instanceof THREE.MeshStandardMaterial) {
        mat.emissiveIntensity = eyeIntensity + eyePulse;
      }
    }
    if (rightEyeRef.current) {
      const mat = rightEyeRef.current.material;
      if (mat instanceof THREE.ShaderMaterial && mat.uniforms.uGlowIntensity) {
        mat.uniforms.uGlowIntensity.value = eyeIntensity + eyePulse;
      } else if (mat instanceof THREE.MeshStandardMaterial) {
        mat.emissiveIntensity = eyeIntensity + eyePulse;
      }
    }

    if (noseRef.current) (noseRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.1 + Math.sin(elapsed * 1.5) * 0.05;

    // ─── Page transition leap animation ────────────────────────
    if (sceneData) {
      const transition = sceneData.current.transition;
      if (transition.isTransitioning) {
        const t = transition.progress;
        if (transition.phase === 'crouch') {
          anim.transitionLeapY = -t * 0.3;
          if (bodyRef.current) bodyRef.current.scale.y = 1 - t * 0.2;
        } else if (transition.phase === 'leap') {
          const leapT = (t - 0.25) / 0.375;
          anim.transitionLeapY = -0.3 + leapT * 1.5;
          if (bodyRef.current) bodyRef.current.scale.y = 1 + leapT * 0.1;
        } else if (transition.phase === 'land') {
          const landT = (t - 0.625) / 0.375;
          anim.transitionLeapY = 1.2 * (1 - landT);
          if (bodyRef.current) bodyRef.current.scale.y = 1.1 - landT * 0.1;
        }
      } else {
        anim.transitionLeapY *= 0.9;
        if (bodyRef.current && Math.abs(bodyRef.current.scale.y - 1) > 0.001) {
          bodyRef.current.scale.y += (1 - bodyRef.current.scale.y) * dt * 5;
        }
      }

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

  // ─── Render ────────────────────────────────────────────────
  const isLowQuality = quality === 'low';

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={1.5}>
      <group ref={bodyRef} position={[0, 0.7, 0]}>
        {/* ── Body with fur shells ── */}
        <group rotation={[0, 0, Math.PI / 2]}>
          <mesh geometry={bodyGeom} material={baseMats.bodySSS} castShadow renderOrder={0} />
          {bodyShellMats.map((mat, i) => (
            <mesh key={`body-shell-${i}`} geometry={bodyGeom} material={mat} renderOrder={i + 1} />
          ))}
        </group>

        {/* Spine circuitry — bioluminescent pattern with data pulses */}
        <SpineCircuitry spineGlowRef={spineGlowRef} glowMat={baseMats.glow} glowBrightMat={baseMats.glowBright} scale={s} />

        {/* ── Head with fur shells ── */}
        <group ref={headRef} position={[0.6, 0.08, 0]}>
          <group>
            <mesh geometry={headGeom} material={baseMats.headSSS} renderOrder={0} />
            {headShellMats.map((mat, i) => (
              <mesh key={`head-shell-${i}`} geometry={headGeom} material={mat} renderOrder={i + 1} />
            ))}
          </group>

          {/* Nose */}
          <mesh ref={noseRef} position={[0.24, -0.03, 0]} material={baseMats.nose}>
            <sphereGeometry args={[0.04, Math.round(8 * s), Math.round(6 * s)]} />
          </mesh>

          {/* ── Eyes ── */}
          {/* Left Eye */}
          <group position={[0.12, 0.05, 0.12]} scale={[1, isBlinking ? 0.15 : 1, 1]}>
            {isLowQuality ? (
              <mesh ref={leftEyeRef} geometry={eyeGeom} material={baseMats.eyeLow} />
            ) : (
              <>
                <mesh ref={leftEyeRef} geometry={eyeGeom} material={irisMat!} />
                {corneaMat && <mesh geometry={corneaGeom} material={corneaMat} />}
              </>
            )}
          </group>
          {/* Right Eye */}
          <group position={[0.12, 0.05, -0.12]} scale={[1, isBlinking ? 0.15 : 1, 1]}>
            {isLowQuality ? (
              <mesh ref={rightEyeRef} geometry={eyeGeom} material={baseMats.eyeLow} />
            ) : (
              <>
                <mesh ref={rightEyeRef} geometry={eyeGeom} material={irisMat!} />
                {corneaMat && <mesh geometry={corneaGeom} material={corneaMat} />}
              </>
            )}
          </group>

          {/* Eye glow halos (when not blinking) */}
          {!isBlinking && (
            <>
              <mesh position={[0.12, 0.05, 0.12]} material={baseMats.glow}>
                <sphereGeometry args={[0.05, Math.round(8 * s), Math.round(6 * s)]} />
              </mesh>
              <mesh position={[0.12, 0.05, -0.12]} material={baseMats.glow}>
                <sphereGeometry args={[0.05, Math.round(8 * s), Math.round(6 * s)]} />
              </mesh>
            </>
          )}

          {/* ── Ears with fur shells ── */}
          <group ref={leftEarRef} position={[-0.06, 0.17, 0.1]} rotation={[0.2, 0, 0.2]}>
            <mesh geometry={earGeom} material={baseMats.earSSS} renderOrder={0} />
            {earShellMats.map((mat, i) => (
              <mesh key={`lear-shell-${i}`} geometry={earGeom} material={mat} renderOrder={i + 1} />
            ))}
            <mesh position={[0, -0.01, 0.02]} material={baseMats.glow}>
              <coneGeometry args={[0.03, 0.08, Math.round(4 * s)]} />
            </mesh>
          </group>
          <group ref={rightEarRef} position={[-0.06, 0.17, -0.1]} rotation={[0.2, 0, -0.2]}>
            <mesh geometry={earGeom} material={baseMats.earSSS} renderOrder={0} />
            {earShellMats.map((mat, i) => (
              <mesh key={`rear-shell-${i}`} geometry={earGeom} material={mat} renderOrder={i + 1} />
            ))}
            <mesh position={[0, -0.01, -0.02]} material={baseMats.glow}>
              <coneGeometry args={[0.03, 0.08, Math.round(4 * s)]} />
            </mesh>
          </group>

          {/* Whiskers */}
          {[-1, 1].map(side => (
            <group key={side}>
              {[0.04, 0, -0.04].map((yOff, j) => (
                <mesh key={j} position={[0.2, -0.02 + yOff, side * 0.09]} material={baseMats.glow}>
                  <sphereGeometry args={[0.007, 4, 4]} />
                </mesh>
              ))}
            </group>
          ))}
        </group>

        {/* ── Front Legs with fur shells ── */}
        <group ref={leftFrontLegRef} position={[0.32, -0.18, 0.14]}>
          <mesh geometry={frontLegGeom} material={baseMats.legSSS} renderOrder={0} />
          {frontLegShellMats.map((mat, i) => (
            <mesh key={`lfl-shell-${i}`} geometry={frontLegGeom} material={mat} renderOrder={i + 1} />
          ))}
          <mesh position={[0, -0.28, 0]} material={baseMats.charcoal}>
            <sphereGeometry args={[0.042, Math.round(6 * s), Math.round(4 * s)]} />
          </mesh>
        </group>
        <group ref={rightFrontLegRef} position={[0.32, -0.18, -0.14]}>
          <mesh geometry={frontLegGeom} material={baseMats.legSSS} renderOrder={0} />
          {frontLegShellMats.map((mat, i) => (
            <mesh key={`rfl-shell-${i}`} geometry={frontLegGeom} material={mat} renderOrder={i + 1} />
          ))}
          <mesh position={[0, -0.28, 0]} material={baseMats.charcoal}>
            <sphereGeometry args={[0.042, Math.round(6 * s), Math.round(4 * s)]} />
          </mesh>
        </group>

        {/* ── Rear Legs with fur shells ── */}
        <group ref={leftRearLegRef} position={[-0.3, -0.18, 0.14]}>
          <mesh geometry={rearLegGeom} material={baseMats.rearLegSSS} renderOrder={0} />
          {rearLegShellMats.map((mat, i) => (
            <mesh key={`lrl-shell-${i}`} geometry={rearLegGeom} material={mat} renderOrder={i + 1} />
          ))}
          <mesh position={[0, -0.30, 0]} material={baseMats.charcoal}>
            <sphereGeometry args={[0.048, Math.round(6 * s), Math.round(4 * s)]} />
          </mesh>
        </group>
        <group ref={rightRearLegRef} position={[-0.3, -0.18, -0.14]}>
          <mesh geometry={rearLegGeom} material={baseMats.rearLegSSS} renderOrder={0} />
          {rearLegShellMats.map((mat, i) => (
            <mesh key={`rrl-shell-${i}`} geometry={rearLegGeom} material={mat} renderOrder={i + 1} />
          ))}
          <mesh position={[0, -0.30, 0]} material={baseMats.charcoal}>
            <sphereGeometry args={[0.048, Math.round(6 * s), Math.round(4 * s)]} />
          </mesh>
        </group>
      </group>

      {/* ── Tail (ringed, no fur shells — brand motif) ── */}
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
              <mesh material={isRing ? baseMats.tailRing : baseMats.tailBase} rotation={[0, 0, Math.PI / 2]}>
                <capsuleGeometry args={[radius, segmentLen, Math.round(3 * s), Math.round(6 * s)]} />
              </mesh>
              {i >= tailSegments - 2 && (
                <mesh position={[-0.06, 0, 0]} material={baseMats.glowBright}>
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

// ─── Main Export ──────────────────────────────────────────────────
export default function AbstractCivet(props: CivetProps) {
  return <ProceduralCivet {...props} />;
}
