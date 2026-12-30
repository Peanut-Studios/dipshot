# Architecture

The contract between modules. Change it together with the code.

## Rules (pure, run in Node, no DOM, no Math.random)
- `spit.js`: the flight. Units are metres, you stand at `MOUTH` (0, 1.5, 0) and look along -z. An aim is `{ yaw, pitch, hold, at }`; `at` is the room's clock when you let go. `fly(room, shot, aim, solid, keep)` returns `{ kind: 'in' | 'splat', id, dare, bounces, ringer, top, far, side, t, path }`. `targetAt`, `offset` and `windAt` say where things are at a time. `solveFor` finds an aim for a pitch, `slack` says how wrong it may be (`ms`, `wide`, `tall`).
- `props.js`: what each prop is to the physics. `rooms.js`: the six saloons, their shots and the 18 dares. A shot can have `m` (slide, walk, swing), `wind`, `gust`, `sway`, `bank`, `rope`, `dog`, `extra` props and `without`. Every prop needs a collider in `SHAPES`; after adding or moving one run `node tools/through.mjs`, which flies spits at the drawn meshes and lists what they pass through. The barkeep (`id: 'barkeep'`, `m.k: 'tend'`) walks on through a whole round: `round.clock` is what he has on top of the shot's own time. `f.keep` is `'paid'` or `'mad'`.
- `logic.js`: `Game` with `start(id, mode, day)`, `tick(dt)`, `spit(aim)`, `next()`, `toJSON`, `fromJSON` (repairs old saves; new state needs a default there), `lastCall`, the barber's list and the tips after a miss.
- `bot.js`: `plan(room, shot)` is a comfortable way to make a shot, `Bot` plays with a person's timing error.

## Page
- `clay.js` builds one mesh out of displaced simple shapes with colours in the vertices, `people.js` and `things.js` are the models, `scene.js` the room, the camera, the spit and the stains, `face.js` the mirror (a second scene in a corner of the same canvas). `gaze(dt, to)` turns the eyes and the head to the mouse on every picture of the screen, `scene.drawFace()` redraws only the mirror, and the room keeps its 12 pictures a second. The spit is one thin mesh along the flight (`STREAM`) with loose drops.
- `audio.js` sound, `ui.js` signs and sheets, `save.js` localStorage, IndexedDB and save codes, `main.js` input and the loop.
- `window.__pw`: `app`, `game`, `scene`, `ui`, `start`, `step(dt)`, `down`, `up`, `aimAt`, `ready`, `held`. Address options for tests: `?new` (no save), `?manual` (the test moves the clock), `?px=0.2` (fewer pixels), `?shadows=0`, `?plain` (no smoothing of edges), `?rest=ms`.

## Frames
- A round is 12 pictures a second while nothing but poses move, because the look is stop motion. Holding, flying and moving targets draw every frame of the screen.
- After a minute without input the page draws nothing until the mouse moves. Never while a spit is on its way.
- A weak graphics card gets fewer pixels, not fewer frames.

## Tests
- `tests/playtest.mjs`: rules, every shot and dare possible, bots with 20, 40 and 65 ms hands.
- `tests/smoke.mjs [folder] [first|whole]`: a real mouse at normal speed, then all six saloons in the browser.
- `tools/shots.mjs` prints the room for error of every shot, `tools/look.mjs <out> room:shot` takes a picture of one.
