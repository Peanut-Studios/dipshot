// The spit: one deterministic flight per shot. No luck: the same aim, hold and moment always land in the same place.
// Metres and seconds. x goes right, y up, and the room lies towards minus z. Your mouth is at MOUTH.
import { colliders } from './props.js';

export const MOUTH = { x: 0, y: 1.5, z: 0 };
export const G = 9.8; export const DT = 1 / 240; export const GLOB = 0.05;
export const FILL = 1.9; export const SPILL = 2.4; export const TAP = 0.12; // seconds: full cheeks, dribble down the chin, and what is only a stray click
export const V0 = 3.6; export const V1 = 12.6; export const WIND = 0.22; // metres per second squared for every number on the wind sign
export const speed = (hold) => V0 + (V1 - V0) * Math.min(1, Math.max(0, hold) / FILL);
export const PITCH = [-0.12, 0.96]; export const YAW = 0.71;
const TAU = Math.PI * 2;

// Where something that moves is at time t, as an offset from its own place. dir is which way it walks.
export function offset(m, t) {
  if (!m) return { x: 0, y: 0, z: 0, dir: 0 }; const q = t / m.T + (m.p || 0);
  if (m.k === 'swing') { const a = m.a * Math.sin(TAU * q); return { x: m.L * Math.sin(a), y: m.L * (1 - Math.cos(a)), z: 0, dir: 0, a }; }
  if (m.k === 'walk') { const f = q - Math.floor(q); const u = f < 0.5 ? f * 4 - 1 : 3 - f * 4; const v = m.A * u; return { x: m.z ? 0 : v, y: 0, z: m.z ? v : 0, dir: f < 0.5 ? 1 : -1 }; }
  if (m.k === 'tend') { const f = q - Math.floor(q); const e = (u) => 2 * u * u * (3 - 2 * u) - 1; const v = m.A * (f < 0.32 ? e(f / 0.32) : f < 0.5 ? 1 : f < 0.82 ? -e((f - 0.5) / 0.32) : -1); return { x: v, y: 0, z: 0, dir: f < 0.32 ? 1 : f >= 0.5 && f < 0.82 ? -1 : 0 }; } // behind the bar: walks over, stands and wipes, walks back
  const v = m.A * Math.sin(TAU * q); return { x: m.z ? 0 : v, y: 0, z: m.z ? v : 0, dir: Math.cos(TAU * q) >= 0 ? 1 : -1 };
}
// The sideways push at time t, in numbers of the wind sign: a steady draught, a gust that comes and goes, or a swaying railway car.
export function windAt(shot, t) { return (shot.wind || 0) + (shot.gust ? shot.gust.A * Math.max(0, Math.sin((TAU * t) / shot.gust.T)) : 0) + (shot.sway ? shot.sway.A * Math.sin((TAU * t) / shot.sway.T) : 0); }
export const steady = (shot) => !shot.gust && !shot.sway;
export function targetAt(shot, t) { const o = offset(shot.m, t); return { x: shot.x + o.x, y: (shot.y || 0) + o.y, z: shot.z + o.z, R: shot.R, h: height(shot.R), dir: o.dir, a: o.a || 0 }; }
export const height = (R) => R * 1.05;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function touch(c, x, y, z, r) { // does a ball touch this collider, and which way does it face there
  if (c.s === 'box') { const dx = x - c.x; const dy = y - c.y; const dz = z - c.z; const ax = c.w / 2 + r - Math.abs(dx); const ay = c.h / 2 + r - Math.abs(dy); const az = c.d / 2 + r - Math.abs(dz); if (ax < 0 || ay < 0 || az < 0) return null; if (az <= ax && az <= ay) return [0, 0, Math.sign(dz) || 1]; if (ax <= ay) return [Math.sign(dx) || 1, 0, 0]; return [0, Math.sign(dy) || 1, 0]; }
  if (c.s === 'cyl') { if (y < c.y0 - r || y > c.y1 + r) return null; const dx = x - c.x; const dz = z - c.z; const l = Math.hypot(dx, dz); if (l > c.r + r) return null; if (Math.min(y - c.y0, c.y1 - y) < c.r + r - l && y > (c.y0 + c.y1) / 2) return [0, 1, 0]; return [dx / (l || 1), 0, dz / (l || 1)]; }
  const dx = x - c.x; const dy = y - c.y; const dz = z - c.z; const l = Math.hypot(dx, dy, dz); return l > c.r + r ? null : [dx / (l || 1), dy / (l || 1), dz / (l || 1)];
}
export function gap(c, x, y, z) { if (c.s === 'ball') return Math.hypot(x - c.x, y - c.y, z - c.z) - c.r; if (c.s === 'cyl') return Math.max(Math.hypot(x - c.x, z - c.z) - c.r, c.y0 - y, y - c.y1); return Math.max(Math.abs(x - c.x) - c.w / 2, Math.abs(y - c.y) - c.h / 2, Math.abs(z - c.z) - c.d / 2); }

