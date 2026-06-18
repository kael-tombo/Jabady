'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneData } from './SceneData';
import type { ZoneId } from './ZoneStore';

/**
 * ZoneEnvironments — 4 distinct 3D zones in the persistent game world
 *
 * ZONE 1: Neon Canopy — Bioluminescent Madagascar forest at night
 * ZONE 2: Neural Canyons — Abstract geometric data canyons with glass monoliths
 * ZONE 3: Holographic Archive — Serene plaza with floating holographic displays
 * ZONE 4: Apex Summit — Digital mountain peak overlooking glowing cityscape
 *
 * Each zone has unique geometry, atmosphere, and particle effects.
 * Zones blend seamlessly as the camera/civet travels between them.
 */

interface ZoneProps {
  quality: 'high' | 'medium' | 'low';
  sceneData: React.MutableRefObject<SceneData>;
  currentZone: ZoneId;
  transitionProgress: number;
}

// ─── Shared: Sky Dome ────────────────────────────────────────────────
function SkyDome() {
  const skyMat = useMemo(() => new THREE.ShaderMaterial({
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPos.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec3 vWorldPosition;
      void main() {
        float height = normalize(vWorldPosition).y;
        float t = max(0.0, height);
        vec3 zenith = vec3(0.008, 0.03, 0.06);
        vec3 horizon = vec3(0.04, 0.12, 0.24);
        vec3 groundColor = vec3(0.02, 0.05, 0.09);
        vec3 color = t > 0.0 ? mix(horizon, zenith, pow(t, 0.6)) : mix(horizon, groundColor, pow(-t, 0.4));
        float horizonDist = abs(height);
        color += vec3(0.0, 0.72, 1.0) * exp(-horizonDist * 8.0) * 0.15;
        float aurora = sin(vWorldPosition.x * 0.1 + uTime * 0.15) * sin(vWorldPosition.z * 0.08 + uTime * 0.1) * exp(-abs(height - 0.3) * 4.0) * 0.03;
        color += vec3(0.0, 0.4, 0.8) * max(0.0, aurora);
        float starField = step(0.998, fract(sin(dot(vWorldPosition.xz, vec2(12.9898, 78.233))) * 43758.5453));
        color += vec3(1.0) * starField * pow(t, 2.0) * 0.5;
        float starField2 = step(0.997, fract(sin(dot(vWorldPosition.xz, vec2(93.989, 67.345))) * 23421.631));
        color += vec3(0.7, 0.85, 1.0) * starField2 * pow(t, 1.5) * 0.25;
        gl_FragColor = vec4(color, 0.9);
      }
    `,
  }), []);

  useFrame((state) => {
    skyMat.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return <mesh material={skyMat}><sphereGeometry args={[48, 24, 24]} /></mesh>;
}

// ─── ZONE 1: Neon Canopy ────────────────────────────────────────────
function NeonCanopy({ quality, visible }: { quality: 'high' | 'medium' | 'low'; visible: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const count = quality === 'high' ? 20 : quality === 'medium' ? 12 : 6;

  // Tree positions
  const trees = useMemo(() => {
    const t: { pos: [number, number, number]; height: number; variant: string }[] = [];
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      t.push({
        pos: [side * (2 + Math.random() * 5), 0, -i * 2.5],
        height: 2 + Math.random() * 2,
        variant: i % 5 === 0 ? 'sentinel' : 'standard',
      });
    }
    return t;
  }, [count]);

  // Firefly particles
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = quality === 'high' ? 200 : quality === 'medium' ? 100 : 40;
  const [positions, phases] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const ph = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = Math.random() * 10;
      pos[i * 3 + 2] = -Math.random() * 25;
      ph[i] = Math.random() * Math.PI * 2;
    }
    return [pos, ph];
  }, [particleCount]);

  const particleGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  const particleMat = useMemo(() => new THREE.PointsMaterial({
    color: 0x00B8FF, size: 0.05, transparent: true, opacity: 0.3,
    sizeAttenuation: true, blending: THREE.AdditiveBlending, depthWrite: false,
  }), []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    const time = state.clock.elapsedTime;
    const posAttr = particlesRef.current.geometry.attributes.position;
    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;
      posAttr.array[idx] += Math.sin(time * 0.2 + phases[i]) * 0.001;
      posAttr.array[idx + 1] += Math.sin(time * 0.3 + phases[i] * 2) * 0.0008;
      if (posAttr.array[idx + 1] > 10) posAttr.array[idx + 1] = 0;
    }
    posAttr.needsUpdate = true;
    (particlesRef.current.material as THREE.PointsMaterial).opacity = 0.2 + Math.sin(time * 0.8) * 0.1;
  });

  if (!visible) return null;

  return (
    <group ref={groupRef}>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, -10]} receiveShadow>
        <planeGeometry args={[40, 30, 20, 15]} />
        <meshStandardMaterial color={0x060d18} roughness={0.1} metalness={0.95} transparent opacity={0.7} />
      </mesh>

      {/* Instanced trees */}
      {trees.map((tree, i) => (
        <group key={i} position={tree.pos}>
          <mesh position={[0, tree.height * 0.5, 0]}>
            <cylinderGeometry args={[0.1, 0.18, tree.height, 6]} />
            <meshStandardMaterial color={0x0a1628} roughness={0.25} metalness={0.7} transparent opacity={0.5} />
          </mesh>
          <mesh position={[0, tree.height, 0]}>
            <icosahedronGeometry args={[tree.variant === 'sentinel' ? 0.9 : 0.6, 1]} />
            <meshStandardMaterial color={0x0B1F3B} roughness={0.15} metalness={0.85} transparent opacity={0.35} />
          </mesh>
          <mesh position={[0, tree.height, 0]} scale={1.05}>
            <icosahedronGeometry args={[tree.variant === 'sentinel' ? 0.9 : 0.6, 1]} />
            <meshBasicMaterial color={0x00B8FF} wireframe transparent opacity={0.15} />
          </mesh>
          {i < 8 && <pointLight position={[0, 0.5, 0]} color={0x00B8FF} intensity={0.15} distance={5} />}
        </group>
      ))}

      {/* Fireflies */}
      <points ref={particlesRef} geometry={particleGeo} material={particleMat} />

      {/* Ambient glow pools */}
      {Array.from({ length: 4 }).map((_, i) => (
        <mesh key={`pool-${i}`} position={[(Math.random() - 0.5) * 12, -0.1, -i * 6 - 2]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.5, 16]} />
          <meshBasicMaterial color={0x00B8FF} transparent opacity={0.03} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}

      {/* Accent lights */}
      <pointLight position={[-5, 3, -5]} color={0x00B8FF} intensity={0.4} distance={18} />
      <pointLight position={[5, 2, -10]} color={0x00B8FF} intensity={0.2} distance={15} />
    </group>
  );
}

// ─── ZONE 2: Neural Canyons ─────────────────────────────────────────
function NeuralCanyons({ quality, visible }: { quality: 'high' | 'medium' | 'low'; visible: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const monolithCount = quality === 'high' ? 14 : quality === 'medium' ? 8 : 4;

  // Data stream particles (vertical lines of light)
  const streamRef = useRef<THREE.Points>(null);
  const streamCount = quality === 'high' ? 150 : 60;
  const [streamPos, streamVel] = useMemo(() => {
    const pos = new Float32Array(streamCount * 3);
    const vel = new Float32Array(streamCount);
    for (let i = 0; i < streamCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 1] = Math.random() * 12;
      pos[i * 3 + 2] = -35 + (Math.random() - 0.5) * 20;
      vel[i] = 0.5 + Math.random() * 1.5;
    }
    return [pos, vel];
  }, [streamCount]);

  const streamGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(streamPos, 3));
    return geo;
  }, [streamPos]);

  const streamMat = useMemo(() => new THREE.PointsMaterial({
    color: 0x00B8FF, size: 0.04, transparent: true, opacity: 0.4,
    sizeAttenuation: true, blending: THREE.AdditiveBlending, depthWrite: false,
  }), []);

  useFrame((state, delta) => {
    if (!streamRef.current) return;
    const dt = Math.min(delta, 0.05);
    const posAttr = streamRef.current.geometry.attributes.position;
    for (let i = 0; i < streamCount; i++) {
      const idx = i * 3;
      posAttr.array[idx + 1] -= streamVel[i] * dt;
      if (posAttr.array[idx + 1] < -1) {
        posAttr.array[idx + 1] = 12;
        posAttr.array[idx] = (Math.random() - 0.5) * 25;
      }
    }
    posAttr.needsUpdate = true;
  });

  if (!visible) return null;

  return (
    <group ref={groupRef} position={[0, 0, -35]}>
      {/* Canyon ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, 0]} receiveShadow>
        <planeGeometry args={[40, 25, 20, 15]} />
        <meshStandardMaterial color={0x040812} roughness={0.05} metalness={0.98} transparent opacity={0.8} />
      </mesh>

      {/* Glass monoliths */}
      {Array.from({ length: monolithCount }).map((_, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        const x = side * (2 + Math.random() * 6);
        const z = -Math.random() * 18;
        const height = 3 + Math.random() * 5;
        const width = 0.3 + Math.random() * 0.4;
        return (
          <group key={i} position={[x, 0, z]}>
            {/* Solid monolith */}
            <mesh position={[0, height * 0.5, 0]}>
              <boxGeometry args={[width, height, width * 0.5]} />
              <meshStandardMaterial color={0x0a1628} roughness={0.05} metalness={0.95} transparent opacity={0.6} />
            </mesh>
            {/* Wireframe overlay */}
            <mesh position={[0, height * 0.5, 0]} scale={1.02}>
              <boxGeometry args={[width, height, width * 0.5]} />
              <meshBasicMaterial color={0x00B8FF} wireframe transparent opacity={0.12} />
            </mesh>
            {/* Data pulse light */}
            {i < 6 && <pointLight position={[0, height * 0.3, 0]} color={0x00B8FF} intensity={0.2} distance={6} />}
          </group>
        );
      })}

      {/* Horizontal data streams (glowing lines) */}
      {Array.from({ length: quality === 'high' ? 4 : 2 }).map((_, i) => (
        <mesh key={`stream-${i}`} position={[(Math.random() - 0.5) * 10, 2 + Math.random() * 4, -8 + Math.random() * 16]} rotation={[0, Math.random() * 0.5, 0]}>
          <planeGeometry args={[12, 0.02]} />
          <meshBasicMaterial color={0x00B8FF} transparent opacity={0.1 + Math.random() * 0.1} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}

      {/* Vertical data rain */}
      <points ref={streamRef} geometry={streamGeo} material={streamMat} />

      {/* Chasm glow lines */}
      <pointLight position={[0, 1, -5]} color={0x00B8FF} intensity={0.5} distance={20} />
      <pointLight position={[-4, 3, -10]} color={0x0044aa} intensity={0.3} distance={15} />
    </group>
  );
}

// ─── ZONE 3: Holographic Archive ────────────────────────────────────
function HolographicArchive({ quality, visible }: { quality: 'high' | 'medium' | 'low'; visible: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const displayCount = quality === 'high' ? 6 : quality === 'medium' ? 3 : 2;

  // Floating holographic display animation
  const displaysRef = useRef<THREE.Group[]>([]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    displaysRef.current.forEach((display, i) => {
      if (!display) return;
      display.position.y = 2.5 + Math.sin(time * 0.5 + i * 1.5) * 0.3;
      display.rotation.y = Math.sin(time * 0.2 + i) * 0.15;
    });
  });

  if (!visible) return null;

  return (
    <group ref={groupRef} position={[0, 0, -70]}>
      {/* Reflective obsidian floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, 0]} receiveShadow>
        <planeGeometry args={[50, 25, 30, 15]} />
        <meshStandardMaterial color={0x020408} roughness={0.02} metalness={0.99} transparent opacity={0.85} envMapIntensity={1.5} />
      </mesh>

      {/* Floating holographic displays */}
      {Array.from({ length: displayCount }).map((_, i) => {
        const angle = (i / displayCount) * Math.PI * 0.8 - Math.PI * 0.4;
        const radius = 5 + Math.random() * 3;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius - 5;
        return (
          <group key={i} ref={(el) => { if (el) displaysRef.current[i] = el; }} position={[x, 2.5, z]}>
            {/* Holographic screen */}
            <mesh>
              <planeGeometry args={[2.5, 1.5]} />
              <meshBasicMaterial color={0x00B8FF} transparent opacity={0.06} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
            </mesh>
            {/* Screen border frame */}
            <mesh>
              <planeGeometry args={[2.6, 1.6]} />
              <meshBasicMaterial color={0x00B8FF} transparent opacity={0.12} wireframe side={THREE.DoubleSide} depthWrite={false} />
            </mesh>
            {/* Data lines inside */}
            {Array.from({ length: 3 }).map((_, j) => (
              <mesh key={j} position={[0, 0.3 - j * 0.3, 0.01]}>
                <planeGeometry args={[2, 0.05]} />
                <meshBasicMaterial color={0x00B8FF} transparent opacity={0.15 + j * 0.05} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
              </mesh>
            ))}
            {/* Floating point light */}
            <pointLight position={[0, 0, 0.5]} color={0x00B8FF} intensity={0.15} distance={4} />
          </group>
        );
      })}

      {/* Central column of light */}
      <mesh position={[0, 4, -5]}>
        <cylinderGeometry args={[0.02, 0.02, 8, 6]} />
        <meshBasicMaterial color={0x00B8FF} transparent opacity={0.15} blending={THREE.AdditiveBlending} />
      </mesh>
      <pointLight position={[0, 4, -5]} color={0x00B8FF} intensity={0.3} distance={12} />

      {/* Soft ambient lighting */}
      <pointLight position={[0, 2, 0]} color={0x3355aa} intensity={0.2} distance={20} />
      <pointLight position={[-6, 3, -8]} color={0x4466aa} intensity={0.15} distance={15} />
    </group>
  );
}

// ─── ZONE 4: Apex Summit ────────────────────────────────────────────
function ApexSummit({ quality, visible }: { quality: 'high' | 'medium' | 'low'; visible: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const nodeCount = quality === 'high' ? 60 : quality === 'medium' ? 30 : 15;

  // Cityscape of interconnected nodes
  const [nodePositions, nodeSizes] = useMemo(() => {
    const pos = new Float32Array(nodeCount * 3);
    const sizes = new Float32Array(nodeCount);
    for (let i = 0; i < nodeCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 5 + Math.random() * 20;
      pos[i * 3] = Math.cos(angle) * dist;
      pos[i * 3 + 1] = -2 + Math.random() * 6;
      pos[i * 3 + 2] = -105 + (Math.random() - 0.5) * 30;
      sizes[i] = 0.1 + Math.random() * 0.3;
    }
    return [pos, sizes];
  }, [nodeCount]);

  const nodeGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    return geo;
  }, [nodePositions]);

  const nodeMat = useMemo(() => new THREE.PointsMaterial({
    color: 0x00B8FF, size: 0.15, transparent: true, opacity: 0.5,
    sizeAttenuation: true, blending: THREE.AdditiveBlending, depthWrite: false,
  }), []);

  // Connection lines between nearby nodes
  const connectionLines = useMemo(() => {
    const lines: { from: [number, number, number]; to: [number, number, number] }[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = nodePositions[i * 3] - nodePositions[j * 3];
        const dy = nodePositions[i * 3 + 1] - nodePositions[j * 3 + 1];
        const dz = nodePositions[i * 3 + 2] - nodePositions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 8 && lines.length < 40) {
          lines.push({
            from: [nodePositions[i * 3], nodePositions[i * 3 + 1], nodePositions[i * 3 + 2]],
            to: [nodePositions[j * 3], nodePositions[j * 3 + 1], nodePositions[j * 3 + 2]],
          });
        }
      }
    }
    return lines;
  }, [nodePositions, nodeCount]);

  // Mountain peak geometry
  const peakMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x060d18, roughness: 0.08, metalness: 0.97, transparent: true, opacity: 0.8,
  }), []);

  if (!visible) return null;

  return (
    <group ref={groupRef}>
      {/* Mountain peak platform */}
      <mesh position={[0, -0.5, -105]} receiveShadow>
        <coneGeometry args={[8, 4, 6]} />
        <meshStandardMaterial color={0x040810} roughness={0.1} metalness={0.9} transparent opacity={0.7} />
      </mesh>
      {/* Flat top */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, -105]}>
        <circleGeometry args={[4, 8]} />
        <meshStandardMaterial color={0x020408} roughness={0.02} metalness={0.99} transparent opacity={0.85} />
      </mesh>

      {/* Cityscape nodes */}
      <points geometry={nodeGeo} material={nodeMat} />

      {/* Connection lines — imperative THREE.Line to avoid JSX <line> TS conflict */}
      {connectionLines.map((line, i) => {
        const lineObj = useMemo(() => {
          const geo = new THREE.BufferGeometry();
          const pos = new Float32Array([...line.from, ...line.to]);
          geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
          const mat = new THREE.LineBasicMaterial({
            color: 0x00B8FF, transparent: true, opacity: 0.06,
            blending: THREE.AdditiveBlending, depthWrite: false,
          });
          return new THREE.Line(geo, mat);
        }, [line]);
        return <primitive key={i} object={lineObj} />;
      })}

      {/* Horizon glow */}
      <pointLight position={[0, 3, -105]} color={0x00B8FF} intensity={0.5} distance={25} />
      <pointLight position={[8, 1, -110]} color={0x0044aa} intensity={0.2} distance={18} />
      <pointLight position={[-8, 1, -100]} color={0x003388} intensity={0.15} distance={15} />
    </group>
  );
}

// ─── Main Zone Environments Component ────────────────────────────────
export default function ZoneEnvironments({ quality, sceneData, currentZone, transitionProgress }: ZoneProps) {
  // All zones are always mounted (for seamless transitions)
  // During a transition, both previous and current zone are visible
  // After transition completes (progress=1), only the current zone renders
  const isNeonCanopy = currentZone === 'neon-canopy' || (transitionProgress < 1);
  const isNeuralCanyons = currentZone === 'neural-canyons' || (transitionProgress < 1);
  const isHolographicArchive = currentZone === 'holographic-archive' || (transitionProgress < 1);
  const isApexSummit = currentZone === 'apex-summit' || (transitionProgress < 1);

  return (
    <group>
      {/* Shared sky dome — always visible */}
      <SkyDome />

      {/* Zone 1: Neon Canopy (0 to -25 Z) */}
      <NeonCanopy quality={quality} visible={isNeonCanopy} />

      {/* Zone 2: Neural Canyons (-25 to -55 Z) */}
      <NeuralCanyons quality={quality} visible={isNeuralCanyons} />

      {/* Zone 3: Holographic Archive (-55 to -85 Z) */}
      <HolographicArchive quality={quality} visible={isHolographicArchive} />

      {/* Zone 4: Apex Summit (-85 to -115 Z) */}
      <ApexSummit quality={quality} visible={isApexSummit} />
    </group>
  );
}
