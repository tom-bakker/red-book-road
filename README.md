# The Red Book Road

A Lord of the Rings trivia crawl from the Shire to Mount Doom, playable as Frodo or Sam.

## Project structure

```
red-book-road/
├── index.html            Thin HTML shell — links styles.css, loads the scripts in order
├── manifest.json          Web app manifest (PWA installability)
├── service-worker.js     Offline app-shell cache
├── css/
│   └── styles.css         All styling (parchment/wax-seal design system)
├── js/
│   ├── game-engine.js     Sim layer: state machine, hearts, damage, leg/question flow.
│   │                       Zero DOM references — unit tested independently.
│   ├── data.js             Content: the questions, per-leg enemy/map/flavor metadata,
│   │                       character metadata. Kept separate from code, per the
│   │                       "data separate from logic" rule.
│   ├── icons.js            Inline SVG builders for the wax-seal emblems and the two
│   │                       character portraits.
│   ├── map.js               Waypoint layout + the hand-inked route map SVG builder.
│   └── app.js               Render/controller layer: DOM rendering, the question timer,
│                             the exit-to-menu/continue flow, and PWA install wiring.
├── icons/                  Generated PWA icons (see scripts/make_icons.py)
├── scripts/
│   └── make_icons.py       Regenerates the icon PNGs (original art, no external assets)
└── tests/
    └── game-engine.test.js  node:test unit tests for the sim layer
```

Scripts are loaded as plain `<script>` tags (no ES modules) and each attaches
its exports to its own `window.LOTR_*` namespace. This is deliberate: ES
modules — and `fetch()` of local JSON — are blocked by CORS when a page is
opened directly via `file://`, so this keeps the project runnable both by
double-clicking `index.html` locally *and* when properly hosted.

## Running it

**Locally, no server:** just open `index.html` in a browser. Everything
works except the service worker and "Install" prompt (see below).

**Locally, with a server** (recommended, and required to test PWA install):

```
npx serve .
# or: python3 -m http.server 8080
```

then open the printed `http://localhost:...` URL.

## Running the tests

```
node --test tests/game-engine.test.js
```

14 cases covering the state machine (every transition, invalid-state
fail-fasts), the half-heart/whole-heart damage math, the leg-grouping
helper, and the question-pool-exhaustion edge case.

## Installing as a PWA

Chrome/Edge only offer the install prompt when three things are all true:
the page is served over **HTTPS** (or `http://localhost` for local testing),
the manifest is valid, and the service worker has registered successfully.
None of that is possible from a `file://` double-click, and it will **not**
install from inside a chat preview — those aren't top-level HTTPS origins,
so the browser has no installable context to hook into.

To actually get the install prompt:

1. Host the folder somewhere over HTTPS — GitHub Pages, Netlify, Vercel, or
   any static host all work with zero configuration changes.
2. Open the hosted URL in Chrome or Edge (desktop or Android).
3. You'll see an "Install" banner at the top of the main menu (this is our
   own button, wired to the browser's `beforeinstallprompt` event, rather
   than relying on the browser's own — easy to miss — install icon).
4. iOS Safari never fires `beforeinstallprompt`; there, installing is via
   the Share sheet → "Add to Home Screen", which works once hosted over
   HTTPS but won't show our in-app banner (Apple doesn't expose the event to
   the page).

Once installed, the service worker (`service-worker.js`) precaches the app
shell so the game keeps working offline.

## Regenerating icons

```
pip install pillow
python3 scripts/make_icons.py
```

Produces `icons/icon-192.png`, `icons/icon-512.png`, and
`icons/icon-maskable-512.png` — all original vector-drawn art (a wax-seal
medallion echoing the in-game ring motif), no external or copyrighted
imagery.
