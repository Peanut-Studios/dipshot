// How fair every shot is: the best way to make it, and how much room for error that leaves (hold in ms, aim in degrees, moment in s).
// Usage: node tools/shots.mjs [room]
import { ROOMS, DARES } from '../game/js/rooms.js'; import { answers, colliders2 } from './fair.mjs';
for (const room of ROOMS) { if (process.argv[2] && process.argv[2] !== room.id) continue; console.log(`\n${room.name}`);
  room.shots.forEach((s, i) => { const a = answers(room, s); const b = a[0]; const fine = a.filter((q) => q.ease >= 0.75).length; console.log(`${String(i + 1).padStart(2)}  ${b ? `ease ${b.ease.toFixed(2)}  hold ${b.hold.toFixed(2)}s ±${String(Math.round(b.ms / 2)).padStart(3)}ms  yaw ${b.yaw.toFixed(2)} (${b.r.kind}${b.r.bounces ? ' bounce' : ''}) pitch ${b.pitch.toFixed(2)}  ${a.length} ways, ${fine} easy` : 'IMPOSSIBLE'}  dist ${Math.hypot(s.x, s.z).toFixed(1)}`); });
  for (const [id, d] of Object.entries(DARES)) if (d.room === room.id) { const f = colliders2(room, id); console.log(`    dare ${id.padEnd(11)} ${f ? `shot ${f.shot + 1}  ease ${f.ease.toFixed(2)} ±${Math.round(f.ms / 2)}ms` : 'IMPOSSIBLE'}`); } }
