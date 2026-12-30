// Modelling clay: soft lumpy shapes with thumb prints, glued into one mesh per thing. Everything in the game is made of these.
import * as THREE from 'three';
const h3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x, y, z) { const X = Math.floor(x); const Y = Math.floor(y); const Z = Math.floor(z); const f = (t) => t * t * (3 - 2 * t); const u = f(x - X); const v = f(y - Y); const w = f(z - Z); let o = 0; for (let i = 0; i < 8; i++) { const a = i & 1; const b = (i >> 1) & 1; const c = i >> 2; o += h3(X + a, Y + b, Z + c) * (a ? u : 1 - u) * (b ? v : 1 - v) * (c ? w : 1 - w); } return o * 2 - 1; }

// Thumb prints and dents, as a height picture that tiles.
function prints() {
  const N = 256; const c = document.createElement('canvas'); c.width = N; c.height = N; const g = c.getContext('2d', { willReadFrequently: true }); const d = g.createImageData(N, N); const H = new Float32Array(N * N); let seed = 7; const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const wrap = (v, n) => ((v % n) + n) % n; const tile = (x, y, f, s) => { const X = Math.floor(x * f); const Y = Math.floor(y * f); const q = (t) => t * t * (3 - 2 * t); const u = q(x * f - X); const v = q(y * f - Y); const p = (a, b) => h3(wrap(X + a, f), wrap(Y + b, f), s); return (p(0, 0) * (1 - u) + p(1, 0) * u) * (1 - v) + (p(0, 1) * (1 - u) + p(1, 1) * u) * v; };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) H[y * N + x] = tile(x / N, y / N, 5, 1) * 0.5 + tile(x / N, y / N, 13, 2) * 0.28 + tile(x / N, y / N, 40, 3) * 0.12;
  for (let k = 0; k < 9; k++) { const cx = r() * N; const cy = r() * N; const R = 24 + r() * 16; const a = r() * 6.28; for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const u = (i * Math.cos(a) + j * Math.sin(a)) / R; const v = ((-i * Math.sin(a) + j * Math.cos(a)) / R) * 0.78; const l = Math.hypot(u, v); if (l > 0.76) continue; const e = Math.min(1, (0.76 - l) * 6); const w = Math.sin((l + 0.09 * Math.sin(u * 5 + k)) * 46); const p = wrap(Math.round(cy + j), N) * N + wrap(Math.round(cx + i), N); H[p] += e * (w * 0.11 - 0.12); } }
  for (let i = 0; i < N * N; i++) { const v = Math.max(0, Math.min(255, H[i] * 255)); d.data.set([v, v, v, 255], i * 4); } g.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
let tex = null; export const boil = { value: new THREE.Vector3() }; // moved a little on every picture of the stop motion, so the clay looks handled
export function clayMaterial({ rough = 0.72, shine = 0, bump = 0.02, scale = 1.7, alive = 0, side = THREE.FrontSide, metal = 0, fine = 0 } = {}) {
  tex ||= prints(); const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: metal, side }); m.envMapIntensity = shine;
  m.onBeforeCompile = (s) => {
    s.uniforms.uPrint = { value: tex }; s.uniforms.uBoil = alive ? boil : { value: new THREE.Vector3() };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vC; varying vec3 vCn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvC = position; vCn = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vC; varying vec3 vCn; uniform sampler2D uPrint; uniform vec3 uBoil;
float clayH(vec3 p, vec3 n){ vec3 w = pow(abs(n), vec3(4.0)); w /= (w.x + w.y + w.z); p = p * ${scale.toFixed(2)} + uBoil; return texture2D(uPrint, p.zy).r * w.x + texture2D(uPrint, p.xz).r * w.y + texture2D(uPrint, p.xy).r * w.z; }`)
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat cH = clayH(vC, normalize(vCn)); diffuseColor.rgb *= ' + (fine ? '0.92 + 0.17' : '0.86 + 0.3') + ' * cH;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition); float k = ${bump.toFixed(3)} * smoothstep(16.0, 3.0, vViewPosition.z); vec3 r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1); vec3 gr = sign(det) * (${fine ? '(clayH(vC + dFdx(vC), normalize(vCn)) - cH) * r1 + (clayH(vC + dFdy(vC), normalize(vCn)) - cH) * r2' : 'dFdx(cH) * r1 + dFdy(cH) * r2'}); normal = normalize(abs(det) * normal - k * gr); }`);
  }; m.customProgramCacheKey = () => `clay${bump}${scale}${fine}`; return m;
}

