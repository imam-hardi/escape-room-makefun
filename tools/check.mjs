// Static checks for the entry: run `node tools/check.mjs` from the repo root.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const ok = (c, m) => { console.log((c ? "ok  " : "FAIL") + " " + m); if (!c) bad++; };
const html = readFileSync(join(root, "game/index.html"), "utf8");
ok(!/https?:\/\//.test(html), "game makes no network references");
ok(html.includes('const CODE="417"') && html.includes("DIAL=[7,3,9]"), "keypad code 417 and dial 7-3-9 present");
for (const s of ["DAWN", "NOON", "DUSK", "7:39", "INVENTORY", "lockPad", "lockKey", "lockWheel"])
  ok(html.includes(s), "brief element present: " + s);
ok(existsSync(join(root, "main.ts")) && existsSync(join(root, "LICENSE")), "main.ts + LICENSE at root");
const shots = readdirSync(join(root, "screenshots")).filter((f) => /\.jpe?g$/i.test(f));
ok(shots.length >= 3 && shots.length <= 4, `3-4 screenshots (found ${shots.length})`);
for (const s of shots) ok(statSync(join(root, "screenshots", s)).size <= 256 * 1024, s + " ≤256 KiB");
console.log(existsSync(join(root, "vendor/makefun-game.ts"))
  ? "ok   vendor/makefun-game.ts present"
  : "note vendor/makefun-game.ts NOT present yet — add the kit file unchanged before submitting");
process.exit(bad ? 1 : 0);
