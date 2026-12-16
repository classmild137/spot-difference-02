// scenes-bakery-abyss.js — Room V: Bakery Row, Room VI: The Abyssal Tram.
// The two hardest rooms: denser shelves, smaller lies, more of them.

import { W, H, INK, has, sky, grain, circ, ell, rr, rect, poly, line, curve,
         text, cloud, star, sparkle, lantern, cat, jar, awning, windowPane, flower } from './paint.js';

function loaf(c, x, y, s, crust = '#dbb075') {
  ell(c, x, y, 24 * s, 13 * s, crust);
  line(c, x - 12 * s, y - 6 * s, x - 6 * s, y + 2 * s, '#a9713d', 2.4);
  line(c, x - 2 * s, y - 8 * s, x + 4 * s, y, '#a9713d', 2.4);
  line(c, x + 9 * s, y - 6 * s, x + 14 * s, y + 2 * s, '#a9713d', 2.4);
}
function croissant(c, x, y, s) {
  ell(c, x, y, 16 * s, 9 * s, '#e8a04c');
  ell(c, x - 15 * s, y + 3 * s, 8 * s, 6 * s, '#dbb075', INK, 2, 0.5);
  ell(c, x + 15 * s, y + 3 * s, 8 * s, 6 * s, '#dbb075', INK, 2, -0.5);
  line(c, x - 6 * s, y - 7 * s, x - 6 * s, y + 7 * s, '#b96f2a', 2.2);
  line(c, x + 6 * s, y - 7 * s, x + 6 * s, y + 7 * s, '#b96f2a', 2.2);
}

