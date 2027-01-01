# Narrative fix plan (approved)

Approved with every recommended choice. The line-up is in the game and all the new art (4 foe sheets, 7 backdrops) is wired in.

The 30 new questions were checked against chapter summaries and wikis, not the text of the books; none needed changing.

## 1. Decisions to check

| # | Decision | Recommended | Alternative |
|---|---|---|---|
| 1 | Frodo & Sam's Rohan and Gondor legs (they never went) | Replace with their real road: Cirith Ungol, the Tower, Mount Doom. 30 questions dropped, 30 written | Cut to 7 legs: no Tower of Cirith Ungol, no Gondor, fewer new questions and less art |
| 2 | Frodo's Moria foe | Watcher in the Water (needs a foe sheet and a backdrop) | Keep the Balrog, no new art |
| 3 | Frodo's last foe | Gollum | Keep Sauron as a stand-in for the Ring's pull |
| 4 | Aragorn, Legolas & Gimli's coronation leg (no one left to fight) | Remove the leg, show the coronation on the victory screen | Keep it, with Easterlings as the foe (King Elessar's later wars, from memory of Appendix A, not checked). Needs a foe sheet |
| 5 | The 15 coronation-leg questions, if the leg goes | Drop them | Move some into the Black Gate leg |

The rest of this plan assumes the recommended column.

## 2. Battle line-up

"Change" is blank where the leg stays as it is.

### Frodo & Sam (9 legs)

| Leg | Place | Foe | Change |
|---|---|---|---|
| 1 | The Shire & Old Forest | Black Rider | |
| 2 | Bree & Weathertop | Witch-king | |
| 3 | Ford of Bruinen & Rivendell | Nine Ringwraiths | Place |
| 4 | West-gate & Moria | Watcher in the Water | Foe, backdrop |
| 5 | Lothlórien & Amon Hen | Boromir | Foe |
| 6 | Emyn Muil, Dead Marshes & Ithilien | Gollum | Replaces Rohan; takes the old leg 7 questions |
| 7 | Cirith Ungol | Shelob | New leg |
| 8 | The Tower of Cirith Ungol | Shagrat | Replaces Gondor |
| 9 | Mordor & Mount Doom | Gollum | Foe |

### Merry & Pippin (6 legs)

| Leg | Place | Foe | Change |
|---|---|---|---|
| 1 | Amon Hen | Uglúk | |
| 2 | The Ride Across Rohan | Uglúk | Foe |
| 3 | Eaves of Fangorn & Treebeard | Grishnákh | Foe |
| 4 | Isengard, with Treebeard | Saruman | |
| 5 | Pelennor Fields | Witch-king | |
| 6 | The Scouring of the Shire | Saruman ("Sharkey") | Foe |

### Aragorn, Legolas & Gimli (7 legs)

| Leg | Place | Foe | Change |
|---|---|---|---|
| 1 | Amon Hen | Orcs of Amon Hen | Foe name |
| 2 | The Hunt Across Rohan | Uglúk's orc-band | Foe |
| 3 | Fangorn | Saruman | Intro text: the old man seen by their campfire |
| 4 | The Hornburg | Saruman's Uruk-hai | Foe |
| 5 | The Paths of the Dead | King of the Dead | |
| 6 | Pelargir | Corsairs of Umbar | Place, backdrop, map stop |
| 7 | The Black Gate | Mouth of Sauron | |
| (8) | The Return of the King | none | Leg removed; coronation text on victory |

### Gandalf (8 legs)

| Leg | Place | Foe | Change |
|---|---|---|---|
| 1 | Isengard | Saruman | |
| 2 | Escape from Orthanc & Weathertop | Nazgûl | Place, map stop |
| 3 | Moria | Balrog | |
| 4 | Zirakzigil | Balrog | |
| 5 | Fangorn & Edoras | Wormtongue | Foe, backdrop, map stop |
| 6 | Isengard | Saruman | Foe |
| 7 | Minas Tirith | Witch-king | |
| 8 | The Black Gate | Mouth of Sauron | Foe |

## 3. Art needed

### Foe sprite sheets (4)

