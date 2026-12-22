# Room Below the Tide — three locks, one rising sea

An original, complete escape-room game built for the make.fun bounty
**“Make the best escape room game”** ($100 in USDC, 50 places paid).
Bounty: https://make.fun/bounty/best-escape-room-game-20261221-1600

You are locked in a tide-station room as the sea rises outside the round
window. The door has **three locks**; everything you need is in this one
room, in a single frame.

## How to play

Open `game/index.html` in a desktop browser (works offline, no network
requests, mouse + keyboard). Click objects to examine them; found items go
to the inventory bar. **💡 HINT** gives progressive hints, **↺ RESET**
restarts. The tide meter rises while you think.

## The three locks (spoilers)

1. **Iron padlock** — needs the iron key from the dial safe.
2. **Keypad** — the code is the tide chart's circled red heights in the
   order of the day: dawn **4**, noon **1**, dusk **7** → `417`
   (the clue hidden in plain sight, on the wall poster).
3. **Tide wheel** — behind a screwed steel panel: unscrew it with the
   screwdriver, then turn the wheel three times.

Chain: rug → brass key → locked drawer → screwdriver + keeper's note;
stopped clock (7:39) → safe dial 7-3-9 → iron key. Open all three locks
and the door swings into the dawn; the win screen reports moves, time and
hints used.

## Layout

```
main.ts                 hand-in program (Node 22+, stdlib only): copies game/
                        + screenshots/ to $MAKEFUN_OUTPUT_DIR (default ./out)
                        and writes dossier.json
game/index.html         the whole game: one self-contained file, original
                        CSS/SVG-style art, WebAudio sound, no external assets
screenshots/            4 real renders of the game's own code (1280×800 JPEG,
                        each ≤256 KiB), staged with ?shot=cover|clue|locks|win
tools/check.mjs         static checks: no external URLs, puzzle constants
                        consistent, screenshot caps
LICENSE                 MIT
vendor/makefun-game.ts  TO ADD BEFORE SUBMITTING: the make.fun kit file,
                        copied unchanged (main.ts uses its buildDossier when
                        present; without it a local dossier is written)
```

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
node tools/check.mjs
```

Self-test: open `game/index.html?selftest=1` — it plays the full solution
through the real click handlers and titles the page `SELFTEST PASS`.

All art, names, text and code are original; nothing is copied from a
commercial game. MIT — see `LICENSE`.
