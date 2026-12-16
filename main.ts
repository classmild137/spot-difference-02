// The Brass Menagerie — hand-in script for the spot-the-difference entry.
//
// The game itself is entirely static: game/index.html loads plain ES modules
// (paint.js, the three scene files, main.js, audio.js) that draw six canvas
// rooms — Harbour Dawn, Night Market, Greenhouse, Observatory, Bakery Row and
// the Abyssal Tram — each hanging an original beside a forgery with planted
// "lies" to click. Nothing here fetches anything; this script only stages the
// finished pieces where the grader looks for them and asks the vendored
// make.fun library to summarise them into dossier.json.
//
// Staging contract:
//   <output>/game/          a byte-for-byte copy of ./game
//   <output>/screenshots/   a copy of ./screenshots (first by name = cover)
//   <output>/dossier.json   buildDossier's summary of the two trees above
//
// Locally MAKEFUN_OUTPUT_DIR stands in for the grader's /output:
//   MAKEFUN_OUTPUT_DIR=/tmp/sd02-out node main.ts
// To play the game instead: node serve.ts, then http://localhost:8080.

import {
  closeSync,
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  openSync,
  readdirSync,
  readSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  buildDossier,
  type DossierCaps,
} from './vendor/makefun-game.ts';

// The six rooms and their lie counts, mirroring game/src/scenes.js. Only used
// for the human-readable staging line below; the dossier is built from disk.
const ROOMS: ReadonlyArray<readonly [string, number]> = [
  ['Harbour Dawn', 7],
  ['Night Market', 8],
  ['Greenhouse', 8],
  ['Observatory', 7],
  ['Bakery Row', 9],
  ['Abyssal Tram', 10],
];
const TOTAL_LIES = ROOMS.reduce((sum, [, lies]) => sum + lies, 0);

// Caps the scorer enforces (reference/gate.json). text_max_bytes shapes how
// much source text the dossier carries; the rest are refusal thresholds we
// mirror so a local run fails the same way the grader would: at most four
// screenshots of 256 KiB each, at most 993 entries under game/ totalling
// 48 MiB, and no game/ path longer than 1000 bytes.
const CAPS: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1_000,
};

const entryDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** Copy one staged tree (game/ or screenshots/) into the output directory. */
function stageTree(name: 'game' | 'screenshots', required: boolean): void {
  const from = join(entryDir, name);
  const to = join(outputDir, name);
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) {
    cpSync(from, to, { recursive: true });
  } else if (required) {
    // Let buildDossier produce the refusal; staging just leaves the empty
    // directory behind so the report can name what is missing.
    console.error(`main.ts: warning: ${name}/ is missing beside main.ts`);
  }
}

/** Screenshot file names as the dossier sees them: plain files, name order. */
function stagedScreenshotNames(): string[] {
  try {
    return readdirSync(join(outputDir, 'screenshots'), { withFileTypes: true })
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
  } catch {
    return [];
  }
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  stageTree('game', true);
  stageTree('screenshots', false);

  try {
    const dossier = buildDossier(outputDir, CAPS);
    writeFileSync(join(outputDir, 'dossier.json'), dossier);
    const shots = stagedScreenshotNames();
    console.log(
      `The Brass Menagerie staged: ${ROOMS.length} rooms, ${TOTAL_LIES} lies, ` +
        `${shots.length} screenshots (cover ${shots[0] ?? 'none'}), ` +
        `dossier.json ${dossier.byteLength} bytes -> ${outputDir}`,
    );
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    // buildDossier stops at its first refusal, which is unhelpful when three
    // screenshots are oversized at once. Re-walk the staged trees and list
    // every problem we can find, then exit non-zero without a dossier.
    console.error(explainRefusal(err));
    process.exitCode = 1;
  }
}

// ---------------------------------------------------------------------------
// Refusal diagnostics: an independent re-check of the staged output against
// the same caps, collecting all violations instead of the first one.
// ---------------------------------------------------------------------------

const fmt = (value: number): string => value.toLocaleString('en-US');

function isPlainDirectory(path: string): boolean {
  try {
    return lstatSync(path).isDirectory();
  } catch {
    return false;
  }
}

interface WalkedFile {
  rel: string;
  bytes: number;
}

interface WalkResult {
  entries: number;
  files: WalkedFile[];
  directories: string[];
  problems: string[];
  /** Entry counts grouped by the top-level name under the walked root. */
  perTopLevel: Map<string, number>;
}

/** Depth-first walk of outputDir/game, tallying entries, bytes and oddities. */
function walkGameTree(): WalkResult {
  const root = join(outputDir, 'game');
  const result: WalkResult = {
    entries: 0,
    files: [],
    directories: [],
    problems: [],
    perTopLevel: new Map(),
  };
  const maxPathBytes = CAPS.game_path_max_bytes ?? GAME_PATH_MAX_BYTES;
  const longPaths: string[] = [];

  const visit = (relDir: string): void => {
    const absDir = relDir === '' ? root : join(root, relDir);
    let children;
    try {
      children = readdirSync(absDir, { withFileTypes: true });
    } catch {
      result.problems.push(
        `dossier: game/${relDir === '' ? '' : `${relDir}/`} cannot be read`,
      );
      return;
    }
    // Sorted so a refusal report reads the same on every filesystem.
    children.sort((a, b) => a.name.localeCompare(b.name));
    for (const child of children) {
      const rel = relDir === '' ? child.name : `${relDir}/${child.name}`;
      result.entries += 1;
      const top = rel.split('/')[0]!;
      if (relDir !== '') {
        result.perTopLevel.set(top, (result.perTopLevel.get(top) ?? 0) + 1);
      }
      const pathBytes = Buffer.byteLength(rel);
      if (pathBytes > maxPathBytes) {
        longPaths.push(
          `dossier cap: game/${rel} is a path of ${fmt(pathBytes)} bytes (max ${fmt(maxPathBytes)})`,
        );
      }
      const stat = lstatSync(join(root, rel));
      if (stat.isDirectory()) {
        result.directories.push(rel);
        visit(rel);
      } else if (stat.isFile()) {
        result.files.push({ rel, bytes: stat.size });
      } else {
        result.problems.push(
          `dossier: game/${rel} is a symbolic link or special file (game/ holds plain files and directories only)`,
        );
      }
    }
  };

  visit('');
  result.problems.push(...longPaths.slice(0, 5));
  if (longPaths.length > 5) {
    result.problems.push(
      `dossier cap: ... and ${fmt(longPaths.length - 5)} more paths under game/ over ${fmt(maxPathBytes)} bytes`,
    );
  }
  return result;
}

