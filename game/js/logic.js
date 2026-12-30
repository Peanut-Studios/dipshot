// The rules: rounds, pinches, money, dares and what the barber has. No DOM, no Math.random.
import { ROOMS, byRoom, DARES } from './rooms.js';
import { fly, solids, solveFor, slack, targetAt, steady, PITCHES, SPILL, TAP } from './spit.js';

export const PINCHES = 5; export const SHOTS = 10;
export const WEAR = {
  hat: { cowboy: 'Trail hat', derby: 'Derby', bandit: 'Black hat', visor: "Dealer's visor", band: 'Bandmaster', judge: 'Stovepipe', mayor: 'Sunday best', crown: 'Champion', none: 'Bare head' },
  mo: { brush: 'Brush', handle: 'Handlebar', walrus: 'Walrus', doc: 'The Doc', curl: 'Maestro', burns: 'Mutton chops', gold: 'Solid gold', none: 'Clean shave' },
  dip: { black: 'Blackstrap', cherry: 'Cherry', mint: 'Mint', peach: 'Peach', grape: 'Grape', gold: 'Gold dust' },
};
export const DIP = { black: '#4a2413', cherry: '#a51f2d', mint: '#3f9a78', peach: '#e58a4e', grape: '#6b3b8f', gold: '#e2a92c' };
export const JUICE = { ...DIP, black: '#a85a14' }; // what flies: thinner than what is in the tin
export const KEEP = 100; // for the first one on the barkeep, once a round. After that he takes two pinches out of your tin.
const FREE = { hat: ['cowboy', 'none'], mo: ['brush', 'none'], dip: ['black'] };
export const dist = (s) => Math.hypot(s.x, s.z);

export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
// Is there a way in with this much room for error?
export function fits(room, shot, least) { const solid = solids(room, shot); for (const p of PITCHES.slice(1, 8)) { const a = solveFor(room, shot, p, 0.5, null, solid); if (!a || a.r.kind !== 'in') continue; const s = slack(room, shot, a, undefined, solid); if (Math.min(s.ms / 90, s.wide / 4, s.tall / 4) >= least) return true; } return false; }
// Last Call: the same row of spittoons for everybody on one day. It gets harder and never repeats a shot twice running.
export function lastCall(room, day, n) {
  const r = rng(hash(`${room.id} ${day} ${n}`)); let i = -1; for (let k = 0; k <= n; k++) { let p = pickOf(room, day, k); if (p === i) p = (p + 1) % room.shots.length; i = p; } const base = room.shots[i];
  if (base.m || base.bank || !steady(base) || base.extra) return { ...base, from: i };
  const least = Math.max(0.6, 1.1 - n * 0.02); const most = Math.min(10, 2 + n * 0.45);
  for (let k = 0; k < 8; k++) { const s = { ...base, from: i, wind: Math.round((r() * 2 - 1) * most), x: base.on || base.y ? base.x : Math.round((base.x + (r() - 0.5) * 0.9) * 10) / 10, R: Math.max(0.3, base.R - n * 0.002) }; if (fits(room, s, least)) return s; } return { ...base, from: i };
}
function pickOf(room, day, n) { const r = rng(hash(`${day} ${room.id} pick ${n}`)); const top = Math.min(room.shots.length, 4 + n); return Math.floor((r() * 0.75 + Math.min(0.25, n * 0.02)) * top); }

export class Game {
  constructor() { this.rooms = {}; this.dares = []; this.wear = { hat: 'cowboy', mo: 'brush', dip: 'black' }; this.stats = { spits: 0, hits: 0, ringers: 0, streak: 0, far: 0, dribbles: 0, cash: 0 }; this.round = null; }
  spurs(id) { return this.rooms[id]?.spurs || 0; }
  get allSpurs() { return ROOMS.reduce((n, r) => n + this.spurs(r.id), 0); }
  open(id) { const n = byRoom[id].n; return n === 0 || this.spurs(ROOMS[n - 1].id) > 0; }
  get won() { return this.spurs('grand') > 0; }
  owns(kind, id) { return FREE[kind].includes(id) || this.dares.some((d) => DARES[d]?.win === `${kind}:${id}`); }
  put(kind, id) { if (!this.owns(kind, id)) return false; this.wear[kind] = id; return true; }

  start(id, mode = 'round', day = '') { if (!byRoom[id] || !this.open(id) || (mode === 'last' && !this.spurs(id))) return false; this.round = { room: byRoom[id], mode, day, n: 0, t: 0, pinches: mode === 'last' ? 3 : PINCHES, misses: 0, cash: 0, streak: 0, best: 0, ringers: 0, over: '', wait: false, kept: 0, clock: 0 }; this.set(); return true; }
  set() { const r = this.round; r.shot = r.mode === 'last' ? lastCall(r.room, r.day, r.n) : r.room.shots[r.n]; r.solid = solids(r.room, r.shot); r.t = 0; r.tries = 0; r.last = null; }
  tick(dt) { const r = this.round; if (r && !r.over) { if (r.wait) r.clock += dt; else r.t += dt; } } // clock is what the barkeep has on top: he never stops for a new spittoon

