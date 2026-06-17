import { create } from 'zustand';

/**
 * ZoneStore — Central state for the persistent game world
 *
 * Manages:
 * - Current zone (which 3D environment is active)
 * - Zone transitions (smooth camera movements between zones)
 * - Camera targets (dolly-track coordinates per zone)
 * - FOV dynamics (widens with scroll velocity)
 * - Scroll velocity (mapped to camera effects)
 *
 * Architecture:
 * - Zustand store (no React re-renders for 60fps data)
 * - Zone changes are triggered by Next.js route changes
 * - Camera interpolates smoothly between zone coordinates
 */

export type ZoneId = 'neon-canopy' | 'neural-canyons' | 'holographic-archive' | 'apex-summit';

export interface ZoneConfig {
  id: ZoneId;
  label: string;
  /** Camera position when arriving at this zone */
  cameraPos: { x: number; y: number; z: number };
  /** Camera look-at target */
  cameraTarget: { x: number; y: number; z: number };
  /** Civet position when at this zone */
  civetPos: { x: number; y: number; z: number };
  /** Civet facing rotation Y (radians) */
  civetRotationY: number;
  /** Default civet behavior in this zone */
  civetBehavior: 'prowl' | 'gallop' | 'observe' | 'idle' | 'focus';
  /** FOV at rest in this zone */
  baseFOV: number;
  /** Zone-specific atmosphere */
  atmosphere: {
    fogNear: number;
    fogFar: number;
    fogColor: string;
    ambientIntensity: number;
    ambientColor: string;
    rimIntensity: number;
    rimColor: string;
  };
  /** Which pages map to this zone */
  routes: string[];
}

// ─── Zone Definitions ───────────────────────────────────────────────
export const ZONES: Record<ZoneId, ZoneConfig> = {
  'neon-canopy': {
    id: 'neon-canopy',
    label: 'The Neon Canopy',
    cameraPos: { x: 4, y: 3, z: 6 },
    cameraTarget: { x: 0, y: 0.8, z: 0 },
    civetPos: { x: 0, y: 0, z: 0 },
    civetRotationY: 0,
    civetBehavior: 'prowl',
    baseFOV: 50,
    atmosphere: {
      fogNear: 8,
      fogFar: 50,
      fogColor: '#050c17',
      ambientIntensity: 0.15,
      ambientColor: '#1a2a4a',
      rimIntensity: 1.2,
      rimColor: '#00B8FF',
    },
    routes: ['/', '/about'],
  },
  'neural-canyons': {
    id: 'neural-canyons',
    label: 'The Neural Canyons',
    cameraPos: { x: 5, y: 4, z: -30 },
    cameraTarget: { x: 0, y: 1.0, z: -35 },
    civetPos: { x: 0, y: 0, z: -35 },
    civetRotationY: 0,
    civetBehavior: 'gallop',
    baseFOV: 55,
    atmosphere: {
      fogNear: 6,
      fogFar: 45,
      fogColor: '#040810',
      ambientIntensity: 0.12,
      ambientColor: '#151530',
      rimIntensity: 1.4,
      rimColor: '#00B8FF',
    },
    routes: ['/services', '/solutions', '/industries'],
  },
  'holographic-archive': {
    id: 'holographic-archive',
    label: 'The Holographic Archive',
    cameraPos: { x: 3, y: 2.5, z: -65 },
    cameraTarget: { x: 0, y: 0.6, z: -70 },
    civetPos: { x: 0, y: 0, z: -70 },
    civetRotationY: Math.PI * 0.15,
    civetBehavior: 'observe',
    baseFOV: 48,
    atmosphere: {
      fogNear: 10,
      fogFar: 55,
      fogColor: '#080c14',
      ambientIntensity: 0.2,
      ambientColor: '#2a3040',
      rimIntensity: 0.7,
      rimColor: '#5588bb',
    },
    routes: ['/case-studies', '/resources', '/blog'],
  },
  'apex-summit': {
    id: 'apex-summit',
    label: 'The Apex Summit',
    cameraPos: { x: 2, y: 5, z: -100 },
    cameraTarget: { x: 0, y: 1.5, z: -105 },
    civetPos: { x: 0, y: 0, z: -105 },
    civetRotationY: 0,
    civetBehavior: 'focus',
    baseFOV: 52,
    atmosphere: {
      fogNear: 12,
      fogFar: 65,
      fogColor: '#060a14',
      ambientIntensity: 0.14,
      ambientColor: '#151528',
      rimIntensity: 1.3,
      rimColor: '#00bbff',
    },
    routes: ['/contact', '/book-consultation'],
  },
};

// ─── Route → Zone mapping ───────────────────────────────────────────
export function getZoneForRoute(pathname: string): ZoneId {
  const path = pathname.replace(/^\/|\/$/g, '') || '/';
  for (const [zoneId, zone] of Object.entries(ZONES)) {
    if (zone.routes.some(route => {
      const r = route.replace(/^\/|\/$/g, '') || '/';
      return r === path || (r !== '/' && path.startsWith(r));
    })) {
      return zoneId as ZoneId;
    }
  }
  return 'neon-canopy';
}

// ─── Zustand Store ──────────────────────────────────────────────────
interface ZoneStore {
  /** Currently active zone */
  currentZone: ZoneId;
  /** Zone we're transitioning FROM */
  previousZone: ZoneId | null;
  /** Transition progress 0-1 */
  transitionProgress: number;
  /** Whether a zone transition is in progress */
  isTransitioning: boolean;
  /** Scroll velocity (normalized 0-1) for FOV effects */
  scrollVelocity: number;
  /** Whether a UI element is being "scanned" by the civet */
  isScanning: boolean;
  /** The DOM element being scanned */
  scanTarget: HTMLElement | null;

  // Actions
  setZone: (zone: ZoneId) => void;
  setTransitionProgress: (progress: number) => void;
  completeTransition: () => void;
  setScrollVelocity: (velocity: number) => void;
  setScanning: (isScanning: boolean, target?: HTMLElement | null) => void;
}

export const useZoneStore = create<ZoneStore>((set) => ({
  currentZone: 'neon-canopy',
  previousZone: null,
  transitionProgress: 0,
  isTransitioning: false,
  scrollVelocity: 0,
  isScanning: false,
  scanTarget: null,

  setZone: (zone) => set((state) => {
    if (zone === state.currentZone) return state;
    return {
      previousZone: state.currentZone,
      currentZone: zone,
      isTransitioning: true,
      transitionProgress: 0,
    };
  }),

  setTransitionProgress: (progress) => set({ transitionProgress: Math.min(1, Math.max(0, progress)) }),

  completeTransition: () => set({
    isTransitioning: false,
    transitionProgress: 1,
    previousZone: null,
  }),

  setScrollVelocity: (velocity) => set({ scrollVelocity: Math.min(1, Math.max(0, velocity)) }),

  setScanning: (isScanning, target = null) => set({ isScanning, scanTarget: target }),
}));
