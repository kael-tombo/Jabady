/**
 * Jabady Theme System — Centralized Color Configuration
 *
 * Theme: "Emerald Aurora"
 * - Primary: Deep Emerald (#0A0A0F) — trust, growth, sophistication
 * - Accent: Warm Amber (#06B6D4) — energy, optimism, premium
 * - Surface: Soft Cream (#FAFAFA) — warmth, approachability
 * - Dark: Rich Forest (#09090B) — depth, cinematic 3D
 *
 * All color references should use these constants.
 * CSS variables are defined in globals.css :root
 * Three.js hex values use the 0x prefix versions below.
 */

// ─── CSS Variable Names ────────────────────────────────────
export const THEME = {
  // Primary brand
  primary: '#0A0A0F',        // Deep Emerald — replaces #0A0A0F (navy)
  primaryRgb: '13, 59, 46',  // For rgba()

  // Accent
  accent: '#06B6D4',          // Warm Amber — replaces #06B6D4 (electric blue)
  accentRgb: '245, 166, 35',  // For rgba()
  accentDim: '#C4841A',       // Darker amber for subdued accents
  accentBright: '#FFD166',    // Bright amber for highlights

  // Surface backgrounds
  surface: '#FAFAFA',         // Soft Cream — replaces #FAFAFA
  surfaceDark: '#EDE9E0',     // Darker surface variant

  // Text colors
  textPrimary: '#18181B',     // Deep forest text — replaces #18181B
  textMuted: '#71717A',       // Muted forest — replaces #71717A
  textHeading: '#0A0A0F',     // Same as primary for headings

  // Border
  border: '#E4E4E7',          // Warm border — replaces #E4E4E7

  // Dark section backgrounds (3D/cinematic)
  dark: '#09090B',            // Rich Forest — primary dark bg
  darkDeep: '#04100B',        // Deepest forest
  darkMid: '#0A1F17',         // Mid forest
  darkLight: '#0F2E23',       // Lighter dark

  // 3D Gradient stops
  gradientZenith: '#030A07',  // Sky top
  gradientHorizon: '#0F2E23', // Horizon glow
  gradientGround: '#061510',  // Ground
} as const;

// ─── Three.js Hex Constants (0x prefix) ────────────────────
export const THEME_3D = {
  // Primary
  PRIMARY: 0x0D3B2E,         // Deep Emerald
  PRIMARY_MID: 0x0F4D3A,     // Mid emerald
  PRIMARY_LIGHT: 0x1A6B52,   // Light emerald

  // Accent
  ACCENT: 0xF5A623,          // Warm Amber
  ACCENT_DIM: 0xC4841A,      // Dim amber
  ACCENT_BRIGHT: 0xFFD166,   // Bright amber

  // Dark materials
  DARK: 0x081C15,            // Rich Forest
  DARK_DEEP: 0x04100B,       // Deepest
  DARK_MID: 0x0A1F17,        // Mid
  DARK_LIGHT: 0x0F2E23,      // Lighter dark

  // Surface / ground
  GROUND: 0x061510,          // Ground dark
  GROUND_LIGHT: 0x0C2A1E,   // Ground light

  // Lights
  RIM_ACCENT: 0xF5A623,      // Amber rim
  RIM_SECONDARY: 0x88BBAA,   // Sage secondary
  AMBIENT_WARM: 0x1A3B2E,    // Warm ambient
  FILL_WARM: 0x8B6914,       // Warm fill

  // Hemisphere
  HEMI_SKY: 0x0D3B2E,       // Emerald sky
  HEMI_GROUND: 0x020806,     // Dark ground

  // Directional
  DIR_COLOR: 0x88BBAA,       // Sage directional
} as const;

