// scenes-harbour-market.js — Room I: Harbour Dawn, Room II: The Night Market.
// Each painter draws the same picture twice; panel B carries the flag set,
// and every flag is one planted lie listed in the scene's differences.

import { W, H, INK, has, sky, grain, circ, ell, rr, rect, poly, line, curve,
         text, cloud, star, gull, lantern, cat, jar, bunting, awning } from './paint.js';

function harbour(c, f) {
  sky(c, '#f7c873', '#f9dfae', '#bfe0dd');
  // sun and its short dawn rays
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(c, 500 + Math.cos(a) * 44, 82 + Math.sin(a) * 44,
            500 + Math.cos(a) * 56, 82 + Math.sin(a) * 56, '#e08a3c', 4);
  }
  circ(c, 500, 82, 38, '#ffd873');
  cloud(c, 250, 64, 1.0); cloud(c, 392, 118, 0.75, '#fff1d6'); cloud(c, 96, 44, 0.65);
  gull(c, 300, 96, 1); gull(c, 344, 74, 0.8);
  if (has(f, 'gull')) gull(c, 398, 150, 0.95);            // lie: a third gull
  // far headland
  poly(c, [[330, 292], [452, 238], [600, 272], [600, 306], [330, 306]], '#7fae9b');
  poly(c, [[452, 238], [512, 252], [470, 292], [420, 292]], '#67937f', null);
  // sea
  rect(c, 0, 300, W, 150, '#3d8b96');
  for (let i = 0; i < 26; i++) {
    const x = (i * 67) % 580 + 8, y = 314 + ((i * 41) % 118);
    curve(c, x, y, x + 12, y - 5, x + 26, y, 'rgba(255,246,220,0.55)', 2.4);
  }
  // sun path on the water
  for (let i = 0; i < 7; i++) rect(c, 470 + (i % 3) * 16, 312 + i * 17, 46 - i * 3, 5, 'rgba(255,216,115,0.65)');
  // lighthouse on its rock
  poly(c, [[52, 330], [88, 292], [162, 292], [196, 330], [196, 356], [52, 356]], '#6b7a80');
  poly(c, [[96, 296], [104, 132], [140, 132], [150, 296]], '#fff6e8');
  poly(c, [[100, 238], [103, 196], [141, 196], [144, 238]], '#c94f3d', null);
  poly(c, [[105, 164], [107, 132], [137, 132], [139, 164]], '#c94f3d', null);
  line(c, 96, 296, 104, 132, INK, 2.6); line(c, 150, 296, 140, 132, INK, 2.6);
  rr(c, 92, 116, 60, 18, 4, '#37424c');
  rr(c, 104, 88, 36, 30, 3, has(f, 'lamp') ? '#37424c' : '#ffe9a8');   // lie: lamp out
  line(c, 122, 88, 122, 118, INK, 2.4);
  poly(c, [[98, 88], [122, 62], [146, 88]], '#37424c');
  line(c, 122, 62, 122, 34, INK, 3);
  poly(c, [[122, 34], [154, 42], [122, 52]], has(f, 'flag') ? '#2a9d8f' : '#c94f3d'); // lie: flag
  rr(c, 113, 252, 18, 26, 8, '#5b4632');
  circ(c, 122, 216, 8, '#bfe3ea');
  // fishing boat, centre
  line(c, 318, 196, 318, 316, '#5b4632', 5);
  poly(c, [[324, 204], [324, 300], [392, 300]], '#fff6e8');
  if (!has(f, 'sail')) poly(c, [[324, 248], [324, 276], [362, 276], [346, 248]], '#e8a04c', null); // lie: stripe gone
  poly(c, [[312, 214], [312, 300], [258, 300]], '#f3e3c2');
  poly(c, [[238, 314], [410, 314], [384, 348], [264, 348]], '#8a5a2b');
  rect(c, 238, 306, 172, 10, '#a9713d', INK, 2);
  circ(c, 300, 330, 9, '#fff6e8'); circ(c, 300, 330, 4.5, '#c94f3d', null);
  circ(c, 348, 330, 9, '#fff6e8'); circ(c, 348, 330, 4.5, '#2a9d8f', null);
  bunting(c, 150, 128, 318, 200, 34, ['#c94f3d', '#ffd873', '#2a9d8f', '#e8a04c'], 8);
  // small boat, right
  poly(c, [[452, 356], [548, 356], [530, 380], [468, 380]], '#2a6f77');
  line(c, 500, 356, 500, 308, '#5b4632', 4);
  poly(c, [[506, 314], [506, 350], [540, 350]], '#f9dfae');
  // buoy
  poly(c, [[430, 398], [446, 372], [462, 398]], has(f, 'buoy') ? '#ffd873' : '#c94f3d'); // lie: buoy
  rect(c, 428, 398, 36, 7, '#37424c');
  ell(c, 446, 412, 30, 5, 'rgba(255,246,220,0.5)', null);
  // dock foreground
  rect(c, 0, 404, W, 46, '#7a5230');
  for (let x = 0; x < W; x += 60) line(c, x, 404, x, 450, 'rgba(38,48,58,0.55)', 2.4);
  line(c, 0, 404, W, 404, INK, 3);
  // crates with a painted mark
  rr(c, 40, 356, 52, 48, 3, '#c99a5b'); rr(c, 52, 320, 44, 38, 3, '#dbb075');
  line(c, 40, 380, 92, 380, 'rgba(38,48,58,0.5)', 2);
  if (has(f, 'crate')) circ(c, 74, 338, 10, '#2a6f77'); else star(c, 74, 338, 12, '#c94f3d'); // lie: mark
  // barrels and rope
  rr(c, 150, 368, 34, 38, 8, '#a9713d'); rr(c, 188, 374, 30, 32, 8, '#8a5a2b');
  line(c, 150, 380, 184, 380, INK, 2.2); line(c, 150, 394, 184, 394, INK, 2.2);
  ell(c, 262, 424, 30, 9, null, '#d9c39a', 4);
  ell(c, 262, 424, 18, 5, null, '#d9c39a', 3.4);
  cat(c, 356, 402, 0.85, '#5b6b7a', '#37424c');
  // harbour lantern post
  line(c, 556, 404, 556, 318, '#37424c', 5);
  curve(c, 556, 318, 540, 306, 528, 314, '#37424c', 4);
  lantern(c, 528, 344, 0.95, has(f, 'lantern') ? '#7fd08c' : '#ffb35c');  // lie: lantern
  grain(c, 1207);
}