function gameProblems(): string[] {
  const root = join(outputDir, 'game');
  if (!isPlainDirectory(root)) {
    return [
      'dossier: game/ is missing or not a directory (it is a directory of static files, its index.html at its root)',
    ];
  }
  const walk = walkGameTree();
  const problems = [...walk.problems];

  const maxEntries = CAPS.game_max_files ?? Number.POSITIVE_INFINITY;
  if (walk.entries > maxEntries) {
    const busiest = [...walk.perTopLevel]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([top, count]) => `game/${top}/ (${fmt(count)})`);
    problems.push(
      `dossier cap: game/ has ${fmt(walk.entries)} files and directories (max ${fmt(maxEntries)})` +
        (busiest.length > 0 ? `; the most in ${busiest.join(', ')}` : ''),
    );
  }

  const totalBytes = walk.files.reduce((sum, f) => sum + f.bytes, 0);
  const maxBytes = CAPS.game_max_bytes ?? Number.POSITIVE_INFINITY;
  if (totalBytes > maxBytes) {
    const largest = [...walk.files]
      .sort((a, b) => b.bytes - a.bytes)
      .slice(0, 3)
      .map((f) => `game/${f.rel} (${fmt(f.bytes)} bytes)`);
    problems.push(
      `dossier cap: game/'s files come to ${fmt(totalBytes)} bytes (max ${fmt(maxBytes)}); the largest: ${largest.join(', ')}`,
    );
  }

  const index = walk.files.find((f) => f.rel === 'index.html');
  if (walk.directories.includes('index.html')) {
    problems.push('dossier: game/index.html is a directory, not the page');
  } else if (index === undefined) {
    problems.push(
      "dossier: game/index.html is missing (the page a browser opens, at game's root)",
    );
  } else if (index.bytes > INDEX_HTML_MAX_BYTES) {
    problems.push(
      `dossier cap: game/index.html is ${fmt(index.bytes)} bytes (max ${fmt(INDEX_HTML_MAX_BYTES)})`,
    );
  }
  return problems;
}

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const SHOT_NAME = /^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/;

function looksLikeImage(path: string): boolean {
  const head = Buffer.alloc(8);
  const fd = openSync(path, 'r');
  try {
    readSync(fd, head, 0, 8, 0);
  } finally {
    closeSync(fd);
  }
  const isPng = head.equals(PNG_MAGIC);
  const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
  return isPng || isJpeg;
}

function screenshotProblems(): string[] {
  const dir = join(outputDir, 'screenshots');
  if (!isPlainDirectory(dir)) {
    return [
      'dossier: screenshots/ is missing or not a directory (it holds your PNG or JPEG screenshots, the first by name the cover)',
    ];
  }
  let names: string[];
  try {
    names = readdirSync(dir, { withFileTypes: true })
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
  } catch {
    return ['dossier: screenshots/ cannot be read'];
  }

  const problems: string[] = [];
  const maxShots = Math.min(CAPS.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const maxShotBytes = Math.min(
    CAPS.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES,
    DOSSIER_MAX_BYTES,
  );
  if (names.length === 0) {
    problems.push('dossier: screenshots/ holds no image (the first by name is the cover)');
  }
  if (names.length > maxShots) {
    problems.push(
      `dossier cap: screenshots/ has ${fmt(names.length)} files (max ${fmt(maxShots)}): ${names.join(', ')}`,
    );
  }
  for (const name of names) {
    const path = join(dir, name);
    if (!SHOT_NAME.test(name)) {
      problems.push(
        `dossier: screenshots/${name}: a name is letters, digits and . _ -, 1 to 128 characters, not starting with . or -`,
      );
    }
    const bytes = lstatSync(path).size;
    if (bytes > maxShotBytes) {
      problems.push(
        `dossier cap: screenshots/${name} is ${fmt(bytes)} bytes (max ${fmt(maxShotBytes)})`,
      );
    }
    if (!looksLikeImage(path)) {
      problems.push(
        `dossier: screenshots/${name} is neither a PNG nor a JPEG (screenshots/ holds only the images: keep a file such as shots.json beside it)`,
      );
    }
  }
  return problems;
}

/** Full stderr report for a refused dossier: every problem, then the cause. */
function explainRefusal(err: Error): string {
  let problems: string[] = [];
  try {
    problems = [...gameProblems(), ...screenshotProblems()];
  } catch {
    // Something vanished mid-walk; fall through to buildDossier's own words.
  }
  if (problems.length === 0) {
    return `main.ts: no dossier.json written: ${err.message}`;
  }
  const noun = problems.length === 1 ? '1 reason' : `${problems.length} reasons`;
  return [
    `main.ts: no dossier.json written: buildDossier refuses this entry (${noun}):`,
    ...problems.map((line) => `  ${line}`),
    `(buildDossier stopped at the first it met: ${err.message})`,
  ].join('\n');
}

main();
