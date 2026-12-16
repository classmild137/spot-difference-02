# spot-difference-02

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/classmild137/spot-difference-02/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/classmild137/spot-difference-02/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**The Brass Menagerie** — a spot-the-difference hunt through six hand-painted
rooms. Each room hangs an original beside its forgery: Harbour Dawn, the Night
Market, the Greenhouse, the Observatory, Bakery Row and the Abyssal Tram.
49 planted lies in total, from a seven-lie warm-up to a ten-lie deep dive.
Click a difference in either picture; quick finds build a streak multiplier,
wrong clicks cost 5 seconds, and three curator's hints pulse around a hiding
lie. Relaxed, Curator (3:00) and Blitz (1:30) clocks, a magnifier lens,
keyboard play with a brass ring cursor, synthesised music-box sound, star
ratings and a recap of every lie you caught. Pure static files, no network,
no libraries — every scene is drawn in code on canvas.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Tests: `node test/selftest.mjs` (structure) and `node test/verify.mjs`
(headless pixel-diff proof that every lie changes pixels inside its ring,
a scripted playthrough, and the screenshot capture).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
