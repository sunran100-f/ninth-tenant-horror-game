# The Ninth Tenant

![make.fun](https://make.fun/badge/best-horror-game-20261220-1600.svg)
![rank](https://make.fun/badge/best-horror-game-20261220-1600/sunran100-f/ninth-tenant-horror-game/rank.svg)
![reward](https://make.fun/badge/best-horror-game-20261220-1600/sunran100-f/ninth-tenant-horror-game/reward.svg)
[make.fun bounty](https://make.fun/bounty/best-horror-game-20261220-1600)

An original flashlight horror game that plays offline in a desktop browser
from static files. No network requests, no dependencies, no build step.

Eight names are on the boarding-house ledger. Something in the dark is
collecting rent for a ninth. You are the night caretaker: find the 5 torn
ledger pages scattered through the dark rooms, keep your flashlight alive,
watch your health and sanity, and get out the front door.

The Ninth Tenant only walks while you are not looking at it. Catch it in
your flashlight cone and it freezes — pale face, too-long arms, eyes that
are the only part of it that is ever fully there. Stare too long and it
vanishes, and reappears somewhere worse.

## Play

Open `game/index.html` in a desktop browser. That is all.

- **WASD / arrow keys** — move through the dark rooms
- **Mouse** — aim the flashlight cone
- **Shift** — run (drains stamina, and it hears you)
- **F** — toggle the flashlight (darkness drains sanity; light drains battery)
- **E** — take a ledger page or batteries, open the front door
- **R** — restart after death or escape

## What is in the game

- A five-room condemned boarding house (parlour, hall, landlady's room,
  cellar stairs, boiler room) rendered on canvas with procedural
  floorboards, rugs, furniture, stains, dust motes in the beam, film
  grain and a vignette
- A flickering flashlight cone that weakens as the battery dies
- Health, sanity, flashlight battery and stamina readouts, plus a
  ledger-page tracker
- A stalking entity that freezes in the beam, teleports when stared at,
  drains sanity by proximity, and kills on contact — with a heartbeat
  that quickens as it nears (all sound is synthesized, no audio files)
- Title, death ("YOU ARE THE NINTH") and escape screens

## Layout

- `game/index.html` — the complete game, one static file
- `screenshots/` — renders of the game's own drawing code
- `main.ts` — Node 22 entry that copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json`

## License

MIT — see `LICENSE`.
