// Pictures of rooms and faces while working on the clay. Usage: node tools/look.mjs <out folder> [room:shot ...]
import { createRequire } from 'node:module'; import { serve } from './serve.mjs'; import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright'); const out = process.argv[2] || 'build/look'; fs.mkdirSync(out, { recursive: true }); const server = await serve('.'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', (e) => console.log('ERR', e.stack || e)); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(m.text().slice(0, 400)));
await p.goto(`http://127.0.0.1:${server.address().port}/tools/look.html`); await p.waitForSelector('[data-ready]', { timeout: 30000 });
for (const a of process.argv.slice(3)) { const [room, n, puff, mood] = a.split(':'); const t = Date.now(); const calls = await p.evaluate(([r, i, q, m]) => show(r, i, { puff: q, mood: m }), [room, Number(n), Number(puff || 0), mood]); await p.screenshot({ path: `${out}/${room}-${n}.png`, timeout: 60000 }); console.log(room, n, calls, 'calls', Date.now() - t, 'ms'); }
await b.close(); server.close();
