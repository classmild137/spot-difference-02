// verify.mjs — headless proof for The Brass Menagerie via CDP.
// Launches the sandboxed Chromium, runs the in-page pixel-diff selftest
// (?selftest=1), plays a scripted round through the real accuse() rule,
// then captures the four staged screenshots as JPEG.
// Run: node test/verify.mjs
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ENTRY = join(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = spawn('/opt/hatch/bin/hatch-chromium-sandbox', [
  '--headless', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
  '--allow-file-access-from-files', '--remote-debugging-pipe',
  '--window-size=1280,860', 'about:blank',
], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let seq = 0;
const pending = new Map();
let buf = '';
chrome.stdio[4].setEncoding('utf8');
chrome.stdio[4].on('data', (chunk) => {
  buf += chunk;
  let idx;
  while ((idx = buf.indexOf('\0')) >= 0) {
    const raw = buf.slice(0, idx); buf = buf.slice(idx + 1);
    if (!raw.trim()) continue;
    const msg = JSON.parse(raw);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  }
});
const cdpRaw = (method, params = {}, sessionId) => new Promise((resolve) => {
  const id = ++seq;
  pending.set(id, resolve);
  chrome.stdio[3].write(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }) + '\0');
});
const target = await cdpRaw('Target.createTarget', { url: 'about:blank' });
const attach = await cdpRaw('Target.attachToTarget',
  { targetId: target.result.targetId, flatten: true });
const sessionId = attach.result.sessionId;
const cdp = (method, params = {}) => cdpRaw(method, params, sessionId);
async function evaluate(expression) {
  const res = await cdp('Runtime.evaluate',
    { expression, returnByValue: true, awaitPromise: true });
  if (res.result?.exceptionDetails) {
    throw new Error(JSON.stringify(res.result.exceptionDetails).slice(0, 600));
  }
  return res.result?.result?.value;
}
async function goto(url) {
  await cdp('Page.navigate', { url });
  await sleep(1500);
}
await cdp('Page.enable');
await cdp('Runtime.enable');
await cdp('Emulation.setDeviceMetricsOverride',
  { width: 1280, height: 860, deviceScaleFactor: 1, mobile: false });

const base = `file://${ENTRY}/game/index.html`;

// 1) Pixel-diff self-test: every lie changes pixels, nothing else does.
await goto(`${base}?selftest=1`);
const selftest = await evaluate('window.__selftest');
const bad = selftest.filter((r) => !r.ok);
console.log(`SELFTEST ${selftest.length} checks, ${bad.length} failing`);
bad.forEach((r) => console.log('  FAIL', JSON.stringify(r)));
const minPixels = Math.min(...selftest
  .filter((r) => !r.diff.startsWith('(stray')).map((r) => r.changedPixels));
console.log(`SELFTEST smallest lie = ${minPixels} changed pixels`);

// 2) Scripted playthrough through the real rules.
await goto(base);
const play = await evaluate(`(() => {
  const T = window.__menagerie;
  const log = [];
  T.startRoom(T.SCENES[0]);
  T.accuse(20, 430);                       // a miss: -5s, streak reset
  log.push({ afterMiss: T.state.mistakes, time: Math.round(T.state.timeLeft) });
  T.useHint();
  log.push({ hintsLeft: T.state.hintsLeft });
  for (const d of T.SCENES[0].diffs) T.accuse(d.x, d.y);
  log.push({ found: T.state.found.size, over: T.state.over, score: T.state.score });
  T.startRoom(T.SCENES[5]);
  for (const d of T.SCENES[5].diffs.slice(0, 9)) T.accuse(d.x, d.y);
  log.push({ abyssFound: T.state.found.size, playing: T.state.playing });
  return log;
})()`);
console.log('PLAYTHROUGH', JSON.stringify(play));

// 3) Screenshots: real renders of the staged mid-hunt frames.
const shots = [['1-cover.jpg', 'cover'], ['2-market.jpg', 'market'],
               ['3-abyss.jpg', 'abyss'], ['4-win.jpg', 'win']];
await evaluate('localStorage.clear()');
for (const [name, q] of shots) {
  await goto(`${base}?shot=${q}`);
  await sleep(600);
  const res = await cdp('Page.captureScreenshot',
    { format: 'jpeg', quality: 86, captureBeyondViewport: false });
  const out = Buffer.from(res.result.data, 'base64');
  writeFileSync(join(ENTRY, 'screenshots', name), out);
  console.log('SHOT', name, out.length, 'bytes');
}
chrome.kill();
const ok = bad.length === 0 && play[2].over === true && play[3].abyssFound === 9;
console.log(ok ? 'VERIFY PASS' : 'VERIFY FAIL');
process.exit(ok ? 0 : 1);
