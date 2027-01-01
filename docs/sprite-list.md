# Art list

Battle art is finished, and so are the victory films. The defeat pictures show the right scenes but are stand-ins until final ones arrive. To replace a piece, save the new art over it at the **same path**, then bump `CACHE_NAME` in `service-worker.js` (the service worker serves cached files first). The painted map is covered at the end.

## Sprite strips (finished)

One row of 8 frames: 0-1 idle, 2-4 attack, 5 hit, 6 stagger, 7 down. A hit plays 5-6; the blow that empties the hearts plays 5-7 and holds on 7. Three sheets lack a frame and repeat one instead: the Black Rider and `merry-pippin.webp` have no fallen pose, and Gandalf the White has no separate hit. The cave troll holds one idle pose, because its second one swaps how the hammer is held. Players face right, foes left, feet at y = 364. A replacement with a different cell width or anchor needs its rule in `css/sprites.css` updated.

| File | Cell (px) | Anchor x |
|---|---|---|
| `assets/sprites/frodo.webp` (Frodo & Sam: 5, Frodo alone) | 422 × 368 | 160 |
| `assets/sprites/sam.webp` (Frodo & Sam: 8, Sam alone) | 372 × 368 | 137 |
| `assets/sprites/merry-pippin.webp` | 456 × 368 | 223 |
| `assets/sprites/merry-pippin-pre-rohan-gondor.webp` | 452 × 368 | 200 |
| `assets/sprites/merry-pippin-isengard.webp` | 294 × 368 | 147 |
| `assets/sprites/three-hunters.webp` | 432 × 368 | 215 |
| `assets/sprites/gandalf.webp` | 465 × 368 | 207 |
| `assets/sprites/gandalf-white.webp` | 357 × 368 | 158 |
| `assets/sprites/witch-king.webp` | 465 × 368 | 253 |
| `assets/sprites/nine-ringwraiths.webp` | 517 × 368 | 250 |
| `assets/sprites/balrog.webp` | 478 × 368 | 250 |
| `assets/sprites/ugluk.webp` | 442 × 368 | 242 |
| `assets/sprites/uruk-band.webp` (two Uruk-hai) | 505 × 368 | 325 |
| `assets/sprites/cave-troll.webp` | 367 × 368 | 163 |
| `assets/sprites/grishnakh.webp` | 444 × 368 | 282 |
| `assets/sprites/saruman.webp` | 410 × 368 | 236 |
| `assets/sprites/gollum.webp` | 450 × 368 | 294 |
| `assets/sprites/sauron.webp` | 419 × 368 | 232 |
| `assets/sprites/wormtongue.webp` | 414 × 368 | 231 |
| `assets/sprites/king-of-the-dead.webp` | 473 × 368 | 264 |
| `assets/sprites/corsairs.webp` | 449 × 368 | 252 |
| `assets/sprites/mouth-of-sauron.webp` | 370 × 368 | 205 |
| `assets/sprites/shagrat.webp` | 426 × 368 | 232 |
| `assets/sprites/shelob.webp` | 546 × 368 | 347 |
| `assets/sprites/watcher.webp` | 420 × 368 | 245 |
| `assets/sprites/boromir.webp` | 329 × 368 | 202 |

`assets/sprites/frodo-sam.webp` and `assets/sprites/black-rider.webp` are sized in `css/styles.css`. Merry & Pippin use the pre-Rohan-Gondor strip in legs 1-3, the Treebeard (Isengard) strip in leg 4 and `merry-pippin.webp` in legs 5-6. Gandalf is the Grey in legs 1-4 and the White in legs 5-8.

## Backdrops

JPEG, 2000 × 1125 (16:9). No transparency.

- Fighters' feet sit 19.5% above the bottom of the window, at 11.5% and 89.3% across, so keep clear ground there.
- The question card covers the middle on wide screens, so put landmarks towards the sides or top.
- The image is cropped to fill the window. Below 900 px wide it becomes a banner anchored near the bottom (`center 80%`).