// ---------------------------------------------------------------- shapes
const V = new THREE.Vector3(); const M = new THREE.Matrix4(); const Q = new THREE.Quaternion(); const E = new THREE.Euler(); const C = new THREE.Color();
const round = (pts) => pts.map(([x, y]) => new THREE.Vector2(Math.max(0, x), y));
export const shape = {
  // A head in one piece, with a jaw that swells out of it: no seam.
  skull: (r, jaw, d = 40) => { const g = new THREE.SphereGeometry(r, d, d); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i); const u = V.clone().divideScalar(r); const k = Math.exp(-((u.x * 0.75) ** 2 + (u.y + 0.62) ** 2 * 1.5 + (u.z - 0.68) ** 2) / 0.42); const w = Math.exp(-((u.y + 0.6) ** 2) / 0.12) * Math.max(0, u.z + 0.3); V.addScaledVector(u, k * jaw); V.x *= 1 + w * 0.09; p.setXYZ(i, V.x, V.y, V.z); } g.computeVertexNormals(); return g; },
  ball: (r = 1, d = 18) => new THREE.SphereGeometry(r, d, Math.ceil(d * 0.7)),
  pill: (r, l, d = 12) => new THREE.CapsuleGeometry(r, l, 5, d),
  slab: (w, h, d, r = 0.03, n = 2) => { const g = new THREE.BoxGeometry(w, h, d, n + 2, n + 2, n + 2); const p = g.attributes.position; r = Math.min(r, w / 2, h / 2, d / 2); const seg = (v, half) => { const t = v / half; const k = Math.round(((t + 1) / 2) * (n + 2)); if (k === 0) return -half; if (k === n + 2) return half; return -half + r + ((k - 1) / n) * 2 * (half - r); }; for (let i = 0; i < p.count; i++) { V.set(seg(p.getX(i), w / 2), seg(p.getY(i), h / 2), seg(p.getZ(i), d / 2)); const c = [Math.max(-w / 2 + r, Math.min(w / 2 - r, V.x)), Math.max(-h / 2 + r, Math.min(h / 2 - r, V.y)), Math.max(-d / 2 + r, Math.min(d / 2 - r, V.z))]; V.set(V.x - c[0], V.y - c[1], V.z - c[2]); if (V.length() > 0) V.setLength(r); p.setXYZ(i, c[0] + V.x, c[1] + V.y, c[2] + V.z); } return g; },
  disk: (r, h, e = 0.02, d = 20) => { e = Math.min(e, h / 2, r / 2); return new THREE.LatheGeometry(round([[0, -h / 2], [r * 0.5, -h / 2], [r - e, -h / 2], [r - e * 0.3, -h / 2 + e * 0.3], [r, -h / 2 + e], [r, 0], [r, h / 2 - e], [r - e * 0.3, h / 2 - e * 0.3], [r - e, h / 2], [r * 0.5, h / 2], [0, h / 2]]), d); },
  lathe: (pts, d = 20) => new THREE.LatheGeometry(round(pts), d),
  rope: (pts, r, d = 7) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), Math.max(6, pts.length * 5), r, d),
  cut: (pts, depth, soft = 0.03, bend = 0) => { // a flat piece cut out along a soft outline; bend curls it forward the farther out it goes
    const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'catmullrom', 0.35).getPoints(pts.length * 5); c.pop(); const e = Math.min(soft, depth / 2); const g = new THREE.ExtrudeGeometry(new THREE.Shape(c.map((p) => new THREE.Vector2(p.x, p.y))), { depth: Math.max(0.001, depth - 2 * e), bevelEnabled: true, bevelThickness: e, bevelSize: e, bevelOffset: -e, bevelSegments: 3 }); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - depth / 2 + e + bend * p.getX(i) ** 2); g.setIndex([...Array(p.count).keys()]); return g; },
  ring: (r, t, d = 20) => new THREE.TorusGeometry(r, t, 8, d),
};
// Collects parts and glues them into one geometry. at: [x, y, z], opts: r rotation, s scale, l lumpiness.
export class Lump {
  constructor(lump = 0.012, freq = 5) { this.parts = []; this.lump = lump; this.freq = freq; this.n = 0; }
  add(geo, color, at = [0, 0, 0], { r = [0, 0, 0], s = 1, l = this.lump, even = 0 } = {}) { this.parts.push({ geo, color, at, r, even, s: Array.isArray(s) ? s : [s, s, s], l, k: this.n++ }); return this; }
  geometry() {
    const P = []; const N = []; const K = []; const I = []; let base = 0;
    for (const { geo, color, at, r, s, l, k, even } of this.parts) {
      M.compose(V.set(...at), Q.setFromEuler(E.set(...r)), new THREE.Vector3(...s)); geo.applyMatrix4(M); if (s[0] * s[1] * s[2] < 0) { const q = geo.index; for (let i = 0; i < q.count; i += 3) { const a = q.getX(i); q.setX(i, q.getX(i + 1)); q.setX(i + 1, a); } } const p = geo.attributes.position; let normal = geo.attributes.normal; if (l) { const n = weld(geo); for (let i = 0; i < p.count; i++) { const x = p.getX(i); const y = p.getY(i); const z = p.getZ(i); const q = noise(x * this.freq + k * 3.7, y * this.freq + k, z * this.freq) * l + noise(x * this.freq * 2.7, y * this.freq * 2.7 + k, z * this.freq * 2.7) * l * 0.4; p.setXYZ(i, x + n[i * 3] * q, y + n[i * 3 + 1] * q, z + n[i * 3 + 2] * q); } } normal = weld(geo);
      C.set(color); const tint = 1 + (h3(k, at[0], at[1] + at[2]) - 0.5) * (even ? 0 : 0.08); for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(normal[i * 3], normal[i * 3 + 1], normal[i * 3 + 2]); K.push(C.r * tint, C.g * tint, C.b * tint); }
      const ix = geo.index; for (let i = 0; i < ix.count; i += 3) { const a = base + ix.getX(i); const b = base + ix.getX(i + 1); const c = base + ix.getX(i + 2); I.push(a, b, c); } base += p.count; geo.dispose();
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); g.computeBoundingSphere(); return g;
  }
  mesh(mat, cast = true, receive = true) { const m = new THREE.Mesh(this.geometry(), mat); m.castShadow = cast; m.receiveShadow = receive; return m; }
}
// Smooth normals over every seam, so soft shapes stay soft.
function weld(geo) { const p = geo.attributes.position; const ix = geo.index; const id = new Int32Array(p.count); const seen = new Map(); let n = 0; for (let i = 0; i < p.count; i++) { const key = `${Math.round(p.getX(i) * 2e4)},${Math.round(p.getY(i) * 2e4)},${Math.round(p.getZ(i) * 2e4)}`; let q = seen.get(key); if (q === undefined) { q = n++; seen.set(key, q); } id[i] = q; } const s = new Float32Array(n * 3); const a = new THREE.Vector3(); const b = new THREE.Vector3(); const c = new THREE.Vector3(); for (let i = 0; i < ix.count; i += 3) { const x = ix.getX(i); const y = ix.getX(i + 1); const z = ix.getX(i + 2); a.fromBufferAttribute(p, x); b.fromBufferAttribute(p, y).sub(a); c.fromBufferAttribute(p, z).sub(a); b.cross(c); for (const v of [x, y, z]) { s[id[v] * 3] += b.x; s[id[v] * 3 + 1] += b.y; s[id[v] * 3 + 2] += b.z; } } const out = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const k = id[i] * 3; const l = Math.hypot(s[k], s[k + 1], s[k + 2]) || 1; out[i * 3] = s[k] / l; out[i * 3 + 1] = s[k + 1] / l; out[i * 3 + 2] = s[k + 2] / l; } return out; }
