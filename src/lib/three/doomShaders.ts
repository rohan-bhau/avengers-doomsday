export const STARFIELD_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  uniform float uTime;
  uniform float uVelocity;
  uniform float uPixelRatio;
  varying float vSeed;
  varying float vAlpha;

  void main() {
    vSeed = aSeed;
    vec3 pos = position;
    float drift = mod(pos.y + uTime * (0.08 + aSeed * 0.14) + uVelocity * 0.004, 18.0) - 9.0;
    pos.y = drift;
    pos.x += sin(uTime * 0.28 + aSeed * 12.0) * 0.18;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    float depthScale = clamp(16.0 / max(2.0, -mvPosition.z), 0.4, 3.0);
    gl_PointSize = aSize * depthScale * uPixelRatio;

    float twinkle = 0.62 + 0.38 * sin(uTime * (1.2 + aSeed * 2.5) + aSeed * 31.4);
    vAlpha = twinkle * smoothstep(-14.0, -3.5, mvPosition.z);
  }
`;

export const STARFIELD_FRAGMENT_SHADER = /* glsl */ `
  varying float vSeed;
  varying float vAlpha;

  void main() {
    vec2 centered = gl_PointCoord - 0.5;
    float r = length(centered);
    if (r > 0.5) discard;
    float soft = pow(1.0 - r * 2.0, 2.2);

    vec3 silver = vec3(0.84, 0.90, 0.96);
    vec3 emerald = vec3(0.12, 0.88, 0.56);
    vec3 color = mix(silver, emerald, smoothstep(0.62, 0.95, vSeed));
    gl_FragColor = vec4(color, soft * vAlpha * 0.82);
  }
`;

export const PORTAL_BEAM_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const PORTAL_BEAM_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpen;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    if (uOpen <= 0.005) discard;
    vec2 uv = vUv;
    float cx = uv.x - 0.5;

    float halfWidth = mix(0.46, 0.045, pow(uv.y, 1.15)) * (0.35 + 0.65 * uOpen);
    float cone = 1.0 - smoothstep(halfWidth * 0.42, halfWidth, abs(cx));

    float mullion1 = smoothstep(0.012, 0.028, abs(abs(cx) - 0.055 * (1.15 - uv.y * 0.55)));
    float mullion2 = smoothstep(0.010, 0.025, abs(abs(cx) - 0.14 * (1.15 - uv.y * 0.55)));
    float pillars = mix(0.32, 1.0, mullion1 * mullion2);

    float mist = noise(vec2(uv.x * 5.0, uv.y * 3.5 - uTime * 0.25)) * 0.55 +
                 noise(vec2(uv.x * 11.0 + uTime * 0.1, uv.y * 6.0 - uTime * 0.45)) * 0.45;
    float verticalFalloff = smoothstep(0.0, 0.28, uv.y) * smoothstep(1.0, 0.12, uv.y);
    float coreHotspot = exp(-pow(cx / max(0.02, halfWidth * 0.35), 2.0)) * smoothstep(0.25, 0.92, uv.y);

    float intensity = (cone * pillars * (0.55 + 0.45 * mist) * verticalFalloff + coreHotspot * 0.72) * uOpen;

    vec3 deepEmerald = vec3(0.04, 0.45, 0.26);
    vec3 brightEmerald = vec3(0.26, 0.96, 0.62);
    vec3 whiteCore = vec3(0.84, 1.0, 0.92);

    vec3 col = mix(deepEmerald, brightEmerald, clamp(intensity * 1.1, 0.0, 1.0));
    col = mix(col, whiteCore, clamp(coreHotspot * uOpen * 0.85, 0.0, 1.0));

    gl_FragColor = vec4(col, clamp(intensity * 0.92, 0.0, 0.95));
  }
`;
