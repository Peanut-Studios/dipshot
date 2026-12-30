# Dipshot

z asked for it on 2026-12-29: "you are a cowboy, in a bar spitting dip into a spatoon from across the room, like a skill shot game. Toss the paper, but dip". So: Paper Toss with a mouthful, not an incremental.

## The verb
Point, hold, let go. Pointing picks the direction. Holding fills your cheeks: 1.9 seconds is full, more pressure flies farther. Past 2.4 seconds it runs down your chin, which costs nothing but dignity. Right click or Esc swallows it. The space bar works too.

What you may know before you let go:
- the ring round the pointer shows how full you are, and a white notch shows where you let go last time
- dots show only the first part of the flight
- the sign shows the wind, the flags and curtains show it too
- after a miss, small dots keep the line that one flew

## The loop
- Six saloons, ten spittoons each, always the same ten in the same order. Five pinches of dip: a miss takes one.
- No misses: three spurs. One or two: two spurs. Any finish: one spur, and the next saloon opens.
- 90 seconds or so for a saloon you know.

| Saloon | What is new |
|---|---|
| The Dry Gulch | distance and direction |
| The Windy Nell | a steady wind, then gusts |
| Aces & Eights | people walking through the line, a dog with a spittoon on its back |
| The Tin Ear | spittoons behind a screen: bank it off the drum or the tin sign |
| Bar Car No. 9 | a train that leans in the bends, sliding spittoons and doors |
| The Grand Chaw | everything, and one on a rope |

- Dares: 18 things in the rooms you are not supposed to spit on. The first time is free, pays $50 and gives the barber something new to put on your face.
- Everything in the bar stops the spit, lamps included. Only rugs and little flags do not.
- Every saloon has a barkeep who walks along the bar and wipes it. The first time you hit him in a round is free and pays $100. After that he has had enough: each hit costs two pinches.
- Last Call: one saloon, three pinches, a sequence that is the same for everybody that day and gets harder until you are out.
- Money is a score. Nothing is bought.

## Fair
- No luck: the same aim at the same moment always flies the same way. No `Math.random` in the rules.
- Every spittoon is proven possible with room for error (`node tools/shots.mjs`).
- A miss takes about two seconds until you can go again.

## Look and sound
A clay stop motion film. Rooms and people are modelled in code with thumbprints in the surface and move at 12 poses a second, while the spit flies smoothly and your face follows the mouse smoothly. Spit is thin, amber and wet and breaks into drops: never one brown lump. Your own face is in a shaving mirror, and its cheeks are the power meter. All sound is made in code. Two tunes in the public domain on a saloon piano.

## Not in it
Upgrades, shops, luck, online boards, more verbs.
