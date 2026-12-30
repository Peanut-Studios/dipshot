// A player for the tests. It aims like a person who knows what to do but has a person's hands: err is the usual timing error in milliseconds.
import { fly, solids, solveFor, slack, moments, PITCHES, FILL, YAW } from './spit.js';
import { rng } from './logic.js';
const known = new Map();
export function plan(room, shot) { // a comfortable way to make the shot
  const key = JSON.stringify([room.id, shot]); if (known.has(key)) return known.get(key); const solid = solids(room, shot); let best = null; const look = (a, r) => { if (r.kind !== 'in') return; const s = slack(room, shot, a, undefined, solid); const ease = Math.min(s.ms / 90, s.wide / 4, s.tall / 4); if (!best || ease > best.ease) best = { ...a, ease }; };
  for (const at of moments(shot).filter((_, i) => i % 2 === 0)) for (const p of PITCHES) { const a = solveFor(room, shot, p, at, null, solid); if (a) look({ yaw: a.yaw, pitch: p, hold: a.hold, at }, a.r); }
  if (shot.bank) for (let p = 0; p <= 0.8; p += 0.08) for (let y = -YAW; y <= YAW; y += 0.03) for (let h = 0.8; h <= FILL; h += 0.06) { const a = { yaw: y, pitch: p, hold: h, at: 0.5 }; look(a, fly(room, shot, a, solid, false)); }
  known.set(key, best); return best;
}
export class Bot {
  constructor(seed = 1, err = 40) { this.r = rng(seed); this.err = err; }
  norm() { return Math.sqrt(-2 * Math.log(1 - this.r())) * Math.cos(6.2832 * this.r()); }
  aim(round) { const b = plan(round.room, round.shot); if (!b) return null; const k = this.err / 1000; const calm = round.tries ? 0.8 : 1; return { yaw: b.yaw + this.norm() * k * 0.25 * calm, pitch: b.pitch + this.norm() * k * 0.3 * calm, hold: Math.max(0.13, b.hold + this.norm() * k * calm), at: Math.max(0, b.at + this.norm() * k * 1.5) }; }
  play(game, id, mode = 'round', day = 'x') { game.start(id, mode, day); while (!game.round.over && game.round.n < 200) { const r = game.round; const a = this.aim(r); r.t = a.at; game.spit(a); game.next(); } return game.round; }
}
