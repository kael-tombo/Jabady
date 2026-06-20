// Fur Shell Texturing Shader — produces layered fur shells with noise
// Each shell layer is slightly offset outward, with noise-based transparency
// that creates the illusion of individual fur strands

export const furShellVertexShader = /* glsl */ `
  uniform float uShellIndex;    // Current shell layer (0 = skin, max = tip)
  uniform float uShellCount;   // Total shell layers
  uniform float uFurLength;    // Maximum fur length
  uniform float uFurDensity;   // Noise frequency for fur pattern
  uniform float uTime;         // For wind animation

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying float vShellLayer;   // 0..1 normalized layer
  varying vec2 vUv;

  // Simplex 3D noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.xxyy;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    float layerNorm = uShellIndex / uShellCount;
    vShellLayer = layerNorm;

    // Displacement along normal — shells move outward
    float displacement = layerNorm * uFurLength;

    // Add wind sway that increases with height
    float windStrength = layerNorm * layerNorm * 0.03;
    float windX = sin(uTime * 1.5 + position.y * 2.0) * windStrength;
    float windZ = cos(uTime * 1.2 + position.x * 1.5) * windStrength;

    vec3 displaced = position + normal * displacement + vec3(windX, 0.0, windZ);

    vNormal = normalize(normalMatrix * normal);
    vLocalPos = position;
    vUv = uv;

    vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPos.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const furShellFragmentShader = /* glsl */ `
  uniform vec3 uBaseColor;       // Deep emerald base
  uniform vec3 uTipColor;       // Lighter tip color
  uniform vec3 uAccentColor;    // Electric amber for bioluminescent patches
  uniform float uShellIndex;
  uniform float uShellCount;
  uniform float uFurDensity;
  uniform float uAccentStrength; // How much bioluminescence
  uniform float uTime;
  uniform vec3 uLightPos;       // Main light position
  uniform vec3 uCameraPos;      // Camera position for rim lighting

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying float vShellLayer;
  varying vec2 vUv;

  // Same noise function as vertex shader
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.xxyy;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    // Fur strand noise — determines if this pixel has a fur strand
    vec3 noiseCoord = vLocalPos * uFurDensity;
    float furNoise = snoise(noiseCoord);

    // Threshold increases with layer height — fewer strands at tips
    float threshold = vShellLayer * 0.6 + 0.1;

    // Discard pixels without fur strands (creates strand illusion)
    if (furNoise > threshold) discard;

    // Fur color — blend from base to tip
    vec3 furColor = mix(uBaseColor, uTipColor, vShellLayer);

    // Subsurface scattering approximation
    vec3 lightDir = normalize(uLightPos - vWorldPos);
    vec3 viewDir = normalize(uCameraPos - vWorldPos);
    float NdotL = max(dot(vNormal, lightDir), 0.0);

    // Translucency — light passing through fur
    float sss = pow(max(dot(viewDir, -lightDir), 0.0), 3.0) * 0.15;
    vec3 sssColor = uTipColor * sss * (1.0 - vShellLayer * 0.5);

    // Bioluminescent accent patches — pulsing glow
    float accentNoise = snoise(vLocalPos * 3.0 + vec3(0.0, uTime * 0.3, 0.0));
    float accentMask = smoothstep(0.3, 0.6, accentNoise) * uAccentStrength;
    float accentPulse = 0.7 + 0.3 * sin(uTime * 2.0 + vLocalPos.y * 5.0);
    vec3 accentGlow = uAccentColor * accentMask * accentPulse * (1.0 - vShellLayer * 0.3);

    // Rim lighting — edge glow
    float rim = 1.0 - max(dot(viewDir, vNormal), 0.0);
    rim = pow(rim, 3.0);
    vec3 rimColor = uAccentColor * rim * 0.3;

    // Combine
    vec3 ambient = furColor * 0.15;
    vec3 diffuse = furColor * NdotL * 0.7;
    vec3 finalColor = ambient + diffuse + sssColor + accentGlow + rimColor;

    // Fade out at tips for soft fur edges
    float alpha = 1.0 - smoothstep(0.6, 1.0, vShellLayer);

    // Self-shadowing — inner shells are darker
    float selfShadow = 1.0 - vShellLayer * 0.3;
    finalColor *= selfShadow;

    gl_FragColor = vec4(finalColor, alpha);
  }
`;
