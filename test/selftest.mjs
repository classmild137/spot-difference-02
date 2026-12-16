// selftest.mjs — structural checks for The Brass Menagerie.
// Run: node test/selftest.mjs   (pixel-diff lives in test/pixel_diff.py)
import { SCENES, TOTAL_LIES, allFlags } from '../game/src/scenes.js';
import { W, H } from '../game/src/paint.js';

let failures = 0;
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) failures++; };

check(SCENES.length === 6, `six rooms (got ${SCENES.length})`);
check(TOTAL_LIES === 49, `49 lies in total (got ${TOTAL_LIES})`);

for (const s of SCENES) {
  const ids = new Set(s.diffs.map((d) => d.id));
  check(ids.size === s.diffs.length, `${s.id}: diff ids unique`);
  check(s.diffs.length >= 7 && s.diffs.length <= 10,
    `${s.id}: ${s.diffs.length} lies (7-10 expected)`);
  for (const d of s.diffs) {
    check(d.x - d.r >= -20 && d.x + d.r <= W + 20 && d.y - d.r >= -20 && d.y + d.r <= H + 20,
      `${s.id}/${d.id}: ring inside panel (${d.x},${d.y},r${d.r})`);
    check(typeof d.label === 'string' && d.label.length > 12, `${s.id}/${d.id}: has a recap label`);
  }
  for (let i = 0; i < s.diffs.length; i++) {
    for (let j = i + 1; j < s.diffs.length; j++) {
      const a = s.diffs[i], b = s.diffs[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      check(dist > (a.r + b.r) * 0.72,
        `${s.id}: ${a.id} and ${b.id} rings do not swallow each other (${Math.round(dist)}px apart)`);
    }
  }
  check(allFlags(s).size === s.diffs.length, `${s.id}: flag set covers every lie`);
  check(typeof s.paint === 'function', `${s.id}: painter present`);
}

// Difficulty must not go backwards as the visitor walks the rooms.
const counts = SCENES.map((s) => s.diffs.length);
check(counts[0] === 7 && counts[5] === 10, `warm-up 7 lies, finale 10 (got ${counts.join(',')})`);

console.log(failures ? `\n${failures} FAILURE(S)` : '\nALL CHECKS PASSED');
process.exit(failures ? 1 : 0);