function bakery(c, f) {
  sky(c, '#f9dfae', '#fdeecb', '#f3e3c2');
  cloud(c, 110, 48, 0.8); cloud(c, 470, 40, 0.65, '#fff6e8');
  // row of shopfronts
  rect(c, 16, 108, 180, 296, '#e8a0a0', INK, 3);
  rect(c, 196, 84, 208, 320, '#f7e3b8', INK, 3);
  rect(c, 404, 108, 180, 296, '#a8c6b8', INK, 3);
  poly(c, [[8, 108], [106, 62], [204, 108]], '#8a4a3a');
  poly(c, [[188, 84], [300, 34], [412, 84]], '#7a3a4a');
  poly(c, [[396, 108], [494, 62], [592, 108]], '#3f6b5a');
  // chimneys and their smoke
  rr(c, 150, 52, 24, 40, 2, '#a85a4a'); rr(c, 448, 52, 24, 40, 2, '#a85a4a');
  circ(c, 162, 40, 10, 'rgba(255,255,255,0.85)', null);
  circ(c, 176, 26, 13, 'rgba(255,255,255,0.7)', null);
  if (!has(f, 'smoke')) { circ(c, 460, 40, 10, 'rgba(255,255,255,0.85)', null);
    circ(c, 474, 26, 13, 'rgba(255,255,255,0.7)', null); }      // lie: smoke gone
  // upper windows; one has a cat, one a flower box
  windowPane(c, 44, 132, 52, 64); windowPane(c, 118, 132, 52, 64);
  windowPane(c, 232, 112, 52, 64); windowPane(c, 318, 112, 52, 64);
  windowPane(c, 432, 132, 52, 64); windowPane(c, 506, 132, 52, 64);
  cat(c, 144, 172, 0.72, '#37424c', '#26303a');
  rect(c, 314, 178, 60, 12, '#8a5a2b', INK, 2);
  flower(c, 328, 172, 0.7, '#e87a9c'); flower(c, 344, 168, 0.7, '#ffd873');
  if (!has(f, 'windowflower')) flower(c, 360, 172, 0.7, '#c94f3d'); // lie: flower gone
  // the bakery itself, centre
  awning(c, 206, 204, 188, 36, '#c94f3d', '#fff6e8', 8);
  rr(c, 226, 158, 148, 38, 8, '#5b2d3a');
  text(c, has(f, 'sign') ? 'BAKFRY' : 'BAKERY', 300, 178, 26, '#ffd873'); // lie: sign letter
  // display window full of bread
  rr(c, 216, 252, 168, 104, 6, '#fff1d6', '#5b4632', 4);
  line(c, 216, 304, 384, 304, '#c99a5b', 4);
  loaf(c, 252, 288, 1); loaf(c, 312, 288, 1, '#c99a5b');
  if (!has(f, 'loaf')) loaf(c, 360, 288, 0.8);                   // lie: loaf gone
  croissant(c, 250, 334, 1); croissant(c, 306, 334, 1);
  ell(c, 356, 334, 20, 12, has(f, 'cake') ? '#7fc8d8' : '#e87a9c'); // lie: cake colour
  circ(c, 356, 320, 6, '#c94f3d');
  poly(c, [[216, 356], [300, 252], [330, 252], [250, 356]], 'rgba(255,255,255,0.28)', null);
  // door with a bell and an OPEN card
  rr(c, 420, 252, 62, 152, 6, '#3f6b5a');
  windowPane(c, 432, 266, 38, 52, '#f9dfae', '#2f5245');
  circ(c, 470, 340, 5, '#ffd873');
  rr(c, 434, 330, 34, 20, 3, '#fff6e8');
  text(c, has(f, 'open') ? 'SHUT' : 'OPEN', 451, 341, 11, '#c94f3d'); // lie: card flipped
  // left shop: jars in the window
  awning(c, 26, 222, 160, 30, '#2a6f77', '#fff6e8', 7);
  rr(c, 36, 262, 140, 94, 6, '#eaf4f2', '#5b4632', 4);
  jar(c, 66, 306, 32, 52, '#e87a9c'); jar(c, 108, 300, 34, 64, '#ffd873');
  jar(c, 148, 308, 30, 48, has(f, 'jar') ? '#7fd08c' : '#a87fd0');  // lie: jar colour
  // bicycle leaning by the kerb
  circ(c, 512, 392, 26, null, INK, 4); circ(c, 574, 392, 26, null, INK, 4);
  line(c, 512, 392, 540, 356, '#c94f3d', 4); line(c, 540, 356, 574, 392, '#c94f3d', 4);
  line(c, 512, 392, 548, 392, '#c94f3d', 4); line(c, 540, 356, 536, 392, '#c94f3d', 4);
  line(c, 574, 392, 566, 352, INK, 4); line(c, 556, 350, 576, 350, INK, 4);
  line(c, 532, 350, 548, 350, '#5b4632', 5);
  if (!has(f, 'basket')) {                                       // lie: basket gone
    poly(c, [[556, 358], [586, 358], [580, 380], [562, 380]], '#c99a5b');
    loaf(c, 571, 356, 0.62);
  }
  // pavement, crates, a pigeon
  rect(c, 0, 404, W, 46, '#b8a88e');
  for (let x = 0; x < W; x += 75) line(c, x, 404, x, 450, 'rgba(38,48,58,0.4)', 2);
  rr(c, 28, 368, 48, 38, 3, '#c99a5b'); loaf(c, 52, 364, 0.8);
  if (!has(f, 'pigeon')) {                                       // lie: pigeon gone
    ell(c, 150, 424, 17, 11, '#8a9aa8');
    circ(c, 166, 414, 8, '#5b7a8c');
    poly(c, [[172, 414], [182, 417], [172, 420]], '#e8a04c', null);
    poly(c, [[134, 420], [116, 412], [132, 430]], '#6b7a80');
    line(c, 148, 434, 148, 442, '#c94f3d', 2.4); line(c, 156, 434, 156, 442, '#c94f3d', 2.4);
  }
  lantern(c, 404, 232, 0.62, '#ffb35c');
  grain(c, 6113);
}

function fish(c, x, y, s, body, flip = 1) {
  c.save(); c.translate(x, y); c.scale(flip * s, s);
  ell(c, 0, 0, 22, 11, body);
  poly(c, [[-20, 0], [-36, -12], [-36, 12]], body);
  circ(c, 12, -3, 3, INK, null);
  curve(c, 4, -9, 0, 0, 4, 9, 'rgba(38,48,58,0.5)', 2);
  c.restore();
}
function bubbles(c, x, y, n) {
  for (let i = 0; i < n; i++) circ(c, x + (i % 3) * 9 - 8, y - i * 17, 4 + (i % 3) * 2,
    'rgba(191,227,234,0.35)', 'rgba(255,255,255,0.8)', 1.6);
}

