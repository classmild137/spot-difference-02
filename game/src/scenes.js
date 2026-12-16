// scenes.js — the menagerie's six rooms, in the order a visitor walks them.
// 49 planted lies in total, from a seven-lie warm-up to a ten-lie deep dive.

import { HARBOUR, MARKET } from './scenes-harbour-market.js';
import { GREENHOUSE, OBSERVATORY } from './scenes-glass-stars.js';
import { BAKERY, ABYSS } from './scenes-bakery-abyss.js';

export const SCENES = [HARBOUR, MARKET, GREENHOUSE, OBSERVATORY, BAKERY, ABYSS];

export const TOTAL_LIES = SCENES.reduce((n, s) => n + s.diffs.length, 0);

export function sceneById(id) {
  return SCENES.find((s) => s.id === id) || SCENES[0];
}

// The flag set panel B is painted with: every lie in the room, switched on.
export function allFlags(scene) {
  return new Set(scene.diffs.map((d) => d.id));
}
