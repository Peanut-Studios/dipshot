// What stands in the rooms, as solid shapes. The clay models in things.js and people.js have the same sizes.
const box = (x, y, z, w, h, d) => ({ s: 'box', x, y, z, w, h, d }); const cyl = (x, z, r, y0, y1) => ({ s: 'cyl', x, z, r, y0, y1 }); const ball = (x, y, z, r) => ({ s: 'ball', x, y, z, r });
export const SEAT = 0.3; // how much lower a sitting person is

export const SHAPES = {
  // people: body, head, hat. Hats are a thing of their own, so they can be knocked off.
  man: (p) => { const y = (p.y || 0) - (p.sit ? SEAT : 0); const s = p.size || 1; return [cyl(p.x, p.z, 0.27 * s, Math.max(0, y), y + 1.32 * s), cyl(p.x, p.z, 0.33 * s, y + 0.72 * s, y + 1.2 * s), ...(p.sit ? [ball(p.x + Math.sin(p.face || 0) * 0.3, 0.46, p.z + Math.cos(p.face || 0) * 0.3, 0.17)] : []), ball(p.x, y + 1.5 * s, p.z, 0.21 * s), ...(p.tray ? [cyl(p.x + 0.42, p.z + 0.16, 0.26, y + 1.34, y + 1.54)] : []), ...(p.horn ? [ball(p.x + 0.46, y + 1.86, p.z + 0.18, 0.26)] : []), ...(p.hat ? [{ ...cyl(p.x, p.z, 0.24 * s, y + 1.62 * s, y + (p.hat === 'top' ? 2.06 : 1.88) * s), part: 'hat' }] : [])]; },
  table: (p) => [cyl(p.x, p.z, p.r || 0.62, 0.68, 0.78), cyl(p.x, p.z, 0.1, 0, 0.7)],
  counter: (p) => [box(p.x, 0.53, p.z, p.w, 1.06, p.d || 0.6)],
  barrel: (p) => [cyl(p.x, p.z, 0.34, p.y || 0, (p.y || 0) + 0.9)],
  crate: (p) => [box(p.x, (p.y || 0) + (p.h || 0.7) / 2, p.z, p.w || 0.7, p.h || 0.7, p.d || 0.7)],
  post: (p) => [cyl(p.x, p.z, p.r || 0.13, 0, 9)],
  shelf: (p) => [box(p.x, p.y, p.z, p.w, 0.08, 0.3), ...(p.bare ? [] : [box(p.x, p.y + 0.22, p.z, p.w - 0.1, 0.36, 0.16)])],
  bottle: (p) => [cyl(p.x, p.z, 0.075, p.y, p.y + 0.34)],
  mug: (p) => [cyl(p.x, p.z, 0.11, p.y, p.y + 0.24)],
  chips: (p) => [cyl(p.x, p.z, 0.2, p.y, p.y + 0.16)],
  candle: (p) => [cyl(p.x, p.z, 0.06, p.y, p.y + 0.36)],
  moose: (p) => [ball(p.x, p.y + 0.06, p.z + 0.3, 0.28), ball(p.x, p.y - 0.1, p.z + 0.5, 0.19), ball(p.x, p.y - 0.34, p.z + 0.66, 0.23), box(p.x, p.y - 0.05, p.z, 0.84, 1.16, 0.16), box(p.x - 0.52, p.y + 0.55, p.z + 0.3, 0.6, 0.5, 0.14), box(p.x + 0.52, p.y + 0.55, p.z + 0.3, 0.6, 0.5, 0.14)],
  frame: (p) => [p.side ? box(p.x, p.y, p.z, 0.1, p.h, p.w) : box(p.x, p.y, p.z, p.w, p.h, 0.1)],
  piano: (p) => [box(p.x, 0.68, p.z, 1.6, 1.36, 0.62), { ...box(p.x, 0.78, p.z + 0.42, 1.4, 0.12, 0.26), part: 'keys' }],
  drum: (p) => [{ ...box(p.x, p.y, p.z, p.side ? 0.16 : p.r * 1.8, p.r * 1.8, p.side ? p.r * 1.8 : 0.16), bouncy: 0.62 }],
  sheet: (p) => [{ ...box(p.x, p.y, p.z, p.side ? 0.1 : p.w, p.h, p.side ? p.w : 0.1), bouncy: 0.62 }],
  bell: (p) => [ball(p.x, p.y, p.z, 0.2), cyl(p.x, p.z, 0.02, p.y, 9)],
  chandelier: (p) => [cyl(p.x, p.z, 0.62, p.y - 0.14, p.y + 0.26), cyl(p.x, p.z, 0.04, p.y, 9)],
  door: (p) => [box(p.x, p.h / 2, p.z, p.w, p.h, 0.12)],
  wall: (p) => [box(p.x, (p.y || 0) + p.h / 2, p.z, p.w, p.h, p.d || 0.16)],
  luggage: (p) => [box(p.x, 0.62, p.z, 0.8, 1.24, 0.6)],
  cup: (p) => [cyl(p.x, p.z, 0.17, p.y, p.y + 0.5)],
  cat: (p) => [box(p.x, (p.y || 0) + 0.2, p.z, 0.5, 0.34, 0.24)],
  lamp: (p) => [cyl(p.x, p.z, 0.33, p.y - 0.08, p.y + 0.15), cyl(p.x, p.z, 0.03, p.y, 9)],
  lantern: (p) => [cyl(p.x, p.z, 0.14, p.y - 0.79, p.y - 0.4), cyl(p.x, p.z, 0.02, p.y - 0.4, 9)],
  fan: (p) => [cyl(p.x, p.z, 1.35, p.y - 0.06, p.y + 0.06), cyl(p.x, p.z, 0.17, p.y - 0.08, 9)],
  window: (p) => [box(p.x + (p.side < 0 ? 0.1 : -0.1), p.y, p.z, 0.24, p.h + 0.26, p.w + 0.34)],
  stool: (p) => [cyl(p.x, p.z, 0.19, 0.66, 0.76), cyl(p.x, p.z, 0.13, 0, 0.66)],
  bunting: (p) => [box(p.x, p.y, p.z + 0.08, p.w, 1.2, 0.16)],
  dog: (p) => [box(p.x, 0.22, p.z, p.m?.z ? 0.36 : 1.0, 0.42, p.m?.z ? 1.0 : 0.36), ball(p.x, 0.5, p.z, 0.05)],
  rug: () => [], flags: () => [],
};
export function colliders(room, shot) {
  const out = []; const list = [...room.things, ...(shot?.extra || [])]; const off = new Set(shot?.without || []);
  for (const p of list) { if (off.has(p.id)) continue; for (const c of SHAPES[p.k](p)) { c.id = p.id || p.k; if (p.m) c.m = p.m; if (p.k === 'man') c.who = p.id; if (p.dare && (!p.part || p.part === c.part)) c.dare = p.dare; out.push(c); } }
  for (let z = -1.2; z > -room.d; z -= 2.3) out.push({ ...box(0, room.h - 0.06, z, room.w, 0.2, 0.22), id: 'beam' });
  if (shot?.dog) for (const c of SHAPES.dog({ x: shot.x, z: shot.z, m: shot.m })) out.push({ ...c, id: 'dog', m: shot.m });
  // what the spittoon stands on
  if (shot?.on) for (const c of SHAPES[shot.on]({ x: shot.x, z: shot.z, y: 0, w: 0.72, h: shot.y, d: 0.72 })) { c.id = shot.on; if (shot.m) c.m = shot.m; out.push(c); }
  for (const c of out) { const r = c.s === 'box' ? c.d / 2 : c.r; c.z0 = c.z - r - 0.06; c.z1 = c.z + r + 0.06; } // to skip what is nowhere near
  return out;
}
