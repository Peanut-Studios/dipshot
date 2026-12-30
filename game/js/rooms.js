// The six saloons, ten spittoons each. Every shot is proven fair by tests/playtest.mjs: tools/shots.mjs prints how much room for error it leaves.
// x is right, z is away from you (minus), R is the size of the spittoon's mouth, y what it stands on.
// wind: a steady draught in numbers of the sign. gust and sway come and go. m moves the spittoon. extra: things only this shot has.
const PI = Math.PI;
export const ROOMS = [
  {
    id: 'gulch', name: 'The Dry Gulch', where: 'Mercy, Nevada', blurb: 'Eleven chairs, four of them safe.', w: 7.4, d: 9.4, h: 3.9, dots: 0.46,
    look: { floor: '#b98552', wall: '#d9a45f', trim: '#7a4a2b', sky: '#ffd9a0', sun: '#ffe2b0', fill: '#c98f6a' },
    things: [
      { k: 'rug', x: 0.2, z: -5.4, w: 3, d: 3.6, c: '#a8472f' },
      { k: 'counter', x: 0, z: -8.1, w: 5, id: 'bar' }, { k: 'shelf', x: 1.3, y: 1.75, z: -9.2, w: 2, id: 'bottles' }, { k: 'shelf', x: -1.5, y: 1.75, z: -9.2, w: 1.6, id: 'bottles' },
      { k: 'man', x: 0, z: -8.65, id: 'barkeep', m: { k: 'tend', A: 1.8, T: 11 }, shirt: '#efe3cc', vest: '#3f6f6a', skin: '#e0a078', mo: 'bar', name: 'Otis' },
      { k: 'moose', x: 0, y: 2.75, z: -9.3, id: 'moose', dare: 'moose' },
      { k: 'table', x: -2.35, z: -4.7, id: 'table' }, { k: 'man', x: -2.95, z: -5.0, sit: 1, face: 0.8, id: 'dutch', shirt: '#b5532f', skin: '#d99168', beard: '#e9dfca', hat: 'slouch', hatc: '#5b3b26', asleep: 1, dare: 'nap', part: 'hat', name: 'Dutch' },
      { k: 'bottle', x: -2.1, y: 0.78, z: -4.55, id: 'whiskey', dare: 'whiskey' },
      { k: 'barrel', x: 2.75, z: -6.4 }, { k: 'barrel', x: 3.2, z: -5.9 }, { k: 'window', side: 1, x: 3.7, y: 1.9, z: -4.2, w: 1.5, h: 1.3 }, { k: 'window', side: -1, x: -3.7, y: 1.9, z: -7, w: 1.3, h: 1.3 },
      { k: 'lamp', x: 0, y: 3.1, z: -5 }, { k: 'stool', x: -0.9, z: -7.4 }, { k: 'stool', x: 0.9, z: -7.4 },
    ],
    shots: [
      { x: 0, z: -4.2, R: 0.42 }, { x: 1.0, z: -5.2, R: 0.4 }, { x: -0.9, z: -6.2, R: 0.38 }, { x: 1.9, z: -4.6, y: 0.9, on: 'barrel', R: 0.36 }, { x: 0.2, z: -7.0, R: 0.36 },
      { x: -1.3, z: -8.0, y: 1.06, R: 0.34 }, { x: 0.7, z: -5.0, R: 0.36, wind: 3 }, { x: -0.6, z: -6.4, R: 0.36, wind: -4 }, { x: 1.9, z: -5.6, y: 0.9, on: 'barrel', R: 0.34, wind: -5 }, { x: 0.4, z: -8.0, y: 1.06, R: 0.32, wind: 5 },
    ],
  },
  {
    id: 'nell', name: 'The Windy Nell', where: 'Gale, Kansas', blurb: 'They fixed the fan. Now it works.', w: 8, d: 10.2, h: 4.2, dots: 0.42,
    look: { floor: '#7f8f86', wall: '#4f8582', trim: '#e6c9a0', sky: '#bfe3e6', sun: '#fff0d2', fill: '#6fa0a4' },
    things: [
      { k: 'rug', x: 0, z: -6, w: 3.4, d: 4.4, c: '#d9a441' }, { k: 'fan', x: 0, y: 3.75, z: -5 },
      { k: 'counter', x: 1.6, z: -9.0, w: 4, id: 'bar' }, { k: 'shelf', x: 1.8, y: 1.8, z: -10, w: 3, id: 'bottles' }, { k: 'man', x: 1.6, z: -9.55, id: 'barkeep', m: { k: 'tend', A: 1.3, T: 10 }, shirt: '#f0e2c4', vest: '#8d3b34', skin: '#8a5636', mo: 'walrus', name: 'Mr. Bell' }, { k: 'mug', x: 2.9, y: 1.06, z: -8.95, id: 'beer', dare: 'beer' },
      { k: 'table', x: 2.75, z: -5.6, id: 'table' }, { k: 'man', x: 3.35, z: -5.9, sit: 1, face: -0.8, id: 'nell', shirt: '#b8436a', skin: '#efb48e', hair: '#d8743a', gown: 1, name: 'Nell' }, { k: 'candle', x: 2.6, y: 0.78, z: -5.45, id: 'candle', dare: 'candle' },
      { k: 'post', x: -1.9, z: -6.6 }, { k: 'frame', x: -2.6, y: 2.1, z: -10.15, w: 0.8, h: 1.1, id: 'wanted', kind: 'wanted', dare: 'wanted' },
      { k: 'window', side: -1, x: -4, y: 1.9, z: -4.6, w: 1.7, h: 1.4 }, { k: 'window', side: 1, x: 4, y: 1.9, z: -7.4, w: 1.4, h: 1.4 }, { k: 'barrel', x: -3.4, z: -8.6 }, { k: 'crate', x: -3.3, z: -7.4, id: 'crate' }, { k: 'lamp', x: 2.2, y: 3.2, z: -8.2 },
    ],
    shots: [
      { x: 0, z: -5, R: 0.38, wind: 5 }, { x: -0.8, z: -6.2, R: 0.36, wind: -6 }, { x: 1.2, z: -6.8, R: 0.36, wind: 7 }, { x: -3.3, z: -7.4, y: 0.7, R: 0.36, wind: -4 }, { x: 0.3, z: -7.8, R: 0.36, wind: 8 },
      { x: 1.2, z: -8.95, y: 1.06, R: 0.34, wind: -7 }, { x: 0, z: -6, R: 0.36, gust: { A: 9, T: 4.4 } }, { x: 1.3, z: -5.4, R: 0.34, gust: { A: -10, T: 3.8 } }, { x: -1.0, z: -7.6, R: 0.34, wind: 9 }, { x: 2.1, z: -8.95, y: 1.06, R: 0.32, gust: { A: 11, T: 4 } },
    ],
  },
  {
    id: 'aces', name: 'Aces & Eights', where: 'Lamentation, Texas', blurb: 'Mind the gentlemen. They are losing.', w: 8.6, d: 10.6, h: 4.0, dots: 0.42,
    look: { floor: '#6d4334', wall: '#7d2f3a', trim: '#d9a441', sky: '#ffb36b', sun: '#ffd0a0', fill: '#8a4a52' },
    things: [
      { k: 'rug', x: 0, z: -5.6, w: 4.4, d: 3.4, c: '#2f5d50' },
      { k: 'table', x: 0, z: -5.4, r: 0.85, id: 'table', felt: 1 }, { k: 'chips', x: 0, y: 0.78, z: -5.4, id: 'pot', dare: 'pot' },
      { k: 'man', x: -1.15, z: -5.7, sit: 1, face: 1.2, id: 'slim', shirt: '#4d6fa0', skin: '#e3a57c', hat: 'cowboy', hatc: '#d9c39a', mo: 'thin', name: 'Slim' }, { k: 'man', x: 1.15, z: -5.7, sit: 1, face: -1.2, id: 'doc', shirt: '#2b2b33', vest: '#8f7a3c', skin: '#f0c19c', hat: 'cowboy', hatc: '#26222a', mo: 'handle', dare: 'cheat', part: 'hat', name: 'Doc Ames' }, { k: 'man', x: 0.1, z: -6.55, sit: 1, face: 0, id: 'big', size: 1.12, shirt: '#c9803a', skin: '#7a4a30', beard: '#2c211c', name: 'Big Amos' },
      { k: 'counter', x: 0, z: -9.6, w: 5.6, id: 'bar' }, { k: 'shelf', x: -1.6, y: 1.8, z: -10.4, w: 2, id: 'bottles' }, { k: 'shelf', x: 1.6, y: 1.8, z: -10.4, w: 2, id: 'bottles' }, { k: 'man', x: 0, z: -10.1, id: 'barkeep', m: { k: 'tend', A: 2, T: 12 }, shirt: '#efe3cc', vest: '#2f5d50', skin: '#e6ad86', hair: '#4a2f22', name: 'June' },
      { k: 'frame', x: 0, y: 2.5, z: -10.55, w: 1.3, h: 1, id: 'dogs', kind: 'dogs' }, { k: 'barrel', x: 3.6, z: -8.8 }, { k: 'post', x: -3, z: -7.8 }, { k: 'post', x: 3, z: -7.8 }, { k: 'lamp', x: 0, y: 3.45, z: -5.4 }, { k: 'window', side: -1, x: -4.3, y: 1.9, z: -5, w: 1.4, h: 1.3 },
    ],
    shots: [
      { x: 2.3, z: -5.2, R: 0.38 }, { x: -2.2, z: -6.4, R: 0.36, wind: 3 }, { x: 0, z: -8.2, R: 0.38 }, { x: 1.1, z: -7.7, R: 0.36, wind: -4 },
      { x: 2.2, z: -6.8, R: 0.38, extra: [{ k: 'man', x: 1.3, z: -3.6, id: 'waiter', shirt: '#f3ead8', vest: '#26222a', skin: '#eab48f', hair: '#6b3d22', tray: 1, m: { k: 'walk', A: 1.7, T: 6.4 }, dare: 'tray', name: 'the waiter' }] },
      { x: -2.0, z: -5.4, R: 0.38, m: { k: 'slide', A: 0.8, T: 5, z: 1 }, dog: 1, y: 0.44 }, { x: 0.8, z: -9.55, y: 1.06, R: 0.34, wind: 5 },
      { x: -1.2, z: -7.9, R: 0.38, extra: [{ k: 'man', x: -1.2, z: -4, id: 'waiter', shirt: '#f3ead8', vest: '#26222a', skin: '#eab48f', hair: '#6b3d22', tray: 1, m: { k: 'walk', A: 1.5, T: 5 }, dare: 'tray', name: 'the waiter' }] },
      { x: 0, z: -4.3, R: 0.36, m: { k: 'walk', A: 1.8, T: 6.5 }, dog: 1, y: 0.44 }, { x: 0, z: -8.3, R: 0.34, wind: -6, extra: [{ k: 'man', x: 0, z: -4, id: 'waiter', shirt: '#f3ead8', vest: '#26222a', skin: '#eab48f', hair: '#6b3d22', tray: 1, m: { k: 'walk', A: 2.2, T: 6 }, dare: 'tray', name: 'the waiter' }] },
    ],
  },
  {
    id: 'ear', name: 'The Tin Ear', where: 'Encore, Colorado', blurb: 'Music nightly, weather permitting.', w: 9, d: 11, h: 4.8, dots: 0.42,
    look: { floor: '#94623f', wall: '#5a4a7c', trim: '#e9b44c', sky: '#d8b4ff', sun: '#ffe0b8', fill: '#8370a8' },
    things: [
      { k: 'rug', x: 0, z: -4.8, w: 3.6, d: 2.6, c: '#3f6f8f' },
      { k: 'crate', x: 0, z: -9.4, w: 7.6, h: 0.5, d: 3, id: 'stage', stage: 1 }, { k: 'piano', x: -2.3, z: -9.6, id: 'piano', dare: 'keys' },
      { k: 'man', x: -2.3, z: -8.7, sit: 1, y: 0.4, face: PI, id: 'ivory', shirt: '#e8e0d0', vest: '#9c3f36', skin: '#5f3a28', hat: 'bowler', hatc: '#2c2622', name: 'Ivory' },
      { k: 'drum', x: 1.2, y: 1.55, z: -9.9, r: 0.95, id: 'drum' }, { k: 'man', x: 2.9, z: -9.3, y: 0.5, id: 'tuba', shirt: '#3f6f8f', skin: '#f0b894', mo: 'walrus', horn: 1, size: 1.05, dare: 'tuba', name: 'Gus' },
      { k: 'sheet', side: 1, x: 4.42, y: 1.9, z: -5.4, w: 2.6, h: 1.9, id: 'sign' }, { k: 'chandelier', x: 0, y: 3.7, z: -6.4, id: 'chandelier', dare: 'chandelier' }, { k: 'table', x: -3.3, z: -5, id: 'table' }, { k: 'man', x: -3.7, z: -5.5, sit: 1, face: 0.9, id: 'widow', shirt: '#2d2a33', skin: '#ecc0a0', hair: '#d9d3c8', gown: 1, name: 'the widow Pike' },
      { k: 'counter', x: -3.5, z: -6.95, w: 1.7, d: 0.5, id: 'bar' }, { k: 'man', x: -3.55, z: -7.48, id: 'barkeep', m: { k: 'tend', A: 0.5, T: 8 }, shirt: '#efe3cc', vest: '#a8472f', skin: '#c98a62', hair: '#26201e', name: 'Dot' },
    ],
    shots: [
      { x: 1.4, z: -6.2, R: 0.38, wind: -4 }, { x: 0, z: -8.8, y: 0.5, R: 0.38 }, { x: 1.2, z: -8.5, y: 0.5, R: 0.42, bank: 1, extra: [{ k: 'wall', x: 1.2, z: -7.2, w: 1.9, h: 2.2, id: 'screen', screen: 1 }] },
      { x: 0, z: -6, y: 1.0, R: 0.38, m: { k: 'swing', L: 2.6, a: 0.42, T: 4.6 }, rope: 1 }, { x: -2.3, z: -9.6, y: 1.36, R: 0.36, wind: 5 },
      { x: 3.1, z: -7.3, R: 0.42, bank: 1, extra: [{ k: 'wall', x: 2.55, z: -6.3, w: 1.7, h: 2.3, id: 'screen', screen: 1 }] }, { x: 1.6, z: -6.8, R: 0.36, m: { k: 'walk', A: 1.6, T: 7 }, dog: 1, y: 0.44 },
      { x: 0, z: -7.2, y: 1.3, R: 0.36, wind: 4, m: { k: 'swing', L: 2.3, a: 0.5, T: 4.2 }, rope: 1 }, { x: 0.2, z: -8.6, y: 0.5, R: 0.36, wind: -8 },
      { x: 0.6, z: -8.6, y: 0.5, R: 0.4, bank: 1, wind: 3, extra: [{ k: 'wall', x: 0.5, z: -7.3, w: 2.2, h: 2.0, id: 'screen', screen: 1 }] },
    ],
  },
  {
    id: 'car', name: 'Bar Car No. 9', where: 'Somewhere past Tucson', blurb: 'Sixty miles an hour, and the brakes are a rumor.', w: 5.6, d: 11.4, h: 3.6, dots: 0.42, train: 1,
    look: { floor: '#4a3a34', wall: '#2f5d50', trim: '#c98a3a', sky: '#ffc58a', sun: '#ffd8a6', fill: '#5f8a74' },
    things: [
      { k: 'rug', x: 0, z: -6, w: 1.7, d: 10, c: '#8d3b34' }, { k: 'counter', x: -1.9, z: -9.6, w: 1.5, d: 1.8, id: 'bar' }, { k: 'man', x: -1.95, z: -10.75, id: 'barkeep', m: { k: 'tend', A: 0.5, T: 8 }, shirt: '#efe3cc', vest: '#2b3f5c', skin: '#e0a078', mo: 'thin', name: 'Percy' },
      { k: 'man', x: 2.2, z: -4.6, sit: 1, face: -0.9, id: 'judge', shirt: '#33303a', skin: '#efb793', hat: 'top', hatc: '#211d25', beard: '#cfc8bc', size: 1.05, dare: 'judge', part: 'hat', name: 'the judge' }, { k: 'man', x: -2.2, z: -6.6, sit: 1, face: 0.9, id: 'nun', shirt: '#26262e', skin: '#e9b591', nun: 1, name: 'Sister Agnes' },
      { k: 'bell', x: 1.9, y: 2.75, z: -8.6, id: 'cord', dare: 'cord' }, { k: 'lantern', x: 0, y: 3.4, z: -4 }, { k: 'lantern', x: 0, y: 3.4, z: -7 }, { k: 'lantern', x: 0, y: 3.4, z: -10 },
      { k: 'window', side: -1, x: -2.8, y: 1.9, z: -4.4, w: 1.5, h: 1, train: 1 }, { k: 'window', side: 1, x: 2.8, y: 1.9, z: -7.6, w: 1.5, h: 1, train: 1 }, { k: 'window', side: -1, x: -2.8, y: 1.9, z: -8.4, w: 1.2, h: 1, train: 1 }, { k: 'luggage', x: 2.2, z: -10.6, id: 'luggage' }, { k: 'frame', x: 0.4, y: 2.2, z: -11.35, w: 0.7, h: 0.9, id: 'president', kind: 'president', dare: 'president' },
    ],
    shots: [
      { x: 0, z: -5, R: 0.38, sway: { A: 6, T: 5 } }, { x: 0.7, z: -6.6, R: 0.38, sway: { A: 8, T: 5 } }, { x: -1.7, z: -9.4, y: 1.06, R: 0.36, sway: { A: 6, T: 4.6 } },
      { x: 0, z: -7.4, R: 0.38, sway: { A: 5, T: 5 }, m: { k: 'slide', A: 0.9, T: 5, p: 0.12 } }, { x: 0.3, z: -8.6, R: 0.36, sway: { A: 7, T: 5 }, extra: [{ k: 'luggage', x: 0, z: -5.2, id: 'trolley', wheels: 1, m: { k: 'slide', A: 1.2, T: 5 } }] },
      { x: 0, z: -9.2, R: 0.38, wind: 6, extra: [{ k: 'wall', x: -1.85, z: -6, w: 1.9, h: 3.6, id: 'wall' }, { k: 'wall', x: 1.85, z: -6, w: 1.9, h: 3.6, id: 'wall' }, { k: 'door', x: 0.9, z: -6, w: 1.6, h: 3.4, id: 'door', m: { k: 'slide', A: 0.95, T: 5 } }] },
      { x: 0, z: -5.6, R: 0.36, y: 0.44, dog: 1, m: { k: 'walk', A: 1.4, T: 5.5 }, sway: { A: 5, T: 6 } }, { x: 0.6, z: -9.8, R: 0.36, sway: { A: 9, T: 5.2 } }, { x: 0, z: -7.6, y: 1.0, R: 0.36, rope: 1, m: { k: 'swing', L: 1.9, a: 0.4, T: 4.6 } },
      { x: -0.3, z: -9.4, R: 0.36, sway: { A: 6, T: 5 }, extra: [{ k: 'luggage', x: 0, z: -6.4, id: 'trolley', wheels: 1, m: { k: 'slide', A: 1.3, T: 5, p: 0.5 } }] },
    ],
  },
  {
    id: 'grand', name: 'The Grand Chaw', where: 'San Francisco', blurb: 'The championship. The carpet cost more than your horse.', w: 10.5, d: 13.4, h: 5.6, dots: 0.4,
    look: { floor: '#c9b08c', wall: '#e3d3b4', trim: '#a8472f', sky: '#ffe9c4', sun: '#fff1d8', fill: '#c9a98f' },
    things: [
      { k: 'rug', x: 0, z: -7, w: 2.2, d: 11.5, c: '#a02f3a' }, { k: 'bunting', x: 0, y: 4.4, z: -13.3, w: 10 },
      { k: 'counter', x: 0, z: -12.1, w: 4.4, id: 'judges', cloth: 1 }, { k: 'man', x: -1.3, z: -12.7, id: 'mayor', shirt: '#2b2b33', vest: '#c9803a', skin: '#f0b48e', hat: 'top', hatc: '#26222a', mo: 'handle', size: 1.08, dare: 'mayor', part: 'hat', name: 'the mayor' }, { k: 'man', x: 0.1, z: -12.7, id: 'lady', shirt: '#4a7f8c', skin: '#8a5636', hair: '#2a1d18', gown: 1, name: 'Mrs. Vance' }, { k: 'man', x: 1.4, z: -12.7, id: 'colonel', shirt: '#7d3a34', skin: '#e9ad88', beard: '#efe9dc', name: 'the colonel' },
      { k: 'counter', x: -4.3, z: -11.3, w: 1.7, id: 'bar' }, { k: 'man', x: -4.3, z: -11.95, id: 'barkeep', m: { k: 'tend', A: 0.55, T: 9 }, shirt: '#f3ead8', vest: '#a02f3a', skin: '#e6ad86', mo: 'thin', name: 'Fitz' },
      { k: 'post', x: -3.2, z: -5.5, r: 0.2, marble: 1 }, { k: 'post', x: 3.2, z: -5.5, r: 0.2, marble: 1 }, { k: 'post', x: -3.2, z: -9.5, r: 0.2, marble: 1 }, { k: 'post', x: 3.2, z: -9.5, r: 0.2, marble: 1 },
      { k: 'crate', x: 4.3, z: -11.4, w: 0.8, h: 1.2, d: 0.8, id: 'plinth', marble: 1 }, { k: 'cup', x: 4.3, y: 1.2, z: -11.4, id: 'cup', dare: 'cup' }, { k: 'chandelier', x: 0, y: 4.3, z: -8, id: 'chandelier', dare: 'crystal' }, { k: 'sheet', x: -5.2, side: 1, y: 2, z: -6.2, w: 2.6, h: 2.4, id: 'mirror', glass: 1 },
      { k: 'man', x: -4.3, z: -4.4, face: 0.9, id: 'fan1', shirt: '#c9803a', skin: '#e3a57c', hat: 'cowboy', hatc: '#7a4a2b', name: 'a fan' }, { k: 'man', x: 4.3, z: -4.6, face: -0.9, id: 'fan2', shirt: '#4d6fa0', skin: '#7a4a30', hat: 'bowler', hatc: '#3a2a22', name: 'a fan' }, { k: 'man', x: 4.4, z: -7.6, face: -1, id: 'fan3', shirt: '#b8436a', skin: '#efb48e', hair: '#8a3d22', gown: 1, name: 'a fan' },
    ],
    shots: [
      { x: 0, z: -8, R: 0.36, wind: 4 }, { x: 1.4, z: -9.2, R: 0.36, wind: -6 }, { x: -0.8, z: -12.0, y: 1.06, R: 0.36 }, { x: 0, z: -7, R: 0.34, y: 0.44, dog: 1, m: { k: 'walk', A: 2.2, T: 6.5 }, wind: 3 },
      { x: -3.75, z: -8.6, R: 0.42, bank: 1, extra: [{ k: 'wall', x: -3.05, z: -7.5, w: 1.7, h: 2.5, id: 'screen', screen: 1 }], without: ['fan1'] }, { x: 0, z: -9.4, y: 1.4, R: 0.36, rope: 1, m: { k: 'swing', L: 2.6, a: 0.5, T: 4.6 }, wind: -4 },
      { x: 0, z: -10.4, R: 0.36, gust: { A: 11, T: 4.2 } }, { x: 0.4, z: -9.6, R: 0.36, wind: 5, extra: [{ k: 'man', x: 0.2, z: -4.6, id: 'waiter', shirt: '#f3ead8', vest: '#26222a', skin: '#eab48f', hair: '#6b3d22', tray: 1, m: { k: 'walk', A: 1.8, T: 5 }, name: 'the waiter' }, { k: 'man', x: 0, z: -6.8, id: 'waiter2', shirt: '#f3ead8', vest: '#26222a', skin: '#8a5636', mo: 'thin', tray: 1, m: { k: 'walk', A: 1.8, T: 7, p: 0.4 }, name: 'the other waiter' }] },
      { x: 1.0, z: -12.0, y: 1.06, R: 0.32, wind: -9 }, { x: 0, z: -11.0, R: 0.26, wind: 7 },
    ],
  },
];
export const byRoom = Object.fromEntries(ROOMS.map((r, i) => { r.n = i; return [r.id, r]; }));

