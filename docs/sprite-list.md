# Art still to be created

Every file below currently holds a labelled placeholder. To replace one, save the real art over it at the **same path**, then bump `CACHE_NAME` in `service-worker.js` so installed copies pick it up (the service worker serves cached files first).

That is 3 player strips, 12 foe strips and 16 backdrops. The painted map is covered at the end.

## Sprite strips

Format, the same as the two finished strips:

- WebP with transparency, one row of **7 equal frames**, no gaps.
- Frames 0-1 idle, 2-4 attack (wind-up, slash, follow-through), 5-6 hit.
- Player groups face **right**, foes face **left**.
- Cell height 368 px, feet on one ground line 4 px above the bottom (y = 364).
- The anchor is the point that stays put between frames, roughly mid-stance.
- All fighters are drawn at the same on-screen height, so draw relative size inside the cell (a hobbit is shorter than the Balrog).

Another cell width or height displays undistorted with no code change. An anchor away from the horizontal middle needs one `translateX` rule in `css/sprites.css`: -(anchor x / cell width).

### Player groups (595 × 368 cells)

| Name | File | Used in (journey: legs) | Strip size (px) | Anchor in cell (x, y) | Notes |
|---|---|---|---|---|---|
| Merry & Pippin | `assets/sprites/merry-pippin.webp` | Merry & Pippin: 1, 2, 3, 4, 5, 6 | 4165 × 368 | 297.5, 364 | Two hobbits, short swords |
| Aragorn, Legolas & Gimli | `assets/sprites/three-hunters.webp` | Aragorn, Legolas & Gimli: 1, 2, 3, 4, 5, 6, 7, 8 | 4165 × 368 | 297.5, 364 | Sword, bow and axe |
| Gandalf | `assets/sprites/gandalf.webp` | Gandalf: 1, 2, 3, 4, 5, 6, 7, 8 | 4165 × 368 | 297.5, 364 | Staff and sword |

Optional: Gandalf is the Grey in legs 1-4 and the White in legs 5-8. One strip covers both today; a second look would need a new file (say `gandalf-white.webp`), its name in those legs' `scene.player`, a rule in `css/sprites.css` and a line in `service-worker.js`.

### Foes (440 × 368 cells)

| Name | File | Used in (journey: legs) | Strip size (px) | Anchor in cell (x, y) | Notes |
|---|---|---|---|---|---|
| Witch-king of Angmar | `assets/sprites/witch-king.webp` | Frodo & Sam: 2, 8; Merry & Pippin: 5; Gandalf: 7 | 3080 × 368 | 220, 364 | Crowned, hooded |
| The Nine Ringwraiths | `assets/sprites/nine-ringwraiths.webp` | Frodo & Sam: 3 | 3080 × 368 | 220, 364 | A group of wraiths |
| Durin's Bane (Balrog) | `assets/sprites/balrog.webp` | Frodo & Sam: 4; Gandalf: 3, 4 | 3080 × 368 | 220, 364 | Fills the cell; wings, horns, fire whip |
| Uglúk | `assets/sprites/ugluk.webp` | Frodo & Sam: 5; Merry & Pippin: 1; Aragorn, Legolas & Gimli: 1 | 3080 × 368 | 220, 364 | Large Uruk-hai |
| Grishnákh | `assets/sprites/grishnakh.webp` | Merry & Pippin: 2; Aragorn, Legolas & Gimli: 2 | 3080 × 368 | 220, 364 | Squat Mordor orc |
| Saruman the White | `assets/sprites/saruman.webp` | Frodo & Sam: 6; Merry & Pippin: 3, 4; Aragorn, Legolas & Gimli: 3, 4; Gandalf: 1, 5 | 3080 × 368 | 220, 364 | White robe, staff |
| Gollum | `assets/sprites/gollum.webp` | Frodo & Sam: 7 | 3080 × 368 | 220, 364 | Small and crouched: leave the cell mostly empty above |
| Sauron | `assets/sprites/sauron.webp` | Frodo & Sam: 9; Aragorn, Legolas & Gimli: 8; Gandalf: 8 | 3080 × 368 | 220, 364 | Armoured, fills the cell height |
| Gríma Wormtongue | `assets/sprites/wormtongue.webp` | Merry & Pippin: 6; Gandalf: 6 | 3080 × 368 | 220, 364 | Stooped, dagger |
| King of the Dead | `assets/sprites/king-of-the-dead.webp` | Aragorn, Legolas & Gimli: 5 | 3080 × 368 | 220, 364 | Pale green ghost king |
| Corsairs of Umbar | `assets/sprites/corsairs.webp` | Aragorn, Legolas & Gimli: 6 | 3080 × 368 | 220, 364 | Pair of raiders |
| Mouth of Sauron | `assets/sprites/mouth-of-sauron.webp` | Aragorn, Legolas & Gimli: 7 | 3080 × 368 | 220, 364 | Helmed emissary |

### Already finished

- `assets/sprites/frodo-sam.webp` (Frodo & Sam, all legs; 4165 × 368, anchor 250)
- `assets/sprites/black-rider.webp` (Frodo & Sam leg 1 and Gandalf leg 2; 2905 × 368, anchor 230)

Gandalf leg 2's "Nazgûl (scouting below)" reuses the Black Rider.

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

Already finished: `assets/backdrops/shire.jpg` (Frodo & Sam leg 1, Merry & Pippin leg 6).

## Painted map for the other journeys

Merry & Pippin, the Three Hunters and Gandalf still use the hand-inked map. The painting (`assets/maps/middle-earth.webp`, 1344 × 756) already exists, so no new map art is required. Each journey needs, in `js/data.js`:

1. `illustratedMap: { image: "middle-earth", traveler: "<sprite name>" }` on the journey.
2. Every leg's `mapPoint` re-measured in the painting's pixels. The current values are for the hand-inked map.
3. A `mapRoad` (the bends from the previous stop) on every leg after the first. Legs that stay in one place still need at least one point.

The traveler is the journey's player strip: frame 0 is shown, and `js/illustrated-map.js` assumes 595 × 368 cells. Keep the player strips at that size, or that file needs a change. The test for the small-screen close-up in `tests/illustrated-map.test.js` covers only Frodo & Sam and should be widened too.
