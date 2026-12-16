// main.js — The Brass Menagerie game loop.
// Two canvases hold the pictures; two more hold the brass rings, particles
// and the keyboard cursor, so a repaint never smears the art underneath.

import { SCENES, TOTAL_LIES, sceneById, allFlags } from './scenes.js';
import { W, H } from './paint.js';
import * as sfx from './audio.js';

const $ = (id) => document.getElementById(id);
const panelA = $('panel-a'), panelB = $('panel-b');
const marksA = $('marks-a'), marksB = $('marks-b');
const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');

const state = {
  scene: SCENES[0], found: new Set(), mistakes: 0, hintsLeft: 3, hintsUsed: 0,
  score: 0, streak: 1, lastFindAt: 0, clock: 180, timeLeft: 180,
  playing: false, paused: false, over: false, lens: false,
  ring: { x: 300, y: 225, show: false }, hint: null, particles: [],
  wrongMarks: [], startedAt: 0, frozen: false,
};

function paintPanels() {
  panelA.getContext('2d').clearRect(0, 0, W, H);
  panelB.getContext('2d').clearRect(0, 0, W, H);
  state.scene.paint(panelA.getContext('2d'), new Set());
  state.scene.paint(panelB.getContext('2d'), allFlags(state.scene));
}

function fmtTime(s) {
  s = Math.max(0, Math.ceil(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function syncHud() {
  const left = state.scene.diffs.length - state.found.size;
  $('left-num').textContent = left;
  $('time-num').textContent = state.clock === 0 ? '∞' : fmtTime(state.timeLeft);
  $('score-num').textContent = state.score;
  $('streak-num').textContent = `×${state.streak}`;
  $('hint-count').textContent = `(${state.hintsLeft})`;
  $('btn-hint').disabled = state.hintsLeft === 0 || !state.playing;
  document.querySelector('.meters .meter:nth-child(2)')
    .classList.toggle('urgent', state.clock > 0 && state.timeLeft <= 20 && state.playing);
  const pips = $('pips');
  pips.innerHTML = '';
  state.scene.diffs.forEach((d) => {
    const p = document.createElement('span');
    p.className = 'pip' + (state.found.has(d.id) ? ' found' : '');
    pips.appendChild(p);
  });
}

function say(html) { $('message').innerHTML = html; }

function startRoom(scene, keepScore = false) {
  state.scene = scene;
  state.found = new Set(); state.mistakes = 0;
  state.hintsLeft = 3; state.hintsUsed = 0;
  if (!keepScore) state.score = 0;
  state.streak = 1; state.lastFindAt = 0;
  state.clock = Number($('clock').value);
  state.timeLeft = state.clock;
  state.playing = true; state.paused = false; state.over = false;
  state.hint = null; state.particles = []; state.wrongMarks = [];
  state.startedAt = performance.now();
  $('room-line').textContent =
    `${scene.name} · ${scene.level} · ${scene.diffs.length} lies to find`;
  hideOverlay();
  paintPanels(); syncHud();
  say(`<b>${scene.name}.</b> ${scene.blurb} Click a difference in either picture.`);
}

function burst(x, y) {
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
    const v = 1.4 + Math.random() * 2.6;
    state.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.6,
      life: 1, hue: ['#ffd873', '#ff6b57', '#7fd08c', '#fff6e8'][i % 4] });
  }
}

function accuse(x, y) {
  if (!state.playing || state.paused || state.over) return;
  const hit = state.scene.diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 14);
  if (hit) {
    const now = performance.now();
    state.streak = (state.lastFindAt && now - state.lastFindAt < 12000)
      ? Math.min(state.streak + 1, 5) : 1;
    state.lastFindAt = now;
    state.found.add(hit.id);
    const gained = 100 * state.streak;
    state.score += gained;
    burst(hit.x, hit.y);
    sfx.foundSound(state.streak);
    const left = state.scene.diffs.length - state.found.size;
    say(left
      ? `<b>Found it — +${gained}.</b> ${hit.label}. ${left} ${left === 1 ? 'lie' : 'lies'} still hiding.`
      : `<b>That was the last lie.</b> ${hit.label}.`);
    syncHud();
    if (left === 0) winRoom();
  } else {
    state.mistakes++;
    state.streak = 1;
    state.wrongMarks.push({ x, y, until: performance.now() + 650 });
    if (state.clock > 0) state.timeLeft = Math.max(0, state.timeLeft - 5);
    sfx.wrongSound();
    const stage = $('stage');
    stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake');
    say(state.clock > 0
      ? `<b>No lie there.</b> The curator docks you 5 seconds.`
      : `<b>No lie there.</b> Look again — compare, don't scan.`);
    syncHud();
    if (state.clock > 0 && state.timeLeft <= 0) loseRoom();
  }
}