  // Lets go. aim: yaw and pitch in radians, hold in seconds. A stray click is no spit, and too long a hold only wets your chin.
  spit(aim) {
    const r = this.round; if (!r || r.over || r.wait || aim.hold < TAP) return null; if (aim.hold > SPILL) { this.stats.dribbles++; return { kind: 'dribble' }; }
    for (const c of r.solid) if (c.m?.k === 'tend') c.m = { ...c.m, p: r.clock / c.m.T }; const f = fly(r.room, r.shot, { ...aim, at: r.t }, r.solid); f.aim = { ...aim, at: r.t }; f.tags = []; f.pay = 0; r.wait = true; r.tries++; this.stats.spits++; const d = dist(r.shot);
    if (f.kind === 'in') {
      f.pay = 5 * Math.round(d); const tag = (name, more) => { f.tags.push([name, more]); f.pay += more; };
      if (f.ringer) { r.ringers++; this.stats.ringers++; tag('Dead ringer', f.pay); } if (f.bounces) tag('Off the tin', 30); if (r.shot.m) tag('On the move', 15); if (f.top > 3) tag('Rainmaker', 15); if (f.shave < 0.14) tag('Close shave', 20); if (d >= 9) tag('Long haul', 20);
      r.streak++; if (r.streak > 1) tag(`${r.streak} in a row`, 5 * Math.min(10, r.streak - 1)); r.best = Math.max(r.best, r.streak); r.cash += f.pay; this.stats.cash += f.pay; this.stats.hits++; this.stats.streak = Math.max(this.stats.streak, r.streak); this.stats.far = Math.max(this.stats.far, Math.round(d * 32.8) / 10);
    } else if (f.dare && !this.dares.includes(f.dare)) { this.dares.push(f.dare); f.free = true; f.pay = 50; r.cash += 50; this.stats.cash += 50; } else if (f.who === 'barkeep' && !r.kept) { r.kept = 1; f.free = true; f.keep = 'paid'; f.pay = KEEP; r.cash += KEEP; this.stats.cash += KEEP; } else if (f.who === 'barkeep') { r.kept++; f.keep = 'mad'; r.misses++; r.pinches = Math.max(0, r.pinches - 2); r.streak = 0; } else { r.misses++; r.pinches--; r.streak = 0; }
    r.last = f; return f;
  }
  // After the spit has landed: the next spittoon, the same one again, or the end.
  next() {
    const r = this.round; if (!r || !r.wait) return ''; r.wait = false; const f = r.last; r.t += f.t;
    if (f.kind === 'in') { r.n++; if (r.mode === 'round' && r.n >= SHOTS) return this.finish('won'); r.clock += r.t; this.set(); return 'next'; }
    if (r.pinches <= 0) return this.finish('lost'); return 'again';
  }
  finish(how) {
    const r = this.round; r.over = how; const s = (this.rooms[r.room.id] ||= { spurs: 0, cash: 0, last: 0 }); r.first = !s.spurs && how === 'won'; r.record = false;
    if (r.mode === 'last') { r.score = r.n; if (r.n > (s.last || 0)) { r.record = r.n > 0; s.last = r.n; } return 'over'; }
    if (how === 'won') { r.spurs = r.misses === 0 ? 3 : r.misses <= 2 ? 2 : 1; r.record = r.cash > s.cash; s.cash = Math.max(s.cash, r.cash); r.better = r.spurs > s.spurs; s.spurs = Math.max(s.spurs, r.spurs); } return 'over';
  }
  target() { const r = this.round; return targetAt(r.shot, r.t); }

  toJSON() { return { v: 1, rooms: this.rooms, dares: this.dares, wear: this.wear, stats: this.stats }; }
  static fromJSON(o) {
    if (!o || typeof o !== 'object' || (!o.rooms && !o.stats)) throw new Error('not a save'); const g = new Game(); const num = (v, max = 1e9) => (Number.isFinite(v) ? Math.min(max, Math.max(0, v)) : 0);
    for (const r of ROOMS) { const s = o.rooms?.[r.id]; if (s && typeof s === 'object') g.rooms[r.id] = { spurs: Math.round(num(s.spurs, 3)), cash: num(s.cash), last: Math.round(num(s.last)) }; }
    if (Array.isArray(o.dares)) g.dares = [...new Set(o.dares.filter((d) => Object.hasOwn(DARES, d)))]; for (const k of Object.keys(g.stats)) g.stats[k] = num(o.stats?.[k]); for (const k of Object.keys(g.wear)) { const w = o.wear?.[k]; if (typeof w === 'string' && Object.hasOwn(WEAR[k], w)) g.put(k, w); } return g;
  }
}
// How a miss missed, in words a person can use for the next try.
export function advice(f) {
  if (f.kind === 'lip') return 'Off the rim!'; if (f.kind === 'side') return 'Hit the brass, not the hole. Go higher.'; const inch = (m) => { const i = Math.round(Math.abs(m) * 39.4); return i >= 24 ? `${Math.round(i / 6) / 2} feet` : `${i} inches`; }; if (f.id !== 'floor') return '';
  const a = Math.abs(f.far) > 0.3 ? `${inch(f.far)} ${f.far > 0 ? 'long' : 'short'}` : ''; const b = Math.abs(f.side) > 0.3 ? `${inch(f.side)} ${f.side > 0 ? 'right' : 'left'}` : ''; return a && b ? `${a}, ${b}` : a || b || 'So close.';
}