// ─── Zone Atmosphere Configs ────────────────────────────────
export const ZONE_ATMOSPHERES = {
  'neon-canopy': {
    fogColor: '#050F0A',
    fogNear: 8,
    fogFar: 45,
    ambientColor: '#1A3B2E',
    ambientIntensity: 0.25,
    rimColor: '#06B6D4',
    rimIntensity: 0.6,
  },
  'neural-canyons': {
    fogColor: '#030A07',
    fogNear: 6,
    fogFar: 40,
    ambientColor: '#152820',
    ambientIntensity: 0.2,
    rimColor: '#88BBAA',
    rimIntensity: 0.5,
  },
  'holographic-archive': {
    fogColor: '#040E0A',
    fogNear: 10,
    fogFar: 50,
    ambientColor: '#1E3D30',
    ambientIntensity: 0.3,
    rimColor: '#FFD166',
    rimIntensity: 0.4,
  },
  'apex-summit': {
    fogColor: '#030806',
    fogNear: 12,
    fogFar: 55,
    ambientColor: '#1A3028',
    ambientIntensity: 0.22,
    rimColor: '#C4841A',
    rimIntensity: 0.55,
  },
} as const;

// ─── Mood Colors (per-page) ─────────────────────────────────
export const MOOD_COLORS = {
  home: {
    ambientColor: '#1A3B2E',
    ambientIntensity: 0.25,
    rimColor: '#06B6D4',
    rimIntensity: 0.6,
    secondaryRimColor: '#88BBAA',
    secondaryRimIntensity: 0.3,
    groundLightColor: '#0F2E23',
  },
  services: {
    ambientColor: '#1E4D3A',
    ambientIntensity: 0.28,
    rimColor: '#FFD166',
    rimIntensity: 0.5,
    secondaryRimColor: '#6BAA94',
    secondaryRimIntensity: 0.35,
    groundLightColor: '#0A1F17',
  },
  solutions: {
    ambientColor: '#1A3B2E',
    ambientIntensity: 0.22,
    rimColor: '#06B6D4',
    rimIntensity: 0.55,
    secondaryRimColor: '#5C8B78',
    secondaryRimIntensity: 0.3,
    groundLightColor: '#0F2E23',
  },
  about: {
    ambientColor: '#152820',
    ambientIntensity: 0.2,
    rimColor: '#C4841A',
    rimIntensity: 0.5,
    secondaryRimColor: '#88BBAA',
    secondaryRimIntensity: 0.35,
    groundLightColor: '#0A1F17',
  },
  'case-studies': {
    ambientColor: '#1E3D30',
    ambientIntensity: 0.25,
    rimColor: '#06B6D4',
    rimIntensity: 0.55,
    secondaryRimColor: '#6BAA94',
    secondaryRimIntensity: 0.3,
    groundLightColor: '#0D2820',
  },
  contact: {
    ambientColor: '#1A3B2E',
    ambientIntensity: 0.2,
    rimColor: '#FFD166',
    rimIntensity: 0.4,
    secondaryRimColor: '#5C8B78',
    secondaryRimIntensity: 0.3,
    groundLightColor: '#0A1F17',
  },
  blog: {
    ambientColor: '#152820',
    ambientIntensity: 0.18,
    rimColor: '#C4841A',
    rimIntensity: 0.45,
    secondaryRimColor: '#88BBAA',
    secondaryRimIntensity: 0.3,
    groundLightColor: '#0A1F17',
  },
  resources: {
    ambientColor: '#152820',
    ambientIntensity: 0.18,
    rimColor: '#C4841A',
    rimIntensity: 0.45,
    secondaryRimColor: '#88BBAA',
    secondaryRimIntensity: 0.3,
    groundLightColor: '#0A1F17',
  },
  industries: {
    ambientColor: '#1A3B2E',
    ambientIntensity: 0.22,
    rimColor: '#06B6D4',
    rimIntensity: 0.5,
    secondaryRimColor: '#6BAA94',
    secondaryRimIntensity: 0.3,
    groundLightColor: '#0F2E23',
  },
  'book-consultation': {
    ambientColor: '#1E4D3A',
    ambientIntensity: 0.25,
    rimColor: '#FFD166',
    rimIntensity: 0.5,
    secondaryRimColor: '#5C8B78',
    secondaryRimIntensity: 0.35,
    groundLightColor: '#0D2820',
  },
} as const;
