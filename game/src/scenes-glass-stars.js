// scenes-glass-stars.js — Room III: The Greenhouse, Room IV: The Observatory.
// Glass, leaves and brass: the lies here hide in patterns and small instruments.

import { W, H, INK, has, sky, grain, circ, ell, rr, rect, poly, line, curve,
         text, star, sparkle, leaf, flower, jar, book } from './paint.js';

function pot(c, x, y, s, body = '#b85c38') {
  poly(c, [[x - 20 * s, y], [x + 20 * s, y], [x + 15 * s, y + 30 * s], [x - 15 * s, y + 30 * s]], body);
  rr(c, x - 23 * s, y - 7 * s, 46 * s, 10 * s, 3, '#9c4a2c');
}
function plant(c, x, y, s, tone = '#3f7d4e') {
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    leaf(c, x, y, s * (1 - Math.abs(i - 3) * 0.1), a, i % 2 ? tone : '#57a05e');
  }
}

function greenhouse(c, f) {
  sky(c, '#cfe8d8', '#e8f3d8', '#f7ecc8');
  // glasshouse frame
  poly(c, [[30, 150], [300, 36], [570, 150]], 'rgba(191,227,234,0.55)', '#3f6b5a', 5);
  rect(c, 30, 150, 540, 300, 'rgba(191,227,234,0.35)');
  line(c, 30, 150, 30, 450, '#3f6b5a', 6); line(c, 570, 150, 570, 450, '#3f6b5a', 6);
  for (const x of [120, 210, 390, 480]) line(c, x, 150 - Math.abs(300 - x) * 0.0, x, 450, 'rgba(63,107,90,0.75)', 3.4);
  line(c, 30, 262, 570, 262, 'rgba(63,107,90,0.75)', 3.4);
  line(c, 165, 93, 165, 150, 'rgba(63,107,90,0.75)', 3.4);
  line(c, 435, 93, 435, 150, 'rgba(63,107,90,0.75)', 3.4);
  circ(c, 300, 96, 30, 'rgba(255,216,115,0.9)', '#3f6b5a', 3.4);
  line(c, 270, 96, 330, 96, '#3f6b5a', 3); line(c, 300, 66, 300, 126, '#3f6b5a', 3);
  // hanging baskets
  const basket = (x, y, blooms, col) => {
    line(c, x, 150, x, y - 16, INK, 2);
    poly(c, [[x - 30, y], [x + 30, y], [x + 18, y + 24], [x - 18, y + 24]], '#8a5a2b');
    for (let i = 0; i < blooms; i++) flower(c, x - 22 + i * 15, y - 8 - (i % 2) * 7, 0.72, col);
    leaf(c, x - 26, y + 4, 0.8, 2.6); leaf(c, x + 26, y + 4, 0.8, 0.5);
  };
  basket(120, 196, 4, '#e87a9c');
  basket(480, 196, has(f, 'blooms') ? 3 : 4, '#a87fd0');        // lie: a bloom fewer
  // shelves of pots
  const shelf = (y) => { rect(c, 44, y, 512, 10, '#7a5230', INK, 2.4);
    line(c, 70, y + 10, 70, y + 34, '#5b4632', 5); line(c, 530, y + 10, 530, y + 34, '#5b4632', 5); };
  shelf(316); shelf(412);
  plant(c, 96, 282, 1.15); pot(c, 96, 284, 1);
  plant(c, 176, 288, 0.9, '#2f6b4f'); pot(c, 176, 290, 0.85, '#2a6f77');
  flower(c, 176, 252, 1.0, has(f, 'flower') ? '#7fc8d8' : '#e87a9c'); // lie: flower
  plant(c, 262, 280, 1.25); pot(c, 262, 282, 1.05);
  if (!has(f, 'mushroom')) {                                    // lie: mushroom gone
    rr(c, 330, 296, 10, 18, 4, '#f3e3c2');
    c.beginPath(); c.arc(335, 296, 17, Math.PI, 0); c.closePath();
    c.fillStyle = '#c94f3d'; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
    circ(c, 328, 288, 3.4, '#fff6e8', null); circ(c, 343, 290, 2.6, '#fff6e8', null);
  }
  plant(c, 410, 286, 1.0, '#57a05e'); pot(c, 410, 288, 0.9, '#7a4a8c');
  plant(c, 500, 278, 1.2); pot(c, 500, 280, 1);
  flower(c, 500, 240, 0.95, '#ffd873', '#e87a9c');
  // lower shelf: tools, jars, a watering can
  jar(c, 84, 384, 34, 44, '#bfe3ea'); jar(c, 128, 390, 28, 34, '#f9dfae');
  // watering can
  rr(c, 196, 368, 52, 38, 8, has(f, 'can') ? '#c94f3d' : '#2a9d8f');  // lie: can colour
  poly(c, [[248, 378], [282, 356], [290, 364], [252, 392]], '#237a6e');
  circ(c, 288, 358, 8, '#237a6e');
  curve(c, 196, 376, 176, 362, 196, 352, '#237a6e', 5);
  line(c, 214, 368, 214, 356, '#237a6e', 5); line(c, 214, 356, 238, 356, '#237a6e', 5);
  plant(c, 352, 380, 0.95); pot(c, 352, 382, 0.9);
  book(c, 414, 372, 16, 40, '#7a2d3a'); book(c, 432, 366, 16, 46, '#2a6f77');
  book(c, 450, 374, 16, 38, has(f, 'book') ? '#e8a04c' : '#3f7d4e');   // lie: book spine
  // butterfly
  const bx = 398, by = 146;
  ell(c, bx - 14, by - 8, 15, 9, has(f, 'butterfly') ? '#7fc8d8' : '#e87a9c', INK, 2, -0.6); // lie: wings
  ell(c, bx + 14, by - 8, 15, 9, has(f, 'butterfly') ? '#7fc8d8' : '#e87a9c', INK, 2, 0.6);
  ell(c, bx - 11, by + 8, 11, 7, '#a87fd0', INK, 2, 0.6);
  ell(c, bx + 11, by + 8, 11, 7, '#a87fd0', INK, 2, -0.6);
  ell(c, bx, by, 4, 14, INK, null);
  curve(c, bx, by - 12, bx - 10, by - 24, bx - 16, by - 26, INK, 2);
  curve(c, bx, by - 12, bx + 10, by - 24, bx + 16, by - 26, INK, 2);
  // a bee doing its rounds
  if (!has(f, 'bee')) {                                         // lie: bee gone
    ell(c, 306, 186, 13, 9, '#ffd873');
    line(c, 302, 178, 302, 194, INK, 4); line(c, 311, 179, 311, 193, INK, 4);
    ell(c, 300, 172, 10, 5, 'rgba(255,255,255,0.85)', INK, 1.6, -0.5);
    ell(c, 314, 172, 10, 5, 'rgba(255,255,255,0.85)', INK, 1.6, 0.5);
    curve(c, 262, 206, 282, 196, 292, 190, 'rgba(38,48,58,0.5)', 2);
  }
  // snail on the path of tiles
  rect(c, 0, 424, W, 26, '#c9b18a');
  for (let x = 0; x < W; x += 75) line(c, x, 424, x, 450, 'rgba(38,48,58,0.4)', 2);
  if (!has(f, 'snail')) {                                       // lie: snail gone
    ell(c, 140, 438, 22, 8, '#a8c69a');
    circ(c, 132, 430, 13, '#e8a04c');
    c.beginPath(); c.arc(132, 430, 8, 0, Math.PI * 2); c.lineWidth = 2.4; c.strokeStyle = '#b96f2a'; c.stroke();
    c.beginPath(); c.arc(132, 430, 3.6, 0, Math.PI * 2); c.stroke();
    line(c, 156, 434, 164, 422, INK, 2.2); circ(c, 165, 421, 3, INK, null);
  }
  grain(c, 4451);
}

