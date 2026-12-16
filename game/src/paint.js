// paint.js — shared brushwork for The Brass Menagerie.
// Every scene is drawn from these primitives so both panels share one hand:
// flat gouache shapes, a dark ink outline, and a little paper grain.
// Panel coordinates are always 600 x 450.

export const W = 600;
export const H = 450;
export const INK = '#26303a';

export function has(flags, id) { return flags.has(id); }

export function sky(c, top, mid, bot) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}

export function grain(c, seed, n = 260, alpha = 0.05) {
  let s = seed >>> 0;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  c.save();
  for (let i = 0; i < n; i++) {
    c.fillStyle = rnd() > 0.5 ? `rgba(255,250,235,${alpha})` : `rgba(20,26,34,${alpha})`;
    c.fillRect(rnd() * W, rnd() * H, 1.6, 1.6);
  }
  c.restore();
}

export function circ(c, x, y, r, fill, stroke = INK, lw = 2.4) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(); }
}

export function ell(c, x, y, rx, ry, fill, stroke = INK, lw = 2.4, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(); }
}

export function rr(c, x, y, w, h, r, fill, stroke = INK, lw = 2.4) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(); }
}

export function rect(c, x, y, w, h, fill, stroke = null, lw = 2.4) {
  if (fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
  if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.strokeRect(x, y, w, h); }
}

export function poly(c, pts, fill, stroke = INK, lw = 2.4) {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(); }
}

export function line(c, x1, y1, x2, y2, stroke = INK, lw = 2.6) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.lineWidth = lw; c.strokeStyle = stroke; c.lineCap = 'round'; c.stroke();
}

export function curve(c, x1, y1, cx, cy, x2, y2, stroke = INK, lw = 2.6) {
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2);
  c.lineWidth = lw; c.strokeStyle = stroke; c.lineCap = 'round'; c.stroke();
}

export function text(c, str, x, y, size, fill, align = 'center', weight = 700, family = 'Georgia, serif') {
  c.fillStyle = fill;
  c.font = `${weight} ${size}px ${family}`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

export function cloud(c, x, y, s, fill = '#fff6e8') {
  ell(c, x, y, 34 * s, 15 * s, fill, null);
  ell(c, x - 24 * s, y + 5 * s, 24 * s, 12 * s, fill, null);
  ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, fill, null);
  ell(c, x + 2 * s, y - 10 * s, 22 * s, 13 * s, fill, null);
}

export function star(c, x, y, r, fill = '#ffd873') {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.45 : r;
    pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
  }
  poly(c, pts, fill, INK, 1.6);
}

export function sparkle(c, x, y, r, fill = '#ffe9a8') {
  poly(c, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
           [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]],
       fill, null);
}

export function gull(c, x, y, s = 1, stroke = INK) {
  curve(c, x - 13 * s, y, x - 5 * s, y - 8 * s, x, y, stroke, 2.4);
  curve(c, x, y, x + 5 * s, y - 8 * s, x + 13 * s, y, stroke, 2.4);
}

export function lantern(c, x, y, s, body, glow = true) {
  if (glow) {
    const g = c.createRadialGradient(x, y, 2, x, y, 44 * s);
    g.addColorStop(0, 'rgba(255,205,110,0.55)'); g.addColorStop(1, 'rgba(255,205,110,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, 44 * s, 0, Math.PI * 2); c.fill();
  }
  line(c, x, y - 30 * s, x, y - 15 * s, INK, 2);
  ell(c, x, y, 15 * s, 17 * s, body);
  curve(c, x - 15 * s, y, x, y + 6 * s, x + 15 * s, y, 'rgba(38,48,58,0.45)', 1.6);
  curve(c, x - 15 * s, y - 8 * s, x, y - 2 * s, x + 15 * s, y - 8 * s, 'rgba(38,48,58,0.45)', 1.6);
  rr(c, x - 6 * s, y - 19 * s, 12 * s, 5 * s, 2, '#8a5a2b');
  line(c, x, y + 17 * s, x, y + 25 * s, '#c94f3d', 2.4);
  circ(c, x, y + 28 * s, 3 * s, '#c94f3d', null);
}

export function leaf(c, x, y, s, angle, fill = '#3f7d4e') {
  c.save(); c.translate(x, y); c.rotate(angle);
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(10 * s, -9 * s, 26 * s, 0);
  c.quadraticCurveTo(10 * s, 9 * s, 0, 0);
  c.fillStyle = fill; c.fill();
  c.lineWidth = 1.8; c.strokeStyle = INK; c.stroke();
  line(c, 2 * s, 0, 23 * s, 0, 'rgba(38,48,58,0.5)', 1.4);
  c.restore();
}

export function flower(c, x, y, s, petal, centre = '#ffd873') {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ell(c, x + Math.cos(a) * 8 * s, y + Math.sin(a) * 8 * s, 7 * s, 5 * s, petal, INK, 1.6, a);
  }
  circ(c, x, y, 5 * s, centre, INK, 1.6);
}

