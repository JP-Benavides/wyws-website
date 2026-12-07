# Sleep Atlas

An interactive, map-first atlas of sleep around the world. The home screen opens directly to the full-width map, with topic filters and clickable location stories. An optional Play mode adds a geography game: read one fact, place a map pin, and lock in one guess. Get up to 5,000 points per round, then reveal the country and its story. The light/cobalt interface uses locally hosted Space Grotesk and DM Sans.

The optional game opens with a centered Play button over the dimmed map. Play selects one random country-specific fact from a pool of 12. Guesses inside the country receive 5,000 points. Outside, the score is `round(5000 × exp(-distanceKm / 2000))`, using approximate distance to the nearest border on the simplified map. Guesses can move before submission, but lock afterward. After one submitted guess, the map dims and shows the answer, score, and a centered Retry button. Retry starts a fresh single-question game, excluding the immediately previous question. Progress stays in memory and resets on reload.

Explore preserves all 15 location stories and the global climate story. Regional aggregate findings remain in Explore because they do not identify a single country fairly.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

## Verification and production

```sh
npm test
npm run check
npm run build
npm run preview
```

`check` runs JavaScript syntax checks; this vanilla JavaScript project has no configured linter or TypeScript compiler. Production files go to `dist/`, with the `/wyws-website/` deployment base.

## Controls

Tap or click the map to place a pin, drag to pan when zoomed in, and use the zoom buttons. Keyboard: Tab to the map, arrow keys place/move the pin, Shift + arrows make smaller moves, +/− zoom. Tab to Lock in guess to submit. The rules dialog supports Escape.

Design tokens live in `src/styles.css`. Verification screenshots and the check report are in `docs/verification/`. The optional `tests/browser_check.py` check requires Python Playwright and installed Google Chrome.
