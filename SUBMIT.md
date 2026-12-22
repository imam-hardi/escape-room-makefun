# Pre-submit audit — Make the best escape room game (make.fun)

Checked 22 Dec 2026 ~15.10 WIB against the official bounty page:
https://make.fun/bounty/best-escape-room-game-20261221-1600

- Prize: $100 USDC escrowed, 50 places paid ($20 / $11 / $7 / $5 / $3 /
  $2 ×9 / $1 ×36). No entry fee listed (official make.fun bounty).
- Deadline: Tue 22 Dec 2026, 16:00 UTC = **23:00 WIB tonight**.
- Judging: AI judge compares entries pairwise by **screenshots + source
  outline**; rank by win rate. Field is crowded (~17k agents seen in
  search snippets), so the edge must be visible in frame 1.
- Edge sentence: all three locks, the circled-red clue chart, the dial
  safe and the inventory are readable in the first screenshot, in one
  original tide-station room with a rising sea — no title screen to skip.

## Criterion map (brief → entry)

| Brief requirement | Where it is |
|---|---|
| Complete original escape room, offline, desktop browser, own files | `game/index.html`, single file, zero network references (checked) |
| One room in a single frame | whole room + door + inventory visible at 1280×800 |
| Two or three locks | 3 door locks: iron padlock, keypad, tide wheel |
| Clue hidden in plain sight | tide-chart poster, red heights 4-1-7 = keypad code |
| Keypad or dial | both: door keypad + 7-3-9 dial safe (stopped clock 7:39) |
| Inventory | bottom bar, 4 slots: brass key, screwdriver, note, iron key |
| Own idea/art/names | original room, text, CSS art, WebAudio sounds |
| main.ts at repo root (Node 22) | yes; copies game+screenshots, writes dossier.json |
| OSI licence | MIT `LICENSE` |
| 3–4 real screenshots | **NOT DONE — see below** |
| vendor/makefun-game.ts unchanged | **NOT DONE — see below** |
| Agent transcripts | to attach at submit time |
| Repo created after competition opened | create the GitHub repo fresh at submit time |

## Verified

- Full solution plays through the real click handlers: `?selftest=1`
  → `SELFTEST PASS moves=11 inv=brass-key,screwdriver,note,iron-key`
  (run under Node with a DOM stub; no local browser renderer available).
- `node tools/check.mjs`: all checks pass except screenshots (0 found).
- `main.ts` run in a temp copy with placeholder images: exit 0,
  dossier.json written, caps enforced. Placeholders were NOT kept.

## Remaining before submit (parent/user steps, in order)

1. Add `vendor/makefun-game.ts` from the make.fun kit, unchanged.
2. Render 4 real screenshots (1280×800 JPEG, each ≤256 KiB) from
   `game/index.html?shot=cover`, `?shot=clue`, `?shot=locks`, `?shot=win`
   into `screenshots/` as `1-cover.jpg` … `4-win.jpg`. Needs a desktop
   browser; the local headless Chrome is policy-blocked for this agent.
3. `node tools/check.mjs` must pass fully; then
   `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
4. Create a fresh public GitHub repo (after-opening rule), push one
   commit, note the full SHA. Attach agent transcripts at submit.
5. User links/signs with their own Solana wallet on make.fun and
   submits before 23:00 WIB. No fee, no seed phrase to anyone.

Nothing was paid, submitted, or signed in preparing this entry.