export function cat(c, x, y, s, fur = '#e8a04c', stripe = '#b96f2a') {
  ell(c, x, y + 14 * s, 20 * s, 13 * s, fur);                       // body
  circ(c, x - 14 * s, y - 2 * s, 12 * s, fur);                      // head
  poly(c, [[x - 24 * s, y - 10 * s], [x - 22 * s, y - 22 * s], [x - 14 * s, y - 13 * s]], fur);
  poly(c, [[x - 10 * s, y - 13 * s], [x - 4 * s, y - 22 * s], [x - 2 * s, y - 10 * s]], fur);
  curve(c, x + 18 * s, y + 16 * s, x + 34 * s, y + 4 * s, x + 28 * s, y - 12 * s, fur, 6 * s);
  curve(c, x + 18 * s, y + 16 * s, x + 34 * s, y + 4 * s, x + 28 * s, y - 12 * s, INK, 1.4);
  circ(c, x - 18 * s, y - 3 * s, 1.9 * s, INK, null);
  circ(c, x - 9 * s, y - 3 * s, 1.9 * s, INK, null);
  curve(c, x - 16 * s, y + 3 * s, x - 13 * s, y + 5 * s, x - 11 * s, y + 3 * s, INK, 1.6);
  for (let i = 0; i < 3; i++) line(c, x + (2 + i * 7) * s, y + 4 * s, x + (2 + i * 7) * s, y + 12 * s, stripe, 2.6 * s);
}

export function jar(c, x, y, w, h, body, lid = '#8a5a2b') {
  rr(c, x - w / 2, y - h / 2, w, h, 6, body);
  rr(c, x - w / 2 - 2, y - h / 2 - 7, w + 4, 9, 3, lid);
  rect(c, x - w / 2 + 4, y - h / 2 + 8, 5, h - 18, 'rgba(255,255,255,0.35)');
}

export function book(c, x, y, w, h, cover) {
  rr(c, x, y, w, h, 2, cover);
  rect(c, x + 3, y + 4, w - 6, 3, 'rgba(255,246,220,0.8)');
  rect(c, x + 3, y + h - 8, w - 6, 3, 'rgba(255,246,220,0.8)');
}

export function bunting(c, x1, y1, x2, y2, sag, colours, count = 9, skip = -1) {
  curve(c, x1, y1, (x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2, INK, 2);
  for (let i = 0; i < count; i++) {
    if (i === skip) continue;
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(c, [[x - 11, y], [x + 11, y], [x, y + 24]], colours[i % colours.length], INK, 1.8);
  }
}

export function awning(c, x, y, w, h, a, b, stripes = 7) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    const col = i % 2 ? b : a;
    poly(c, [[x + i * sw, y], [x + (i + 1) * sw, y],
             [x + (i + 1) * sw + 6, y + h], [x + i * sw + 6, y + h]], col, INK, 1.8);
    c.beginPath();
    c.arc(x + i * sw + sw / 2 + 6, y + h, sw / 2, 0, Math.PI);
    c.fillStyle = col; c.fill(); c.lineWidth = 1.8; c.strokeStyle = INK; c.stroke();
  }
}

export function windowPane(c, x, y, w, h, glass = '#bfe3ea', frame = '#5b4632') {
  rr(c, x, y, w, h, 4, glass, frame, 4);
  line(c, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(c, x, y + h / 2, x + w, y + h / 2, frame, 3);
  poly(c, [[x + 6, y + h - 8], [x + w * 0.45, y + 8], [x + w * 0.62, y + 8], [x + 24, y + h - 8]],
       'rgba(255,255,255,0.35)', null);
}
