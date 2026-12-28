# Art list

All battle art is finished: character and foe strips and every backdrop. To replace a piece, save the new art over it at the **same path**, then bump `CACHE_NAME` in `service-worker.js` (the service worker serves cached files first). The painted map is covered at the end.

## Sprite strips (finished)

One row of 7 frames: 0-1 idle, 2-4 attack, 5-6 hit. Players face right, foes left, feet at y = 364. A replacement with a different cell width or anchor needs its rule in `css/sprites.css` updated.

| File | Cell (px) | Anchor x |
|---|---|---|
| `assets/sprites/merry-pippin.webp` | 460 × 368 | 225 |
| `assets/sprites/merry-pippin-pre-rohan-gondor.webp` | 462 × 368 | 205 |
| `assets/sprites/merry-pippin-isengard.webp` | 325 × 368 | 183 |
| `assets/sprites/three-hunters.webp` | 458 × 368 | 228 |
| `assets/sprites/gandalf.webp` | 447 × 368 | 178 |
| `assets/sprites/gandalf-white.webp` | 366 × 368 | 160 |
| `assets/sprites/witch-king.webp` | 405 × 368 | 249 |
| `assets/sprites/nine-ringwraiths.webp` | 566 × 368 | 265 |
| `assets/sprites/balrog.webp` | 509 × 368 | 267 |
| `assets/sprites/ugluk.webp` | 410 × 368 | 246 |
| `assets/sprites/grishnakh.webp` | 481 × 368 | 331 |
| `assets/sprites/saruman.webp` | 507 × 368 | 291 |
| `assets/sprites/gollum.webp` | 447 × 368 | 320 |
| `assets/sprites/sauron.webp` | 475 × 368 | 241 |
| `assets/sprites/wormtongue.webp` | 354 × 368 | 222 |
| `assets/sprites/king-of-the-dead.webp` | 465 × 368 | 254 |
| `assets/sprites/corsairs.webp` | 468 × 368 | 276 |
| `assets/sprites/mouth-of-sauron.webp` | 382 × 368 | 232 |

`assets/sprites/frodo-sam.webp` and `assets/sprites/black-rider.webp` are sized in `css/styles.css`. Merry & Pippin use the pre-Rohan-Gondor strip in legs 1-3, the Treebeard (Isengard) strip in leg 4 and `merry-pippin.webp` in legs 5-6. Gandalf is the Grey in legs 1-4 and the White in legs 5-8.

## Backdrops

JPEG, 2000 × 1125 (16:9). No transparency.

- Fighters' feet sit 19.5% above the bottom of the window, at 11.5% and 89.3% across, so keep clear ground there.
- The question card covers the middle on wide screens, so put landmarks towards the sides or top.
- The image is cropped to fill the window. Below 900 px wide it becomes a banner anchored near the bottom (`center 80%`).

| Name | File | Used in (journey: legs) |
|---|---|---|
| Weathertop at night, ruined watchtower | `assets/backdrops/weathertop.jpg` | Frodo & Sam: 2 |
| Rivendell valley, waterfalls | `assets/backdrops/rivendell.jpg` | Frodo & Sam: 3 |
| Halls and bridge of Moria | `assets/backdrops/moria.jpg` | Frodo & Sam: 4; Gandalf: 3 |
| Amon Hen, ruins on the wooded hill | `assets/backdrops/amon-hen.jpg` | Frodo & Sam: 5; Merry & Pippin: 1; Aragorn, Legolas & Gimli: 1 |
| Open grassland of Rohan | `assets/backdrops/rohan-plains.jpg` | Merry & Pippin: 2; Aragorn, Legolas & Gimli: 2 |
| Deep in Fangorn Forest | `assets/backdrops/fangorn.jpg` | Merry & Pippin: 3; Aragorn, Legolas & Gimli: 3; Gandalf: 5 |
| Orthanc and the ring of Isengard | `assets/backdrops/isengard.jpg` | Merry & Pippin: 4; Gandalf: 1, 6 |
| Summit of Orthanc, night sky | `assets/backdrops/orthanc-pinnacle.jpg` | Gandalf: 2 |
| Helm's Deep, the Deeping Wall | `assets/backdrops/helms-deep.jpg` | Frodo & Sam: 6; Aragorn, Legolas & Gimli: 4 |
| Snow peak of Zirakzigil | `assets/backdrops/zirakzigil.jpg` | Gandalf: 4 |
| The Dead Marshes | `assets/backdrops/dead-marshes.jpg` | Frodo & Sam: 7 |
| Minas Tirith, the White City | `assets/backdrops/minas-tirith.jpg` | Frodo & Sam: 8; Aragorn, Legolas & Gimli: 8; Gandalf: 7 |
| Pelennor Fields, city behind | `assets/backdrops/pelennor.jpg` | Merry & Pippin: 5; Aragorn, Legolas & Gimli: 6 |
| Paths of the Dead, green ghost light | `assets/backdrops/paths-of-dead.jpg` | Aragorn, Legolas & Gimli: 5 |
| The Black Gate | `assets/backdrops/black-gate.jpg` | Aragorn, Legolas & Gimli: 7; Gandalf: 8 |
| Mount Doom | `assets/backdrops/mount-doom.jpg` | Frodo & Sam: 9 |
| The Shire and the Old Forest | `assets/backdrops/shire.jpg` | Frodo & Sam: 1; Merry & Pippin: 6 |

## Painted map for the other journeys

Merry & Pippin, the Three Hunters and Gandalf still use the hand-inked map. The painting (`assets/maps/middle-earth.webp`, 1344 × 756) already exists, so no new map art is required. Each journey needs, in `js/data.js`:

1. `illustratedMap: { image: "middle-earth", traveler: "<sprite name>" }` on the journey.
2. Every leg's `mapPoint` re-measured in the painting's pixels. The current values are for the hand-inked map.
3. A `mapRoad` (the bends from the previous stop) on every leg after the first. Legs that stay in one place still need at least one point.

The traveler is the journey's player strip: frame 0 is shown, and `js/illustrated-map.js` assumes 595 × 368 cells. The new player strips are narrower, so that file needs to use each strip's own cell width first. The test for the small-screen close-up in `tests/illustrated-map.test.js` covers only Frodo & Sam and should be widened too.