function market(c, f) {
  sky(c, '#1d2440', '#2c3560', '#4a3a5e');
  for (let i = 0; i < 60; i++) {
    const x = (i * 89) % 590 + 5, y = (i * 53) % 170 + 8;
    circ(c, x, y, i % 5 === 0 ? 2.2 : 1.3, 'rgba(255,246,220,0.9)', null);
  }
  // moon
  circ(c, 524, 62, 30, '#f9e7b8');
  if (has(f, 'moon')) circ(c, 540, 52, 26, '#232b4c', null);   // lie: crescent
  circ(c, 514, 54, 5, 'rgba(210,180,120,0.6)', null);
  circ(c, 532, 74, 4, 'rgba(210,180,120,0.6)', null);
  // rooftops
  poly(c, [[0, 150], [70, 104], [150, 150]], '#171d33');
  poly(c, [[120, 150], [230, 92], [340, 150]], '#1a2140');
  poly(c, [[330, 150], [450, 98], [600, 150]], '#171d33');
  rect(c, 0, 148, W, 302, '#33294a');
  [[36, 118], [196, 108], [404, 116], [548, 124]].forEach(([x, y]) => rr(c, x, y, 20, 26, 2, '#ffd873'));
  // string lights
  const bulb = (x, y, col) => { circ(c, x, y, 6, col); circ(c, x - 2, y - 2, 2, '#fff6e8', null); };
  curve(c, 0, 66, 300, 150, 600, 58, 'rgba(255,246,220,0.7)', 2);
  const cols = ['#ffb35c', '#ff7d6b', '#7fd08c', '#7fc8d8', '#ffd873'];
  for (let i = 0; i < 13; i++) {
    const t = (i + 0.5) / 13;
    const x = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 300 + t * t * 600;
    const y = (1 - t) * (1 - t) * 66 + 2 * (1 - t) * t * 150 + t * t * 58;
    if (has(f, 'bulb') && i === 9) continue;                    // lie: bulb missing
    bulb(x, y + 8, cols[i % cols.length]);
  }
  // hanging sign
  line(c, 300, 118, 300, 140, INK, 3);
  rr(c, 202, 140, 196, 40, 8, '#5b2d3a');
  text(c, 'NIGHT MARKET', 300, 161, 20, '#ffd873');
  star(c, 220, 160, 8); star(c, 380, 160, 8);
  if (has(f, 'sign')) circ(c, 380, 160, 8, '#7fc8d8');          // lie: sign star
  // three stalls
  const stall = (x, a, b, stripes) => {
    rect(c, x, 252, 164, 150, '#4a3560', INK, 2.6);
    line(c, x + 8, 252, x + 8, 402, '#8a5a2b', 6);
    line(c, x + 156, 252, x + 156, 402, '#8a5a2b', 6);
    awning(c, x - 8, 208, 180, 34, a, b, stripes);
    rect(c, x - 4, 330, 172, 14, '#8a5a2b', INK, 2.4);
  };
  stall(18, '#c94f3d', '#fff1d6', 7);
  stall(218, has(f, 'awning') ? '#2a6f77' : '#7a4a8c', '#ffd873', 7); // lie: awning
  stall(418, '#2a9d8f', '#fff1d6', 7);
  // left stall: spice jars
  jar(c, 52, 306, 30, 44, '#e8a04c'); jar(c, 92, 300, 34, 56, '#c94f3d');
  if (!has(f, 'jar')) jar(c, 134, 308, 28, 40, '#7fd08c');      // lie: jar gone
  jar(c, 62, 384, 36, 34, '#7fc8d8'); jar(c, 112, 388, 30, 28, '#ffd873');
  ell(c, 148, 392, 22, 12, '#8a5a2b'); circ(c, 140, 384, 8, '#ff7d6b'); circ(c, 154, 382, 8, '#ffb35c');
  // centre stall: lanterns for sale
  lantern(c, 258, 292, 0.95, '#ff7d6b');
  lantern(c, 300, 282, 1.1, has(f, 'lantern') ? '#7fc8d8' : '#ffb35c'); // lie: lantern
  lantern(c, 344, 292, 0.95, '#c94f3d');
  rr(c, 244, 356, 112, 40, 6, '#5b2d3a');
  text(c, 'LANTERNS', 300, 377, 17, '#ffd873');
  // right stall: fruit and bread
  ell(c, 458, 318, 34, 14, '#8a5a2b');
  circ(c, 440, 306, 11, has(f, 'fruit') ? '#7fd08c' : '#ff7d6b'); // lie: fruit
  circ(c, 462, 300, 11, '#ffb35c'); circ(c, 482, 307, 11, '#c94f3d');
  ell(c, 536, 314, 30, 13, '#dbb075'); ell(c, 536, 300, 26, 12, '#c99a5b');
  line(c, 522, 296, 530, 304, '#8a5a2b', 2.4); line(c, 538, 294, 546, 302, '#8a5a2b', 2.4);
  jar(c, 462, 382, 32, 38, '#e8a04c'); jar(c, 510, 386, 28, 32, '#7a4a8c');
  // ground, rug, cat with a bell
  rect(c, 0, 402, W, 48, '#241c38');
  poly(c, [[190, 450], [240, 408], [380, 408], [430, 450]], '#7a2d3a');
  poly(c, [[228, 450], [262, 416], [358, 416], [392, 450]], '#a03d4a', null);
  cat(c, 300, 408, 0.95, '#e8a04c', '#b96f2a');
  if (!has(f, 'bell')) { circ(c, 282, 414, 6, '#ffd873'); }    // lie: bell gone
  lantern(c, 84, 428, 0.7, '#ffb35c'); lantern(c, 524, 428, 0.7, '#ff7d6b');
  grain(c, 7331, 200, 0.04);
}

