// Realistic Eye Shader — multi-layer eye with cornea, iris detail, and refraction

export const eyeVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying vec2 vUv;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vLocalPos = position;
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const eyeFragmentShader = /* glsl */ `
  uniform vec3 uIrisColor;       // Main iris color (amber for civet)
  uniform vec3 uIrisColor2;      // Secondary iris color (darker ring)
  uniform vec3 uScleraColor;     // White of the eye
  uniform vec3 uPupilColor;      // Black pupil
  uniform vec3 uAccentColor;     // Bioluminescent glow color
  uniform float uGlowIntensity;  // Emissive glow strength
  uniform float uTime;
  uniform vec3 uLightPos;
  uniform vec3 uCameraPos;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying vec2 vUv;

  // Simple hash for iris detail
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec3 viewDir = normalize(uCameraPos - vWorldPos);
    vec3 lightDir = normalize(uLightPos - vWorldPos);

    // Spherical UV mapping for iris
    vec3 localNorm = normalize(vLocalPos);
    float theta = atan(localNorm.z, localNorm.x);
    float phi = acos(localNorm.y);
    vec2 sphereUV = vec2(theta / 6.2832 + 0.5, phi / 3.1416);

    // Distance from center — iris/pupil mask
    float distFromCenter = length(vLocalPos.xz) / 0.035;
    distFromCenter = clamp(distFromCenter, 0.0, 1.0);

    // Iris region
    float irisMask = smoothstep(0.85, 0.9, distFromCenter) * (1.0 - smoothstep(0.98, 1.0, distFromCenter));

    // Pupil
    float pupilMask = smoothstep(0.3, 0.35, distFromCenter);

    // Iris radial pattern — concentric rings with noise
    float irisRadial = fract(distFromCenter * 12.0);
    float irisNoise = hash(sphereUV * 80.0) * 0.15;

    // Iris color with radial gradient and pattern
    vec3 irisColor = mix(uIrisColor2, uIrisColor, smoothstep(0.35, 0.7, distFromCenter));
    irisColor += irisNoise;
    irisColor = mix(irisColor, uIrisColor * 0.6, irisRadial * 0.3);

    // Limbal ring — dark ring around iris edge
    float limbalRing = smoothstep(0.8, 0.88, distFromCenter) * (1.0 - smoothstep(0.88, 0.95, distFromCenter));
    irisColor = mix(irisColor, uIrisColor2 * 0.4, limbalRing * 0.7);

    // Collarette — lighter ring pattern near pupil
    float collarette = smoothstep(0.38, 0.42, distFromCenter) * (1.0 - smoothstep(0.42, 0.5, distFromCenter));
    irisColor = mix(irisColor, uIrisColor * 1.3, collarette * 0.4);

    // Sclera — slight yellowish tint for realism
    vec3 scleraColor = uScleraColor;
    float scleraVeins = hash(sphereUV * 200.0) * 0.03;
    scleraColor += vec3(scleraVeins, scleraVeins * 0.5, scleraVeins * 0.3);

    // Combine regions
    vec3 eyeColor = uPupilColor; // Start with pupil
    eyeColor = mix(eyeColor, irisColor, pupilMask);
    eyeColor = mix(eyeColor, scleraColor, smoothstep(0.92, 0.96, distFromCenter));

    // Lighting
    float NdotL = max(dot(vNormal, lightDir), 0.0);
    float ambient = 0.3;
    float diffuse = NdotL * 0.5;

    // Specular highlight — wet eye surface
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(dot(vNormal, halfVec), 0.0), 128.0);
    float specBroad = pow(max(dot(vNormal, halfVec), 0.0), 16.0) * 0.3;

    // Cornea refraction effect — slight distortion at edges
    float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 3.0);

    // Bioluminescent glow
    vec3 glowColor = uAccentColor * uGlowIntensity * (1.0 - distFromCenter * 0.5);
    float glowPulse = 0.8 + 0.2 * sin(uTime * 3.0);

    vec3 finalColor = eyeColor * (ambient + diffuse) + vec3(spec + specBroad) + glowColor * glowPulse * fresnel;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export const corneaVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const corneaFragmentShader = /* glsl */ `
  uniform vec3 uCameraPos;
  uniform vec3 uLightPos;

  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vec3 viewDir = normalize(uCameraPos - vWorldPos);
    vec3 lightDir = normalize(uLightPos - vWorldPos);

    // Specular highlight only — cornea is transparent
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(dot(vNormal, halfVec), 0.0), 256.0);
    float specBroad = pow(max(dot(vNormal, halfVec), 0.0), 32.0) * 0.15;

    // Fresnel rim
    float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 4.0);

    vec3 finalColor = vec3(spec * 0.9 + specBroad) + vec3(0.8, 0.9, 1.0) * fresnel * 0.1;

    gl_FragColor = vec4(finalColor, spec + specBroad + fresnel * 0.08);
  }
`;
