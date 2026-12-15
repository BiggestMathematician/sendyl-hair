// Shader « soie capillaire » partagé : rendu live (hero) et précompilation des textures
export const silkVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

export const silkFragment = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uSeed;
uniform float uAngle;
uniform float uStrands;
uniform vec3 uShadow;
uniform vec3 uBase;
uniform vec3 uLight;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = vUv - 0.5;
  uv.x *= uRes.x / uRes.y;
  float c = cos(uAngle), s = sin(uAngle);
  uv = mat2(c, -s, s, c) * uv;
  float t = uTime * 0.05;
  float w = fbm(uv * 0.9 + uSeed + t * 0.3);
  float phase = uv.y + 0.16 * sin(uv.x * 2.4 + w * 4.0 + uSeed + t) + 0.3 * w;
  float strand = noise(vec2(phase * uStrands * 7.0, uv.x * 0.6 + uSeed)) * 0.6
    + noise(vec2(phase * uStrands * 23.0, uv.x * 1.1 - uSeed)) * 0.4;
  float body = smoothstep(0.15, 0.85, fbm(vec2(phase * 2.5, uv.x * 0.7) + uSeed));
  float sheen = pow(0.5 + 0.5 * sin(phase * 7.0 - uv.x * 1.2 + uSeed * 2.0 + t), 6.0) * (0.45 + 0.55 * w);
  vec3 col = mix(uShadow, uBase, 0.25 + 0.75 * body);
  col *= 0.86 + 0.28 * strand;
  col = mix(col, uLight, sheen * 0.62 * (0.6 + 0.4 * strand));
  float vig = smoothstep(1.3, 0.3, length(vUv - 0.5) * 1.6);
  col *= mix(0.86, 1.0, vig);
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.018;
  gl_FragColor = vec4(col, 1.0);
}`;

export type SilkTone = { shadow: string; base: string; light: string };

export const silkTones: Record<string, SilkTone> = {
  noir: { shadow: "#0d0a09", base: "#2a211d", light: "#8f7359" },
  espresso: { shadow: "#140c08", base: "#3a2518", light: "#b58e64" },
  chocolat: { shadow: "#1c0f09", base: "#4a2e20", light: "#c39672" },
  chatain: { shadow: "#24140b", base: "#5e3b26", light: "#caa27b" },
  mocha: { shadow: "#3d2a20", base: "#8a5f45", light: "#e2c5a5" },
  cuivre: { shadow: "#3a140a", base: "#9a4a26", light: "#ecb37f" },
  miel: { shadow: "#5a3818", base: "#b07a43", light: "#f3d8a4" },
  sable: { shadow: "#b59c80", base: "#e6d8c6", light: "#fffaf2" },
  ivoire: { shadow: "#cbb79f", base: "#f1e8dc", light: "#ffffff" },
  hero: { shadow: "#120b07", base: "#3b2a22", light: "#c9a86a" },
};

export const silkVariants = [
  { suffix: "a", seed: 1.3, angle: 0.35, strands: 14 },
  { suffix: "b", seed: 7.9, angle: -0.5, strands: 18 },
  { suffix: "c", seed: 3.4, angle: 1.1, strands: 12 },
  { suffix: "d", seed: 12.2, angle: -1.25, strands: 20 },
];