export const HARBOUR = {
  id: 'harbour', name: 'Room I · Harbour Dawn', level: 'Warm-up', paint: harbour,
  blurb: 'First light, one lighthouse, and seven small lies in the rigging.',
  diffs: [
    { id: 'flag', x: 138, y: 43, r: 30, label: 'The lighthouse flag changed colour' },
    { id: 'lamp', x: 122, y: 103, r: 30, label: 'The lighthouse lamp went out' },
    { id: 'gull', x: 398, y: 150, r: 34, label: 'A third gull joined the dawn patrol' },
    { id: 'sail', x: 340, y: 262, r: 38, label: 'The sail lost its orange stripe' },
    { id: 'buoy', x: 446, y: 386, r: 32, label: 'The buoy was repainted yellow' },
    { id: 'crate', x: 74, y: 338, r: 32, label: 'The crate mark became a porthole' },
    { id: 'lantern', x: 528, y: 344, r: 34, label: 'The harbour lantern turned green' },
  ],
};

export const MARKET = {
  id: 'market', name: 'Room II · The Night Market', level: 'Easy', paint: market,
  blurb: 'Lanterns, spice jars and a cat who may or may not be wearing his bell.',
  diffs: [
    { id: 'moon', x: 528, y: 60, r: 38, label: 'The full moon slimmed to a crescent' },
    { id: 'bulb', x: 442, y: 102, r: 32, label: 'One string-light bulb vanished' },
    { id: 'sign', x: 380, y: 160, r: 28, label: 'A sign star became a blue dot' },
    { id: 'awning', x: 300, y: 222, r: 30, claimR: 98, label: 'The middle awning changed colour' },
    { id: 'jar', x: 134, y: 306, r: 34, label: 'The green spice jar is missing' },
    { id: 'lantern', x: 300, y: 286, r: 30, label: 'The big lantern turned blue' },
    { id: 'fruit', x: 440, y: 304, r: 32, label: 'One fruit ripened backwards to green' },
    { id: 'bell', x: 282, y: 414, r: 30, label: 'The cat lost his bell' },
  ],
};
