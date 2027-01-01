# The Red Book Road

A Lord of the Rings trivia crawl across Middle-earth during the War of the Ring, playable
as one of four character groups, each walking its own road with its own legs, enemies, and
questions: Frodo & Sam (Bag End to Mount Doom), Merry & Pippin (Amon Hen to the Scouring of
the Shire), Aragorn, Legolas & Gimli (Balin's Tomb to the Black Gate), and Gandalf (his own
captivity at Isengard to the Grey Havens).

## Project structure

```
red-book-road/
├── index.html            Thin HTML shell — links styles.css, loads the scripts in order
├── manifest.json          Web app manifest (PWA installability)
├── service-worker.js     Offline app-shell cache
├── css/
│   ├── styles.css         All styling (pixel-art design system; reusable classes are
│   │                       listed at the top of the file)
│   └── sprites.css        Sizing and stance anchors for the battle sprite strips
├── js/
│   ├── game-engine.js     Sim layer: state machine, hearts, damage, leg/question flow,
│   │                       and the buildRunRecord/isNewBestRun helpers used to summarize
│   │                       and compare ended runs. Zero DOM references — unit tested
│   │                       independently.
│   ├── best-run.js         Per-character-group "best run" persistence (highest score to
│   │                       date, with its streak/leg/right-wrong stats). Storage is
│   │                       injected rather than reaching for window.localStorage
│   │                       directly, so it's unit-testable with a plain fake.
│   ├── settings.js         Remembers the "Questions" setting, with storage injected
│   │                       as for best-run.js.
│   ├── data.js             Content: window.LOTR_DATA.JOURNEYS, keyed by character group
│   │                       (FrodoSam, MerryPippin, ThreeHunters, Gandalf). Each journey is
│   │                       self-contained — its own questions, per-leg enemy/map/flavor
│   │                       metadata, label, icon, blurb, and victory and defeat endings —
│   │                       kept separate from code, per the "data separate from logic" rule.
│   ├── icons.js            Inline SVG builders for the hearts, the wax-seal enemy and
│   │                       group emblems, and the Frodo and Sam solo portraits.
│   ├── illustrated-map.js   The painted map and its animated pixel-art trail, used by every
│   │                       journey. Roads
│   │                       between stops come from each leg's `mapRoad`. Small screens
│   │                       zoom in on the current leg.
│   ├── battle-scene.js      The illustrated battle stage (backdrop + animated fighters),
│   │                       shown on legs whose metadata in data.js has a `scene`.
│   └── app.js               Render/controller layer: builds one GameEngine per character
│                             group at boot, DOM rendering, the question timer, the
│                             exit-to-menu/continue flow, and PWA install wiring.
├── docs/
│   └── sprite-list.md      Every backdrop, sprite and ending picture the game uses
├── art/sprite-sheets/      Source character sheets (not loaded by the game)
├── assets/
│   ├── backdrops/          Painted battle backdrops
│   ├── endings/            Victory films with their stills, and defeat pictures
│   ├── maps/               Painted journey maps
│   └── sprites/            Generated animation strips (see scripts/make_sprites.py)
├── icons/                  Generated PWA icons (see scripts/make_icons.py)
├── scripts/
│   ├── make_sprites.py     Cuts the source sheets into evenly spaced animation strips
│   └── make_icons.py       Regenerates the icon PNGs (original art, no external assets)
└── tests/
    ├── game-engine.test.js  node:test unit tests for the sim layer
    ├── best-run.test.js      node:test unit tests for best-run persistence (fake storage)
    ├── questions.test.js     node:test checks on the question data and the source filter
    ├── settings.test.js      node:test unit tests for the stored setting (fake storage)
    ├── illustrated-map.test.js  node:test unit tests for the trail and the painted map's route data
    ├── battle-art.test.js   node:test checks that every leg's battle art exists, is precached,
    │                         sized in CSS and listed in docs/sprite-list.md
    ├── endings.test.js       node:test checks that every journey has both endings and that
    │                         their pictures exist, are precached and are listed
    └── smoke-test.js         jsdom-driven end-to-end smoke test across the real files
```

Scripts are loaded as plain `<script>` tags (no ES modules) and each attaches
its exports to its own `window.LOTR_*` namespace. This is deliberate: ES
modules — and `fetch()` of local JSON — are blocked by CORS when a page is
opened directly via `file://`, so this keeps the project runnable both by
double-clicking `index.html` locally *and* when properly hosted.

## Questions and settings

Every question in `js/data.js` has a `source`:

- `"book"`: true of Tolkien's book.
- `"movie"`: true of Peter Jackson's films, some only of the extended editions.
- `"both"`: true of the book and the films.

**Settings** on the main menu has one choice, **Questions**, remembered between visits:

| Choice | Questions asked |
|---|---|
| Book only | `book` and `both` |
| Movie only | `movie` and `both` |
| Both (default) | all of them |

It applies to journeys started afterwards. Every leg is walked in every mode, and needs at least
8 questions in each, the most one fight can use.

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
node --test tests/*.test.js
```

`game-engine.test.js` covers the state machine (every transition,
invalid-state fail-fasts, the constructor's characterKey requirement), the
half-heart/whole-heart damage math, the leg-grouping helper, the scoring
system (speed points, streak bonus, leg-clear bonus), the
buildRunRecord/isNewBestRun best-run helpers, and the question-pool-exhaustion
edge case. `best-run.test.js` covers the best-run persistence layer (save/
load, per-character isolation, corrupt-data and storage-failure handling)
against a fake in-memory storage.

There's also an end-to-end smoke test that boots the real files (game
engine, data, icons, maps, app) in a jsdom environment and drives the UI —
character select, question answering, exit/resume, and "Start Anew" onto a
different character group:

```
npm install jsdom   # one-time, if not already installed
node tests/smoke-test.js
```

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

## Adding illustrated battle art to a leg

1. Put the character sheet in `art/sprite-sheets/`, describe its frames in
   `scripts/make_sprites.py`, and run it (`pip install pillow numpy scipy` first). Frame
   order is always 2 idle, 3 attack, hit, stagger, down.
2. Add a `.sprite-<name>` rule in `css/sprites.css` with the cell's aspect ratio and anchor,
   and list the file in `docs/sprite-list.md`.
3. Put the backdrop in `assets/backdrops/` as a `.jpg`.
4. Add `scene: { backdrop, player, enemy }` to the leg's metadata in `js/data.js`, and
   list the new files in `service-worker.js` (bumping `CACHE_NAME`). If only one of the
   group fights there, also give the leg `fighter: { name, icon }`.

## Endings

Each journey ends on its own victory or defeat screen: a still picture with a slow zoom and a
few lines of story, then the results. The results appear after a short pause, or at once on a
tap, click or key press. With reduced motion the picture, story and results show together.

The content is `endings.victory` and `endings.defeat` on the journey in `js/data.js`, each with a
`picture` (a file name in `assets/endings/`, without `.jpg`), a `heading` and `text`. A new
picture also goes in `service-worker.js` (bumping `CACHE_NAME`) and `docs/sprite-list.md`.

## Regenerating icons

```
pip install pillow
python3 scripts/make_icons.py
```

Produces `icons/icon-192.png`, `icons/icon-512.png`, and
`icons/icon-maskable-512.png` — all original vector-drawn art (a wax-seal
medallion echoing the in-game ring motif), no external or copyrighted
imagery.