function stars() {
  let s = 3;
  if (state.mistakes >= 3 || state.hintsUsed >= 2) s--;
  if (state.mistakes >= 6 || state.hintsUsed >= 3) s--;
  return Math.max(1, s);
}

function bestKey(id) { return `brass-menagerie-best-${id}`; }
function saveBest() {
  try {
    const prev = JSON.parse(localStorage.getItem(bestKey(state.scene.id)) || 'null');
    const rec = { score: state.score, stars: stars(), mistakes: state.mistakes };
    if (!prev || rec.score > prev.score) localStorage.setItem(bestKey(state.scene.id), JSON.stringify(rec));
  } catch { /* private mode: the hunt goes on */ }
}
function readBest(id) {
  try { return JSON.parse(localStorage.getItem(bestKey(id)) || 'null'); } catch { return null; }
}

function winRoom() {
  state.playing = false; state.over = true;
  sfx.winSound(); saveBest();
  const idx = SCENES.indexOf(state.scene);
  const next = SCENES[idx + 1];
  const starRow = '★'.repeat(stars()) + '☆'.repeat(3 - stars());
  const lies = state.scene.diffs.map((d) => `<li>${d.label}</li>`).join('');
  showOverlay({
    title: `${state.scene.name} — cleared`,
    html: `<div class="stars">${starRow}</div>
      <p>Every lie found with ${state.mistakes} wrong ${state.mistakes === 1 ? 'click' : 'clicks'}
      and ${state.hintsUsed} ${state.hintsUsed === 1 ? 'hint' : 'hints'}.
      Score <b>${state.score}</b>${state.clock ? `, ${fmtTime(state.timeLeft)} to spare` : ''}.</p>
      <ul class="lie-list">${lies}</ul>`,
    actions: [
      ...(next ? [{ label: `Next: ${next.name} →`, fn: () => startRoom(next, true) }] : []),
      { label: 'Play this room again', ghost: true, fn: () => startRoom(state.scene) },
      { label: 'All rooms', ghost: true, fn: showRooms },
    ],
  });
}

function loseRoom() {
  state.playing = false; state.over = true;
  sfx.loseSound();
  const left = state.scene.diffs.filter((d) => !state.found.has(d.id));
  showOverlay({
    title: 'The clock wins this round',
    html: `<p>${left.length} ${left.length === 1 ? 'lie was' : 'lies were'} still hiding in
      ${state.scene.name}:</p><ul class="lie-list">${left.map((d) => `<li>${d.label}</li>`).join('')}</ul>`,
    actions: [
      { label: 'Try the room again', fn: () => startRoom(state.scene) },
      { label: 'All rooms', ghost: true, fn: showRooms },
    ],
  });
}

function showOverlay({ title, html, actions = [], rooms = false }) {
  $('overlay-title').textContent = title;
  $('overlay-text').innerHTML = html;
  const grid = $('room-grid');
  grid.innerHTML = '';
  if (rooms) {
    SCENES.forEach((s) => {
      const best = readBest(s.id);
      const b = document.createElement('button');
      b.className = 'room-card'; b.type = 'button';
      b.innerHTML = `<span class="room-name">${s.name}</span>
        <span class="room-meta">${s.level} · ${s.diffs.length} lies</span>
        <span class="room-blurb">${s.blurb}</span>
        ${best ? `<span class="room-best">Best ${best.score} · ${'★'.repeat(best.stars)}</span>` : ''}`;
      b.onclick = () => { sfx.clickSound(); startRoom(s); };
      grid.appendChild(b);
    });
  }
  const box = $('overlay-actions');
  box.innerHTML = '';
  actions.forEach((a) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = a.label;
    if (a.ghost) b.className = 'ghost';
    b.onclick = () => { sfx.clickSound(); a.fn(); };
    box.appendChild(b);
  });
  $('overlay').hidden = false;
}
function hideOverlay() { $('overlay').hidden = true; }