function observatory(c, f) {
  sky(c, '#141b38', '#232c56', '#3a3568');
  for (let i = 0; i < 90; i++) {
    const x = (i * 71) % 592 + 4, y = (i * 47) % 300 + 6;
    if (i % 9 === 0) sparkle(c, x, y, 6); else circ(c, x, y, 1.5, 'rgba(255,246,220,0.9)', null);
  }
  // ringed planet through the open dome
  circ(c, 452, 96, 34, '#e8b07a');
  ell(c, 452, 96, 58, 15, null, '#ffd873', 6, -0.32);
  curve(c, 424, 84, 452, 96, 482, 82, 'rgba(185,111,42,0.8)', 5);
  if (!has(f, 'moonlet')) circ(c, 540, 52, 11, '#bfe3ea');      // lie: moonlet gone
  // dome
  c.beginPath(); c.arc(210, 268, 178, Math.PI, 0); c.closePath();
  c.fillStyle = '#4a5a74'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  for (let i = 1; i < 5; i++) {
    c.beginPath(); c.arc(210, 268, 178 - i * 34, Math.PI, 0);
    c.lineWidth = 2; c.strokeStyle = 'rgba(20,27,56,0.55)'; c.stroke();
  }
  poly(c, [[330, 116], [392, 84], [404, 104], [348, 142]], '#141b38'); // dome slit
  rect(c, 32, 268, 356, 182, '#5b4632', INK, 3);
  for (let y = 292; y < 450; y += 30) line(c, 32, y, 388, y, 'rgba(38,48,58,0.45)', 2.2);
  // telescope aimed through the slit
  c.save(); c.translate(258, 300); c.rotate(0.62);
  rr(c, -14, -118, 30, 128, 10, '#b8862e');
  rr(c, -18, -132, 38, 22, 6, has(f, 'lens') ? '#7fd08c' : '#7fc8d8'); // lie: lens
  rr(c, -10, 2, 22, 26, 6, '#8a5a2b');
  c.restore();
  line(c, 258, 312, 216, 402, '#37424c', 7);
  line(c, 258, 312, 302, 402, '#37424c', 7);
  line(c, 258, 312, 258, 404, '#37424c', 6);
  circ(c, 258, 308, 13, '#8a5a2b');
  // star chart on the wall
  rr(c, 56, 292, 96, 76, 4, '#f3e3c2');
  const pts = [[70, 344], [92, 318], [112, 334], [128, 306], [142, 326]];
  for (let i = 0; i < pts.length - 1; i++) line(c, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], '#7a4a8c', 2);
  pts.forEach(([x, y]) => star(c, x, y, 6, '#e8a04c'));
  if (has(f, 'chart')) star(c, 84, 356, 7, '#c94f3d');          // lie: extra star
  text(c, 'CHART 7', 104, 358, 12, '#5b4632');
  // orrery on a table
  rect(c, 420, 368, 150, 12, '#7a5230', INK, 2.4);
  line(c, 436, 380, 436, 438, '#5b4632', 6); line(c, 554, 380, 554, 438, '#5b4632', 6);
  circ(c, 495, 316, 17, '#ffd873');
  ell(c, 495, 316, 62, 20, null, 'rgba(255,216,115,0.75)', 2.4);
  ell(c, 495, 316, 40, 13, null, 'rgba(255,216,115,0.6)', 2);
  circ(c, 552, 308, has(f, 'planet') ? 13 : 8, '#7fc8d8');      // lie: planet grew
  circ(c, 460, 326, 6, '#ff7d6b');
  line(c, 495, 333, 495, 368, '#b8862e', 5);
  // desk clutter: books, candle, globe
  book(c, 56, 398, 15, 40, '#7a2d3a'); book(c, 73, 392, 15, 46, '#2a6f77');
  book(c, 90, 400, 15, 38, '#3f7d4e');
  if (!has(f, 'candle')) {                                      // lie: candle out
    rr(c, 138, 404, 12, 30, 3, '#fff6e8');
    ell(c, 144, 394, 6, 10, '#ffb35c', null);
    ell(c, 144, 396, 3, 5, '#ffd873', null);
  }
  circ(c, 186, 410, 24, '#7fc8d8');
  poly(c, [[168, 398], [186, 390], [196, 404], [180, 414], [166, 410]], '#57a05e', null);
  poly(c, [[188, 424], [204, 418], [202, 432], [190, 434]], '#57a05e', null);
  line(c, 186, 434, 186, 444, '#8a5a2b', 5);
  // comet
  if (!has(f, 'comet')) {                                       // lie: comet gone
    circ(c, 96, 70, 9, '#fff6e8', null);
    poly(c, [[90, 64], [34, 30], [52, 52], [88, 78]], 'rgba(127,200,216,0.75)', null);
  }
  // cat asleep on the rug (astronomer's assistant)
  ell(c, 330, 428, 52, 13, '#7a2d3a');
  ell(c, 330, 420, 30, 13, '#5b6b7a');
  circ(c, 306, 414, 12, '#5b6b7a');
  poly(c, [[297, 406], [299, 395], [306, 403]], '#5b6b7a');
  curve(c, 356, 422, 378, 414, 374, 402, '#5b6b7a', 6);
  text(c, 'z', 292, 392, 16, '#bfe3ea'); text(c, 'z', 282, 378, 12, '#bfe3ea');
  if (has(f, 'zzz')) text(c, 'Z', 268, 360, 20, '#ffd873');     // lie: louder snore
  grain(c, 9021, 200, 0.04);
}