| Name | File | Used in (journey: legs) |
|---|---|---|
| Weathertop at night, ruined watchtower | `assets/backdrops/weathertop.jpg` | Frodo & Sam: 2; Gandalf: 2 |
| Rivendell valley, waterfalls | `assets/backdrops/rivendell.jpg` | Not used at present |
| Halls and bridge of Moria | `assets/backdrops/moria.jpg` | Gandalf: 3 |
| Balin's tomb in the broken Chamber of Mazarbul | `assets/backdrops/balins-tomb.jpg` | Aragorn, Legolas & Gimli: 1 |
| Amon Hen, ruins on the wooded hill | `assets/backdrops/amon-hen.jpg` | Frodo & Sam: 5; Merry & Pippin: 1; Aragorn, Legolas & Gimli: 2 |
| Open grassland of Rohan | `assets/backdrops/rohan-plains.jpg` | Merry & Pippin: 2; Aragorn, Legolas & Gimli: 3 |
| Deep in Fangorn Forest | `assets/backdrops/fangorn.jpg` | Merry & Pippin: 3 |
| Orthanc and the ring of Isengard | `assets/backdrops/isengard.jpg` | Merry & Pippin: 4; Gandalf: 1, 6 |
| Summit of Orthanc, night sky | `assets/backdrops/orthanc-pinnacle.jpg` | Not used at present |
| Helm's Deep, the Deeping Wall | `assets/backdrops/helms-deep.jpg` | Aragorn, Legolas & Gimli: 4 |
| Snow peak of Zirakzigil | `assets/backdrops/zirakzigil.jpg` | Gandalf: 4 |
| The Dead Marshes | `assets/backdrops/dead-marshes.jpg` | Not used at present |
| Minas Tirith, the White City | `assets/backdrops/minas-tirith.jpg` | Gandalf: 7 |
| Pelennor Fields, city behind | `assets/backdrops/pelennor.jpg` | Merry & Pippin: 5 |
| Paths of the Dead, green ghost light | `assets/backdrops/paths-of-dead.jpg` | Aragorn, Legolas & Gimli: 5 |
| The Black Gate | `assets/backdrops/black-gate.jpg` | Aragorn, Legolas & Gimli: 7; Gandalf: 8 |
| Mount Doom | `assets/backdrops/mount-doom.jpg` | Frodo & Sam: 9 |
| The Shire and the Old Forest | `assets/backdrops/shire.jpg` | Frodo & Sam: 1; Merry & Pippin: 6 |
| Ford of Bruinen, river in flood | `assets/backdrops/ford-of-bruinen.jpg` | Frodo & Sam: 3 |
| Rocky maze of Emyn Muil | `assets/backdrops/emyn-muil.jpg` | Frodo & Sam: 6 |
| Cirith Ungol, webbed tunnel | `assets/backdrops/cirith-ungol.jpg` | Frodo & Sam: 7 |
| Inside the Tower of Cirith Ungol | `assets/backdrops/tower-cirith-ungol.jpg` | Frodo & Sam: 8 |
| Quays of Pelargir, black sails | `assets/backdrops/pelargir.jpg` | Aragorn, Legolas & Gimli: 6 |
| Golden hall of Meduseld | `assets/backdrops/meduseld.jpg` | Gandalf: 5 |
| West-gate of Moria, the black lake | `assets/backdrops/west-gate.jpg` | Frodo & Sam: 4 |

## Endings

The full-screen picture behind each journey's victory and defeat story. Which ending uses which is set by `endings` in `js/data.js`.

### Victory films (finished)

MP4 (H.264 and AAC), 1280 × 720, 10 seconds, with sound. An ending marked `cinematic: true` in `js/data.js` plays the film named after its picture, then shows the results. The `.jpg` is the film's last frame: it shows when the film can't play (offline) or the player asks for reduced motion, so replace the two together. Films are not precached.

| Film | Still | Scene | Used by |
|---|---|---|---|
| `assets/endings/green-dragon.mp4` | `assets/endings/green-dragon.jpg` | Merry, Pippin, Frodo and Sam celebrating over beer at the Green Dragon | Frodo & Sam, Merry & Pippin |
| `assets/endings/coronation.mp4` | `assets/endings/coronation.jpg` | Gandalf crowns Aragorn, with Gimli and Legolas | Aragorn, Legolas & Gimli |
| `assets/endings/grey-havens.mp4` | `assets/endings/grey-havens.jpg` | Gandalf, Frodo, Galadriel and Celeborn sail into the sunset | Gandalf |

### Defeat pictures (stand-ins)

JPEG, 2000 × 1125 (16:9). To replace one, save the new art at the same path and bump `CACHE_NAME`. The picture is cropped to fill the window and slowly zooms in. A phone held upright shows only about a quarter of its width, centred on the ending's `focus` in `js/data.js` (the middle if it has none). Keep the subject away from the bottom, where the story text sits.

| File | Scene | Used by |
|---|---|---|
| `assets/endings/sauron-victorious.jpg` | Sauron with the Ring, raising an army below | Frodo & Sam |
| `assets/endings/burning-shire.jpg` | The burning of the Shire | Merry & Pippin |
| `assets/endings/minas-tirith-ruins.jpg` | Minas Tirith under siege and on fire | Aragorn, Legolas & Gimli, and Gandalf |

## Map

`assets/maps/middle-earth.webp` (16:9) is the travel map for all four journeys. Legs are placed on it with `mapPoint` and `mapRoad` in `js/data.js`, in 1344 × 756 coordinates whatever the file's own size. The walker is frame 0 of the leg's player strip; each strip's cell width is listed in `js/illustrated-map.js`.