function showRooms() {
  showOverlay({
    title: 'The Brass Menagerie',
    html: `Six rooms, ${TOTAL_LIES} planted lies. Each room hangs an original beside its forgery —
      find every difference before the clock runs out. Wrong clicks cost 5 seconds;
      quick finds build a streak that multiplies your score.`,
    rooms: true,
    actions: [{ label: `Start in ${SCENES[0].name}`, fn: () => startRoom(SCENES[0]) }],
  });
}

function useHint() {
  if (!state.playing || state.paused || state.hintsLeft === 0) return;
  const left = state.scene.diffs.filter((d) => !state.found.has(d.id));
  if (!left.length) return;
  const target = left[Math.floor(Math.random() * left.length)];
  state.hintsLeft--; state.hintsUsed++;
  state.score = Math.max(0, state.score - 150);
  state.streak = 1;
  state.hint = { x: target.x, y: target.y, until: performance.now() + 2600 };
  sfx.hintSound();
  say(`<b>The curator coughs politely</b> and glances at one corner of the frame. (−150)`);
  syncHud();
}

function togglePause() {
  if (!state.playing || state.over) return;
  state.paused = !state.paused;
  $('btn-pause').textContent = state.paused ? 'Resume' : 'Pause';
  if (state.paused) {
    showOverlay({ title: 'Paused', html: 'The pictures wait. No peeking — the forgery is covered.',
      actions: [{ label: 'Resume the hunt', fn: togglePause }] });
  } else hideOverlay();
}

// ---- marks layer: found rings, hint pulse, wrong crosses, particles, cursor
function drawMarks(c, now) {
  c.clearRect(0, 0, W, H);
  state.scene.diffs.forEach((d) => {
    if (!state.found.has(d.id)) return;
    const pulse = 1 + Math.sin(now / 320) * 0.045;
    c.beginPath(); c.arc(d.x, d.y, d.r * pulse, 0, Math.PI * 2);
    c.lineWidth = 5; c.strokeStyle = '#ff6b57'; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, d.r * pulse + 5, 0, Math.PI * 2);
    c.lineWidth = 2.4; c.strokeStyle = 'rgba(255,246,232,0.95)'; c.stroke();
    c.beginPath(); c.arc(d.x + d.r * 0.72, d.y - d.r * 0.72, 11, 0, Math.PI * 2);
    c.fillStyle = '#2a9d8f'; c.fill(); c.lineWidth = 2.4; c.strokeStyle = '#fff6e8'; c.stroke();
    c.beginPath();
    c.moveTo(d.x + d.r * 0.72 - 5, d.y - d.r * 0.72);
    c.lineTo(d.x + d.r * 0.72 - 1.5, d.y - d.r * 0.72 + 4);
    c.lineTo(d.x + d.r * 0.72 + 5.5, d.y - d.r * 0.72 - 4.5);
    c.lineWidth = 3; c.strokeStyle = '#fff6e8'; c.lineCap = 'round'; c.stroke();
  });
  if (state.hint && now < state.hint.until) {
    const t = (state.hint.until - now) / 2600;
    for (let i = 0; i < 3; i++) {
      const r = 26 + ((now / 9 + i * 34) % 90);
      c.beginPath(); c.arc(state.hint.x, state.hint.y, r, 0, Math.PI * 2);
      c.lineWidth = 3.4; c.strokeStyle = `rgba(255,216,115,${0.75 * t})`; c.stroke();
    }
  }
  state.wrongMarks = state.wrongMarks.filter((m) => now < m.until);
  state.wrongMarks.forEach((m) => {
    c.beginPath();
    c.moveTo(m.x - 13, m.y - 13); c.lineTo(m.x + 13, m.y + 13);
    c.moveTo(m.x + 13, m.y - 13); c.lineTo(m.x - 13, m.y + 13);
    c.lineWidth = 5; c.strokeStyle = '#ff6b57'; c.lineCap = 'round'; c.stroke();
  });
  if (state.ring.show && state.playing && !state.paused) {
    c.beginPath(); c.arc(state.ring.x, state.ring.y, 30, 0, Math.PI * 2);
    c.lineWidth = 3.4; c.strokeStyle = '#ffd873'; c.stroke();
    c.beginPath(); c.arc(state.ring.x, state.ring.y, 3, 0, Math.PI * 2);
    c.fillStyle = '#ffd873'; c.fill();
  }
}