function abyss(c, f) {
  sky(c, '#0d2b45', '#14425e', '#1d5a74');
  // god rays
  for (let i = 0; i < 5; i++)
    poly(c, [[60 + i * 120, 0], [110 + i * 120, 0], [60 + i * 120, 450], [10 + i * 120, 450]],
         'rgba(191,227,234,0.07)', null);
  // the tram: a brass hull with portholes
  rr(c, 70, 128, 460, 196, 92, '#8a5a2b');
  rr(c, 70, 128, 460, 196, 92, null, INK, 3.4);
  rr(c, 86, 144, 428, 64, 30, 'rgba(255,216,115,0.22)', null);
  for (let x = 118; x < 520; x += 46) circ(c, x, 148, 4, '#5b4632', null);
  // portholes with passengers
  const porthole = (x, draw) => {
    circ(c, x, 226, 44, '#bfe3ea', '#5b4632', 7);
    circ(c, x, 226, 44, null, '#ffd873', 2);
    draw(x);
    poly(c, [[x - 30, 258], [x + 6, 192], [x + 20, 192], [x - 14, 258]], 'rgba(255,255,255,0.3)', null);
  };
  porthole(150, (x) => { cat(c, x + 6, 232, 1.05, '#e8a04c', '#b96f2a'); });
  porthole(262, (x) => {                                        // the conductor
    circ(c, x, 216, 21, '#f2c49b');
    poly(c, [[x - 24, 204], [x + 24, 204], [x + 16, 186], [x - 16, 186]], '#2a4a6b');
    rect(c, x - 24, 200, 48, 7, '#ffd873');
    circ(c, x - 8, 218, 3, INK, null); circ(c, x + 8, 218, 3, INK, null);
    curve(c, x - 9, 232, x, 239, x + 9, 232, INK, 2.6);
    ell(c, x, 256, 26, 14, '#2a4a6b');
    if (!has(f, 'badge')) star(c, x + 14, 250, 7);              // lie: badge gone
  });
  porthole(374, (x) => {                                        // a reading octopus
    ell(c, x, 214, 24, 20, '#a87fd0');
    circ(c, x - 9, 212, 3.4, INK, null); circ(c, x + 9, 212, 3.4, INK, null);
    for (let i = 0; i < 4; i++) curve(c, x - 18 + i * 12, 230, x - 24 + i * 14, 246, x - 16 + i * 12, 254, '#a87fd0', 6);
    rr(c, x - 20, 236, 18, 24, 2, has(f, 'book') ? '#ffd873' : '#fff6e8'); // lie: book
    rr(c, x + 2, 236, 18, 24, 2, '#f3e3c2');
    line(c, x, 236, x, 260, INK, 2);
  });
  porthole(474, (x) => {                                        // luggage and a plant
    rr(c, x - 26, 232, 52, 30, 5, has(f, 'case') ? '#2a9d8f' : '#c94f3d'); // lie: case
    line(c, x - 26, 247, x + 26, 247, INK, 2.4);
    rr(c, x - 8, 224, 16, 9, 3, null, INK, 3);
    poly(c, [[x - 12, 214], [x + 12, 214], [x + 8, 232], [x - 8, 232]], '#b85c38');
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.5;
      line(c, x, 214, x + Math.cos(a) * 20, 214 + Math.sin(a) * 20, '#3f7d4e', 4);
    }
  });
  // roof gear: chimney bubbles, headlamp, sign
  rr(c, 268, 92, 34, 42, 8, '#5b4632');
  bubbles(c, 285, 84, has(f, 'bubbles') ? 2 : 5);               // lie: fewer bubbles
  circ(c, 92, 226, 17, has(f, 'lamp') ? '#7fd08c' : '#ffd873', '#5b4632', 5); // lie: headlamp
  poly(c, [[80, 214], [8, 176], [8, 282], [80, 240]], 'rgba(255,216,115,0.28)', null);
  rr(c, 216, 330, 168, 34, 8, '#2a4a6b');
  text(c, has(f, 'sign') ? 'ABYSSAL TRAM 9' : 'ABYSSAL TRAM 6', 300, 348, 19, '#ffd873'); // lie: number
  // wheels on the seabed track
  circ(c, 160, 368, 30, '#37424c'); circ(c, 160, 368, 11, '#b8862e');
  circ(c, 440, 368, 30, '#37424c'); circ(c, 440, 368, 11, '#b8862e');
  rect(c, 0, 398, W, 8, '#5b4632');
  for (let x = 12; x < W; x += 44) rect(c, x, 406, 26, 7, '#7a5230');
  rect(c, 0, 413, W, 37, '#c9b18a');
  // sea life around the tram
  fish(c, 84, 84, 0.9, '#ffb35c');
  fish(c, 512, 66, 0.75, '#ff7d6b', -1);
  if (!has(f, 'fish')) fish(c, 452, 112, 0.6, '#7fd08c', -1);   // lie: fish gone
  fish(c, 140, 352, 0.55, '#7fc8d8');
  // jellyfish
  const jelly = (x, y, col) => {
    c.beginPath(); c.arc(x, y, 20, Math.PI, 0); c.closePath();
    c.fillStyle = col; c.fill(); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke();
    for (let i = 0; i < 4; i++) curve(c, x - 14 + i * 9, y, x - 18 + i * 10, y + 22, x - 12 + i * 9, y + 38, col, 3.4);
    circ(c, x - 6, y - 8, 2.6, INK, null); circ(c, x + 6, y - 8, 2.6, INK, null);
  };
  jelly(552, 168, has(f, 'jelly') ? '#7fc8d8' : '#e87a9c');     // lie: jellyfish
  jelly(44, 300, '#a87fd0');
  // coral and shells on the sand
  const coral = (x, y, col) => {
    line(c, x, y, x, y - 30, col, 7);
    line(c, x, y - 16, x - 16, y - 34, col, 6);
    line(c, x, y - 20, x + 15, y - 40, col, 6);
    circ(c, x, y - 32, 5, col, null); circ(c, x - 17, y - 36, 5, col, null); circ(c, x + 16, y - 42, 5, col, null);
  };
  coral(66, 446, '#ff7d6b');
  if (!has(f, 'coral')) coral(540, 446, '#e87a9c');             // lie: coral gone
  if (!has(f, 'starfish')) star(c, 262, 432, 15, '#ffb35c');    // lie: starfish gone
  ell(c, 356, 436, 16, 9, '#f9dfae');
  curve(c, 344, 436, 356, 426, 368, 436, '#c99a5b', 2.4);
  sparkle(c, 196, 60, 7); sparkle(c, 396, 44, 6);
  grain(c, 2718, 200, 0.04);
}