// Eighteen dares: things people should not spit on. The first time is free and brings something for the barber's chair.
export const DARES = {
  moose: { room: 'gulch', name: 'In the moose', hint: 'It has been looking at you funny.', win: 'hat:derby' }, nap: { room: 'gulch', name: 'Wake Dutch up', hint: 'He sleeps under his hat. Move the hat.', win: 'mo:handle' }, whiskey: { room: 'gulch', name: 'Top up the bottle', hint: 'Dutch left it open on the table.', win: 'dip:cherry' },
  candle: { room: 'nell', name: 'Lights out', hint: "Nell's candle. No need to get up.", win: 'mo:walrus' }, wanted: { room: 'nell', name: 'Not a good likeness', hint: 'That is your own face on the wall.', win: 'hat:bandit' }, beer: { room: 'nell', name: 'A bit of a head on it', hint: 'Someone left a beer on the bar.', win: 'dip:mint' },
  pot: { room: 'aces', name: 'Raise', hint: 'Put something in the pot.', win: 'hat:visor' }, cheat: { room: 'aces', name: 'Up his hat', hint: 'Doc keeps his aces somewhere.', win: 'mo:doc' }, tray: { room: 'aces', name: 'Compliments to the kitchen', hint: 'Not on shot one. Wait for the waiter.', win: 'dip:peach' },
  keys: { room: 'ear', name: 'Play it, Ivory', hint: "Any key will do. Reach around Ivory.", win: 'mo:curl' }, tuba: { room: 'ear', name: 'Down the horn', hint: 'Gus plays the big one.', win: 'hat:band' }, chandelier: { room: 'ear', name: 'High note', hint: 'Look up.', win: 'dip:grape' },
  judge: { room: 'car', name: 'Contempt of court', hint: 'His Honor wears a tall one.', win: 'hat:judge' }, cord: { room: 'car', name: 'Emergency stop', hint: 'There is a bell on the right for emergencies.', win: 'mo:burns' }, president: { room: 'car', name: 'High treason', hint: 'He hangs at the far end.', win: 'dip:gold' },
  mayor: { room: 'grand', name: 'Key to the city', hint: 'The tall hat at the judges\' table.', win: 'hat:mayor' }, cup: { room: 'grand', name: 'Fill the cup', hint: 'You came for the trophy. Christen it.', win: 'hat:crown' }, crystal: { room: 'grand', name: 'Four thousand crystals', hint: 'Look up again.', win: 'mo:gold' },
};