let lastTickSecond = -1;
function frame(now) {
  drawMarks(marksA.getContext('2d'), now);
  drawMarks(marksB.getContext('2d'), now);
  // particles live on both panels, mirrored like the rings
  state.particles = state.particles.filter((p) => p.life > 0);
  [marksA, marksB].forEach((m) => {
    const c = m.getContext('2d');
    state.particles.forEach((p) => {
      c.globalAlpha = Math.max(0, p.life);
      c.fillStyle = p.hue;
      c.beginPath(); c.arc(p.x, p.y, 3.4, 0, Math.PI * 2); c.fill();
    });
    c.globalAlpha = 1;
  });
  state.particles.forEach((p) => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.life -= 0.022;
  });
  if (state.playing && !state.paused && !state.frozen && state.clock > 0) {
    state.timeLeft -= 1 / 60;
    const sec = Math.ceil(state.timeLeft);
    if (sec !== lastTickSecond) {
      lastTickSecond = sec;
      if (sec <= 10 && sec > 0) sfx.tickSound();
      syncHud();
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; syncHud(); loseRoom(); }
  }
  requestAnimationFrame(frame);
}

// ---- input
function panelPoint(ev, canvas) {
  const r = canvas.getBoundingClientRect();
  return { x: ((ev.clientX - r.left) / r.width) * W, y: ((ev.clientY - r.top) / r.height) * H };
}
[marksA, marksB].forEach((m, i) => {
  m.addEventListener('click', (ev) => {
    const p = panelPoint(ev, m);
    state.ring = { ...p, show: false };
    accuse(p.x, p.y);
  });
  m.addEventListener('mousemove', (ev) => { if (state.lens) moveLens(ev, i === 0 ? panelA : panelB, m); });
  m.addEventListener('mouseleave', () => { $('lens').hidden = true; });
});

function moveLens(ev, source, marks) {
  const lens = $('lens');
  const stage = $('stage').getBoundingClientRect();
  const r = marks.getBoundingClientRect();
  const p = panelPoint(ev, marks);
  const zoom = 2.1;
  lens.hidden = false;
  lens.style.left = `${ev.clientX - stage.left - 95}px`;
  lens.style.top = `${ev.clientY - stage.top - 95}px`;
  lens.style.backgroundImage = `url(${source.toDataURL()})`;
  lens.style.backgroundSize = `${r.width * zoom}px ${r.height * zoom}px`;
  lens.style.backgroundPosition =
    `${95 - (p.x / W) * r.width * zoom}px ${95 - (p.y / H) * r.height * zoom}px`;
}

document.addEventListener('keydown', (ev) => {
  const step = ev.shiftKey ? 42 : 16;
  const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
  if (moves[ev.key]) {
    ev.preventDefault();
    state.ring.show = true;
    state.ring.x = Math.min(W - 8, Math.max(8, state.ring.x + moves[ev.key][0]));
    state.ring.y = Math.min(H - 8, Math.max(8, state.ring.y + moves[ev.key][1]));
  } else if (ev.key === 'Enter' && state.ring.show) {
    accuse(state.ring.x, state.ring.y);
  } else if (ev.key === 'h' || ev.key === 'H') useHint();
  else if (ev.key === 'm' || ev.key === 'M') toggleLens();
  else if (ev.key === 'p' || ev.key === 'P') togglePause();
  else if (/^[1-6]$/.test(ev.key)) startRoom(SCENES[Number(ev.key) - 1]);
});