// Everything solid for one shot: the room's own things and what this shot adds.
export function solids(room, shot) { return colliders(room, shot); }

// aim: { yaw, pitch, hold, at } where at is the moment of letting go, counted from the start of the shot.
export function fly(room, shot, aim, solid = solids(room, shot), keep = true) {
  const v = speed(aim.hold); const yaw = clamp(aim.yaw, -YAW, YAW); const pitch = clamp(aim.pitch, PITCH[0], PITCH[1]);
  let vx = Math.sin(yaw) * Math.cos(pitch) * v; let vy = Math.sin(pitch) * v; let vz = -Math.cos(yaw) * Math.cos(pitch) * v;
  let { x, y, z } = MOUTH; let t = 0; let bounces = 0; let top = y; let shave = 9; let last = null; const path = keep ? [[x, y, z]] : null;
  const still = solid.filter((c) => !c.m); const moving = solid.filter((c) => c.m); const fixed = shot.m ? null : targetAt(shot, 0); const calm = steady(shot) ? shot.wind || 0 : null; let end = null; const w = room.w / 2;
  for (let n = 1; n < 1200 && !end; n++) {
    const py = y; const now = aim.at + t; vx += (calm ?? windAt(shot, now)) * WIND * DT; vy -= G * DT; x += vx * DT; y += vy * DT; z += vz * DT; t += DT; if (y > top) top = y;
    const T = fixed || targetAt(shot, now + DT); const rim = T.y + T.h; const dx = x - T.x; const dz = z - T.z; const d = Math.hypot(dx, dz);
    if (py > rim && y <= rim && d <= T.R + 0.06) { end = d <= T.R ? { kind: 'in', d, ringer: d <= T.R * 0.45, rim: d > T.R * 0.8 } : { kind: 'lip', d }; }
    else if (y < rim && y > T.y && d < T.R * 0.86 + GLOB) end = { kind: 'side', d, n: [dx / (d || 1), 0, dz / (d || 1)] };
    if (!end) {
      let hit = null; let c = null; for (const s of still) { if (z < s.z0 || z > s.z1) continue; const q = touch(s, x, y, z, GLOB); if (q) { hit = q; c = s; break; } if (keep && s.who && y > 0.9) shave = Math.min(shave, gap(s, x, y, z)); }
      if (!hit) for (const s of moving) { if (!s.m.z && (z < s.z0 || z > s.z1)) continue; const o = offset(s.m, now + DT); const q = touch(s, x - o.x, y - o.y, z - o.z, GLOB); if (q) { hit = q; c = s; break; } if (keep && s.who && y > 0.9) shave = Math.min(shave, gap(s, x - o.x, y - o.y, z - o.z)); }
      if (!hit) { if (y <= GLOB) { hit = [0, 1, 0]; c = { id: 'floor' }; } else if (Math.abs(x) > w - GLOB) { hit = [-Math.sign(x), 0, 0]; c = { id: x < 0 ? 'left' : 'right' }; } else if (z < -room.d + GLOB) { hit = [0, 0, 1]; c = { id: 'back' }; } else if (y > room.h - GLOB) { hit = [0, -1, 0]; c = { id: 'ceiling' }; } }
      if (hit && c.bouncy) { const dot = vx * hit[0] + vy * hit[1] + vz * hit[2]; if (dot < 0 && last !== c) { bounces++; const e = 1 + c.bouncy; vx -= e * dot * hit[0]; vy -= e * dot * hit[1]; vz -= e * dot * hit[2]; last = c; if (keep) path.marks = (path.marks || []).concat({ i: path.length, id: c.id }); } } else if (hit) end = { kind: 'splat', id: c.id, dare: c.dare, who: c.who, n: hit };
    }
    if (keep && (n % 2 === 0 || end)) path.push([x, y, z]);
  }
  end ||= { kind: 'splat', id: 'floor', n: [0, 1, 0] }; const T = targetAt(shot, aim.at + t); const l = Math.hypot(T.x, T.z) || 1; const ux = T.x / l; const uz = T.z / l;
  return { ...end, x, y, z, t, v: [vx, vy, vz], path, bounces, top, shave, far: x * ux + z * uz - l, side: -x * uz + z * ux };
}

