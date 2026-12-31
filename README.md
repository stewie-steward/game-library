# Game Library

All the games on one shelf: cover art, a page per game with screenshots, and the art styles side by side.

**Open:** https://stewie-steward.github.io/game-library/

A static page without a build step: `games.js` holds the entries, pictures are in `img/`, the look is in `library.css`.

## Used by the play hub
[play-server](https://github.com/stewie-steward/play-server) downloads this folder at start and shows the games and visuals as tabs of its own page, built by the same `app.js`, `games.js` and `library.css`. A change here reaches the hub with its next restart. `window.LIBRARY` (documented at the top of `app.js`) is the interface; keep it compatible.

## Reviews
Every game page shows our own review, the shelf shows its overall score. These are **in-house reviews: we rate our own games**. The page says so, and it must stay that way; never present them as the opinion of an independent magazine.

| File | Content |
|---|---|
| `reviews/index.json` | `{"schema": "library-reviews-1", "games": {"<game id>": [row, ...]}}`, newest first. Row: `id` (file name without `.json`), `date`, `rules` (rules version or `null`), `overall`, `headline`, `followup` (true if a follow-up file exists) |
| `reviews/<game id>/<date>.json` | one review, schema `game-review-1`, public part only. A second review on the same day is `<date>-2.json` |
| `reviews/<game id>/<date>.followup.json` | optional: what was worked on since that review |

Follow-up file:
```json
{ "schema": "review-followup-1", "game": "col-strat", "review": "2026-12-24", "date": "2026-12-26", "rules": "rules 3",
  "text": "Units now explain themselves.",
  "points": [ { "id": "col-strat-no-sound", "status": "fixed" }, { "id": "col-strat-small-labels", "status": "open" } ] }
```
`points` names every point of the review's `bad` list by its `id`; `status` is `fixed` or `open`. `rules` and `text` may be `null`.

- A published review is not edited. Work on its points goes into the follow-up; the scores change only with a new review, which gets its own file. Older reviews stay readable below the newest one.
- The files are made by a tool, not by hand; it removes everything that is not public and rebuilds the index.
- Without `reviews/index.json` the library still works, only without scores.

## Development

This repository is a mirror: the library is developed elsewhere and published here as full source, so changes made directly here are not kept.

No build step: serve the folder and open it (`python3 -m http.server`).