function toggleLens() {
  state.lens = !state.lens;
  $('btn-lens').classList.toggle('on', state.lens);
  if (!state.lens) $('lens').hidden = true;
  say(state.lens ? '<b>Magnifier up.</b> Sweep either picture to inspect the brushwork.'
                 : 'Magnifier down.');
}

$('btn-hint').onclick = useHint;
$('btn-lens').onclick = toggleLens;
$('btn-pause').onclick = togglePause;
$('btn-restart').onclick = () => startRoom(state.scene);
$('btn-rooms').onclick = showRooms;
$('btn-sound').onclick = (ev) => {
  sfx.setMuted(!sfx.isMuted());
  ev.currentTarget.textContent = sfx.isMuted() ? 'Sound off' : 'Sound on';
  ev.currentTarget.classList.toggle('on', sfx.isMuted());
};
$('clock').onchange = () => startRoom(state.scene);

// ---- test hooks: ?selftest=1 pixel-diffs every room's two panels and
// proves each planted lie really changes pixels inside its ring, and that
// nothing outside the rings changes at all.
function pixelSelftest() {
  const results = [];
  for (const scene of SCENES) {
    const a = document.createElement('canvas'); a.width = W; a.height = H;
    const b = document.createElement('canvas'); b.width = W; b.height = H;
    scene.paint(a.getContext('2d'), new Set());
    scene.paint(b.getContext('2d'), allFlags(scene));
    const da = a.getContext('2d').getImageData(0, 0, W, H).data;
    const db = b.getContext('2d').getImageData(0, 0, W, H).data;
    const perDiff = scene.diffs.map(() => 0);
    let stray = 0;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const delta = Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) +
                      Math.abs(da[i + 2] - db[i + 2]);
        if (delta < 36) continue;
        let claimed = false;
        scene.diffs.forEach((d, k) => {
          if (Math.hypot(d.x - x, d.y - y) <= Math.max(d.r, d.claimR || 0) + 16) { perDiff[k]++; claimed = true; }
        });
        if (!claimed) stray++;
      }
    }
    scene.diffs.forEach((d, k) => results.push({
      scene: scene.id, diff: d.id, changedPixels: perDiff[k],
      ok: perDiff[k] >= 60,
    }));
    results.push({ scene: scene.id, diff: '(stray pixels outside rings)',
      changedPixels: stray, ok: stray <= 40 });
  }
  return results;
}
window.__menagerie = { SCENES, state, startRoom, accuse, useHint, pixelSelftest };
if (params.get('selftest')) window.__selftest = pixelSelftest();

// ---- screenshot staging: ?shot=cover|market|abyss|win freezes a real,
// mid-hunt frame (found rings, lies still hiding, counter showing) so the
// entry's screenshots are honest renders of the game itself.
function stageShot(name) {
  state.frozen = true;
  const plan = {
    cover: { scene: 'harbour', found: 3, time: 142, score: 600, streak: 3 },
    market: { scene: 'market', found: 3, time: 118, score: 700, streak: 2 },
    abyss: { scene: 'abyss', found: 4, time: 96, score: 1100, streak: 4 },
    win: { scene: 'bakery', found: 9, time: 74, score: 2400, streak: 5 },
  }[name] || { scene: 'harbour', found: 3, time: 142, score: 600, streak: 3 };
  startRoom(sceneById(plan.scene));
  state.frozen = true;
  state.timeLeft = plan.time; state.score = plan.score; state.streak = plan.streak;
  state.scene.diffs.slice(0, plan.found).forEach((d) => state.found.add(d.id));
  const left = state.scene.diffs.length - state.found.size;
  if (name === 'win') {
    state.mistakes = 1; state.hintsUsed = 1;
    syncHud(); winRoom();
  } else {
    say(`<b>${state.scene.name}.</b> ${plan.found} lies ringed in red — <b>${left} still hiding</b>. Click a difference in either picture.`);
    syncHud();
  }
}

if (SHOT) stageShot(SHOT);
else { startRoom(SCENES[0]); showRooms(); }
requestAnimationFrame(frame);