Same format as the existing sheets in `art/sprite-sheets/`: about 2986 × 1280, transparent background, one row of 8 poses, **facing right** (the script flips foes). Order: idle, idle, wind-up, slash, follow-through, hit, stagger, down. Leave clear gaps between poses.

| File | Subject | Notes | Stand-in until it arrives |
|---|---|---|---|
| `watcher.webp` | Watcher in the Water | Tentacles rising from dark water; "slash" is a tentacle lash, "down" is sinking | Keep the Balrog |
| `boromir.webp` | Boromir | Round shield, long sword, horn on a baldric, the Ring's madness in the face; "down" is kneeling in remorse | Keep Uglúk |
| `shelob.webp` | Shelob | Huge spider, low and wide; "slash" is a sting strike | None suitable |
| `shagrat.webp` | Shagrat | Orc captain of the Tower, clutching the mithril coat if it reads well | Uglúk sheet |

### Backdrops (6 needed, 1 optional)

2000 × 1125 JPEG. Keep clear ground low at the far left and right, and put landmarks to the sides or top (the question card covers the middle).

| File | Scene | Used by | Needed? |
|---|---|---|---|
| `ford-of-bruinen.jpg` | Shallow river crossing, flood rising upstream | Frodo 3 | Yes (Rivendell works meanwhile) |
| `west-gate.jpg` | Doors of Durin beside the black lake, night | Frodo 4 | Yes, with the Watcher |
| `cirith-ungol.jpg` | Shelob's lair and the pass, webs | Frodo 7 | Yes |
| `tower-cirith-ungol.jpg` | Inside or beneath the orc tower, red light | Frodo 8 | Yes |
| `pelargir.jpg` | River quays with black-sailed ships | Hunters 6 | Yes |
| `meduseld.jpg` | Golden hall, throne and banners | Gandalf 5 | Yes |
| `emyn-muil.jpg` | Sharp grey rock maze | Frodo 6 | Optional; Dead Marshes works |

### No art needed from you

- **Emblems:** the Watcher, Boromir and Shelob need small wax-seal icons. These are drawn in code (`js/icons.js`); Claude can make them.
- **Heroes:** no new player strips.
- **Reused foes:** Uglúk (orc-band, Uruk-hai), Saruman (Sharkey), Gollum, Mouth of Sauron, Wormtongue.
- **Map (optional):** Cirith Ungol, Edoras and Pelargir have no label on the painted map. The trail works without them.
- **Sauron:** his strip would no longer be used.

## 4. Questions to write (30)

All for Frodo & Sam. Each leg keeps 15.

| New leg | Already written | To write |
|---|---|---|
| 7 Cirith Ungol | 4 | 11 |
| 8 The Tower | 3 | 12 |
| 9 Mount Doom | 8 | 7 |

Leg 6 reuses the 15 Dead Marshes and Ithilien questions. The 30 Rohan and Gondor questions are removed (other journeys cover those events). Gandalf 5 could use a few Edoras questions, optional.

## 5. Order of work

0. **Finish the sprite change already in progress.** The working folder has uncommitted 8-frame strips and an updated `scripts/make_sprites.py`, while `js/battle-scene.js`, `js/illustrated-map.js` and the CSS still expect 7 frames. This should be finished and committed first, on its own.
1. **Fixes using existing art:** Merry & Pippin 2, 3, 6; Hunters 1-4; Gandalf 2, 6, 8. Update enemy names, intro text and map stops.
2. **Remove the Hunters' coronation leg** and add the victory text.
3. **Frodo & Sam rebuild:** write and fact-check the 30 questions, set new legs and map stops.
4. **Add new art** as it arrives: cut sheets with the script, add CSS sizing, emblems, backdrops. Gandalf 5 and Hunters 6 finish here.
5. **Housekeeping each step:** `service-worker.js` precache list and `CACHE_NAME`, `docs/sprite-list.md`, `README.md`, run the tests, play through each changed leg.

## Confidence

Tolkien Gateway refused direct page loads. The line-up was checked with web search results plus knowledge of the books, so new questions and finer points should be checked against the text.