export const GREENHOUSE = {
  id: 'greenhouse', name: 'Room III · The Greenhouse', level: 'Medium', paint: greenhouse,
  blurb: 'Eight lies among the leaves — check the baskets, the tools and the snail.',
  diffs: [
    { id: 'blooms', x: 480, y: 188, r: 40, label: 'The right basket lost a bloom' },
    { id: 'flower', x: 176, y: 252, r: 30, label: 'The pink flower turned blue' },
    { id: 'mushroom', x: 335, y: 298, r: 34, label: 'The toadstool vanished from the shelf' },
    { id: 'butterfly', x: 398, y: 146, r: 36, label: 'The butterfly changed its wings' },
    { id: 'can', x: 222, y: 386, r: 42, label: 'The watering can was repainted red' },
    { id: 'book', x: 458, y: 392, r: 32, label: 'One book spine changed colour' },
    { id: 'snail', x: 140, y: 432, r: 36, label: 'The snail crept away' },
    { id: 'bee', x: 306, y: 186, r: 36, label: 'The bee finished its rounds' },
  ],
};

export const OBSERVATORY = {
  id: 'observatory', name: 'Room IV · The Observatory', level: 'Medium', paint: observatory,
  blurb: 'A ringed planet, a brass telescope, and lies written in the stars.',
  diffs: [
    { id: 'moonlet', x: 540, y: 52, r: 30, label: 'The little moonlet disappeared' },
    { id: 'comet', x: 72, y: 56, r: 42, label: 'The comet streaked away' },
    { id: 'lens', x: 332, y: 212, r: 36, label: 'The telescope lens turned green' },
    { id: 'chart', x: 88, y: 344, r: 40, label: 'An extra star appeared on the chart' },
    { id: 'planet', x: 552, y: 308, r: 34, label: 'The orrery planet grew' },
    { id: 'candle', x: 144, y: 408, r: 34, label: 'The candle went out' },
    { id: 'zzz', x: 282, y: 378, r: 36, label: 'The cat snores louder now' },
  ],
};