// Finds the hold and the direction that put the spit on a point, for one pitch and moment. The tests and the bot use it.
export function solveFor(room, shot, pitch, at, point = null, solid = solids(room, shot)) {
  let yaw = 0; let v = 8; let t = 1; let tx = 0; let tz = 0; let ty = 0;
  for (let i = 0; i < 14; i++) {
    if (point) { tx = point.x; ty = point.y; tz = point.z; } else { const T = targetAt(shot, at + t); tx = T.x; ty = T.y + T.h; tz = T.z; }
    let drift = 0; let dv = 0; const N = 40; const h = t / N; for (let k = 0; k < N; k++) { dv += windAt(shot, at + k * h) * WIND * h; drift += dv * h; }
    const gx = tx - drift; const l = Math.hypot(gx, tz); yaw = Math.atan2(gx, -tz); const drop = MOUTH.y - ty + l * Math.tan(pitch); if (drop <= 0.01) return null; t = Math.sqrt((2 * drop) / G); v = l / (Math.cos(pitch) * t);
  }
  const hold = ((v - V0) / (V1 - V0)) * FILL; if (!(hold > TAP && hold <= FILL) || Math.abs(yaw) > YAW) return null; return { yaw, pitch, hold, at, r: fly(room, shot, { yaw, pitch, hold, at }, solid, false) };
}
export const PITCHES = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.72, 0.84, 0.95];
export function moments(shot) { const T = Math.max(shot.m?.T || 0, shot.gust?.T || 0, shot.sway?.T || 0, ...(shot.extra || []).map((e) => e.m?.T || 0)); if (!T) return [0.5]; return Array.from({ length: 12 }, (_, i) => 1.5 + (i * T) / 12); }
// How much room for error an aim leaves: milliseconds of holding, degrees sideways and up.
export function slack(room, shot, a, good = (r) => r.kind === 'in', solid = solids(room, shot)) {
  const ok = (o) => good(fly(room, shot, { ...a, ...o }, solid, false)); const reach = (key, step, max) => { let n = 0; let lo = 0; let hi = 0; while (n < max && ok({ [key]: a[key] - step * (n + 1) })) { n++; lo = n; } n = 0; while (n < max && ok({ [key]: a[key] + step * (n + 1) })) { n++; hi = n; } return (lo + hi) * step; };
  return { ms: Math.round(reach('hold', 0.01, 40) * 1000), wide: reach('yaw', 0.006, 40) * 57.3, tall: reach('pitch', 0.01, 40) * 57.3 };
}
// All good ways to make a shot, the roomiest first.
export function answers(room, shot, point = null, good = undefined) {
  const solid = solids(room, shot); const out = []; for (const at of moments(shot)) for (const p of PITCHES) { const a = solveFor(room, shot, p, at, point, solid); if (a && (good ? good(a.r) : a.r.kind === 'in')) { const s = slack(room, shot, a, good, solid); out.push({ ...a, ...s, ease: Math.min(s.ms / 90, s.wide / 4, s.tall / 4) }); } }
  return out.sort((a, b) => b.ease - a.ease);
}
