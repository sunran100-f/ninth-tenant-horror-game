# The Ninth Tenant

![make.fun](https://make.fun/badge/best-horror-game-20261220-1600.svg)
![rank](https://make.fun/badge/best-horror-game-20261220-1600/sunran100-f/ninth-tenant-horror-game/rank.svg)
![reward](https://make.fun/badge/best-horror-game-20261220-1600/sunran100-f/ninth-tenant-horror-game/reward.svg)
[make.fun bounty](https://make.fun/bounty/best-horror-game-20261220-1600)

An original first-person horror game that plays offline in a desktop
browser from static files. No network requests, no dependencies, no
build step — one HTML file.

The boarding-house ledger has eight names on it. Every night you hear a
ninth tenant's footsteps. You are locked in the gloomy corridors with a
dying flashlight: find the 3 keys, open the door at the end of the hall,
and get out before your sanity runs out.

Something tall stalks the halls — half-hidden in the dark, pale face,
too-long arms — and once you hold two keys it stops stalking and starts
hunting. And she is worse: a woman in white who screams somewhere in
the dark, then slips in silently behind you. Turn around too late and
she is face to face with you. Ignore her, and the scream comes right
behind your ear.

## Play

Open `game/index.html` in a desktop browser. That is all. Sound on —
the screams are the soul of it.

- **WASD / arrow keys** — move
- **Mouse** — look around (click to lock the pointer; drag also works)
- **F** — toggle the flashlight (darkness drains sanity; light drains
  battery; picking up a key restores some charge)
- Touch devices: left-half virtual joystick to move, right-half swipe
  to look, on-screen button for the flashlight

## What is in the game

- First-person raycast rendering of a 17-room corridor maze: cold
  green-grey wallpaper, fog, a flickering flashlight cone, vignette,
  film grain, and a red pulse as sanity fails
- Sanity and flashlight-battery HUD, key tracker (0/3), objective line
- A stalking entity with BFS pathfinding that escalates to a hunt,
  directional footsteps and a heartbeat that quickens as it nears
- A screaming NPC who appears behind the player unseen and jumpscares
  on turn-around, plus distant directional screams, whispers, creaks,
  drone and wind — all audio synthesized with WebAudio, no audio files
- Title, death ("你被留下了") and escape screens with time and
  remaining sanity

## Layout

- `game/index.html` — the complete game, one static file
- `screenshots/` — captures of the game's own rendering
- `main.ts` — Node 22 entry that copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json`

## License

MIT — see `LICENSE`.