export const BAKERY = {
  id: 'bakery', name: 'Room V · Bakery Row', level: 'Hard', paint: bakery,
  blurb: 'Nine lies on one street — read the signs twice.',
  diffs: [
    { id: 'smoke', x: 466, y: 34, r: 34, label: 'The right chimney stopped smoking' },
    { id: 'windowflower', x: 360, y: 172, r: 30, label: 'A window-box flower vanished' },
    { id: 'sign', x: 300, y: 178, r: 40, label: 'The sign now reads BAKFRY' },
    { id: 'loaf', x: 360, y: 288, r: 26, label: 'A loaf left the display window' },
    { id: 'cake', x: 356, y: 332, r: 26, label: 'The pink cake turned blue' },
    { id: 'jar', x: 148, y: 308, r: 36, label: 'The purple jar turned green' },
    { id: 'open', x: 451, y: 340, r: 34, label: 'The door card flipped to SHUT' },
    { id: 'basket', x: 571, y: 368, r: 36, label: 'The bicycle basket vanished' },
    { id: 'pigeon', x: 150, y: 422, r: 38, label: 'The pigeon flew off' },
  ],
};

export const ABYSS = {
  id: 'abyss', name: 'Room VI · The Abyssal Tram', level: 'Expert', paint: abyss,
  blurb: 'Ten lies under the sea. The conductor is counting on you.',
  diffs: [
    { id: 'bubbles', x: 285, y: 52, r: 40, label: 'The chimney bubbles thinned out' },
    { id: 'fish', x: 452, y: 112, r: 38, label: 'The little green fish swam away' },
    { id: 'jelly', x: 552, y: 178, r: 42, label: 'The jellyfish changed colour' },
    { id: 'badge', x: 276, y: 250, r: 32, label: 'The conductor lost his star badge' },
    { id: 'case', x: 474, y: 246, r: 42, label: 'The suitcase was repainted teal' },
    { id: 'sign', x: 372, y: 348, r: 30, label: 'The tram changed its number' },
    { id: 'starfish', x: 262, y: 432, r: 34, label: 'The starfish crawled off' },
    { id: 'lamp', x: 92, y: 226, r: 34, label: 'The headlamp turned green' },
    { id: 'book', x: 374, y: 248, r: 36, label: 'The octopus swapped its book' },
    { id: 'coral', x: 540, y: 424, r: 40, label: 'The pink coral vanished' },
  ],
};
