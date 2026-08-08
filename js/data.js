// ============================================================================
// data.js — All game content lives here, separate from engine and render
// code, per the "keep level/dialogue/item data as JSON separate from code"
// rule. Plain script (no ES modules) so this still works if the project is
// ever opened straight off disk via file:// as well as when it's served
// properly — see README for why modules/fetch of local JSON are avoided.
//
// Structure: window.LOTR_DATA.JOURNEYS is a map of characterKey -> a full,
// self-contained journey { label, icon, blurb, questions, legMeta }. Each
// character group walks its OWN road with its own legs/enemies/questions —
// not a shared route — because "Merry & Pippin", "Aragorn, Legolas & Gimli"
// and "Gandalf" each diverge from the Fellowship's shared opening (Shire ->
// Rivendell -> Moria -> Lothlórien, already fully covered by Frodo & Sam's
// journey) at a different point in the story:
//   - Frodo & Sam: the full road, Bag End to Mount Doom.
//   - Merry & Pippin: from their capture at Amon Hen through the Scouring
//     of the Shire.
//   - Aragorn, Legolas & Gimli (the "Three Hunters"): from the breaking of
//     the Fellowship at Amon Hen through the coronation at Minas Tirith.
//   - Gandalf: from his own captivity at Isengard (which, in the books,
//     happens before he even reaches Rivendell) through the passing of the
//     Ring and his final departure from Middle-earth.
// This avoids re-treading the same opening legs four times over.
//
// Trivia content for Merry & Pippin / Three Hunters / Gandalf was researched
// from tolkiengateway.net per the project owner's direction, in the same
// question/answer/option format as the original Frodo & Sam set.
// ============================================================================
'use strict';

(function(){
'use strict';

// ---------------------------------------------------------------------------
// Frodo & Sam — the full road, Bag End to Mount Doom.
// ---------------------------------------------------------------------------
const FRODOSAM_QUESTIONS = [
{"leg":"1. The Shire & Old Forest","difficulty":"Easy","name":"What was the name of Bilbo and Frodo Baggins' smial in Hobbiton?","answer":"Bag End","options":["Brandy Hall","Great Smials","Bag End","Smial End"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Easy","name":"Under what alias did Frodo travel when leaving the Shire?","answer":"Mr. Underhill","options":["Mr. Underhill","Mr. Took","Mr. Brandybuck","Mr. Green"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Easy","name":"Which farmer did Frodo fear in his youth after being caught stealing mushrooms?","answer":"Farmer Maggot","options":["Farmer Cotton","Farmer Maggot","Farmer Sandyman","Farmer Whitfoot"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Medium","name":"What was the name of the house Frodo bought in Buckland as a cover for leaving Hobbiton?","answer":"Crickhollow","options":["Overhill","Whitfurrows","Crickhollow","Frogmorton"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Medium","name":"Which High Elf led the wandering company that saved Frodo, Sam, and Pippin from a Black Rider in Woody End?","answer":"Gildor Inglorion","options":["Glorfindel","Gildor Inglorion","Celeborn","Haldir"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Medium","name":"What was the name of the ancient, sentient willow tree that trapped Merry and Pippin in the Old Forest?","answer":"Old Man Willow","options":["Quickbeam","Old Man Willow","Fangorn","Skinbark"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Hard","name":"What was Tom Bombadil's wife named?","answer":"Goldberry","options":["Goldberry","Elanor","Melian","Ioreth"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Hard","name":"Who trapped the hobbits in the Barrow-downs before Tom Bombadil came to their rescue?","answer":"A Barrow-wight","options":["A Ringwraith","A Barrow-wight","An Orc-captain","Old Man Willow"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Hard","name":"Where did Frodo and his friends cross the Brandywine River to escape the Nazgûl into Buckland?","answer":"Bucklebury Ferry","options":["Sarn Ford","The Great Bridge","Bucklebury Ferry","Stock Crossing"]},
{"leg":"2. Bree & Weathertop","difficulty":"Easy","name":"What is the name of the inn in Bree where Frodo met Strider?","answer":"The Prancing Pony","options":["The Green Dragon","The Prancing Pony","The Golden Perch","The Ivy Bush"]},
{"leg":"2. Bree & Weathertop","difficulty":"Easy","name":"Who was the landlord of The Prancing Pony in Bree?","answer":"Barliman Butterbur","options":["Nob","Bob","Barliman Butterbur","Ted Sandyman"]},
{"leg":"2. Bree & Weathertop","difficulty":"Medium","name":"What was Strider's actual name before he was known as King Elessar?","answer":"Aragorn, son of Arathorn","options":["Arathorn, son of Arador","Aragorn, son of Arathorn","Eldarion, son of Aragorn","Valandil, son of Isildur"]},
{"leg":"2. Bree & Weathertop","difficulty":"Medium","name":"What Sindarin hill-fort/watchtower was known in Westron as Weathertop?","answer":"Amon Sûl","options":["Amon Lhaw","Amon Hen","Amon Sûl","Amon Din"]},
{"leg":"2. Bree & Weathertop","difficulty":"Medium","name":"With what weapon was Frodo wounded by the Witch-king on Weathertop?","answer":"A Morgul-blade","options":["A Morgul-blade","A Black Dart","An Orc Scimitar","An Angmar Spear"]},
{"leg":"2. Bree & Weathertop","difficulty":"Hard","name":"Who was the Bree local that spied on Frodo and conspired with Bill Ferny?","answer":"Harry Goatleaf","options":["Bill Ferny","Harry Goatleaf","Mat Heathertoes","Rowlie Appledore"]},
{"leg":"2. Bree & Weathertop","difficulty":"Hard","name":"What plant did Strider use to slow the spread of the Morgul-poison in Frodo's wound?","answer":"Athelas (Kingsfoil)","options":["Athelas (Kingsfoil)","Simbelmynë","Elanor","Niphredil"]},
{"leg":"3. Rivendell & The Council","difficulty":"Easy","name":"Who was the Lord of Rivendell who called the Council to decide the fate of the Ring?","answer":"Elrond","options":["Celeborn","Gil-galad","Elrond","Círdan"]},
{"leg":"3. Rivendell & The Council","difficulty":"Easy","name":"In the book, which Elven lord rode out from Rivendell to save Frodo from the Nazgûl at the Ford of Bruinen?","answer":"Glorfindel","options":["Arwen","Glorfindel","Haldir","Elladan"]},
{"leg":"3. Rivendell & The Council","difficulty":"Easy","name":"What was the name of Glorfindel's white horse that carried Frodo across the Ford of Bruinen?","answer":"Asfaloth","options":["Shadowfax","Asfaloth","Arod","Hasufel"]},
{"leg":"3. Rivendell & The Council","difficulty":"Medium","name":"What was the reforged sword of Elendil named when given to Aragorn in Rivendell?","answer":"Andúril","options":["Narsil","Andúril","Glamdring","Orcrist"]},
{"leg":"3. Rivendell & The Council","difficulty":"Medium","name":"How many total members made up the Fellowship of the Ring?","answer":"9","options":["7","8","9","10"]},
{"leg":"3. Rivendell & The Council","difficulty":"Medium","name":"Who accompanied Gimli the Dwarf to Rivendell to attend the Council?","answer":"Glóin","options":["Dwalin","Balin","Glóin","Oin"]},
{"leg":"3. Rivendell & The Council","difficulty":"Hard","name":"What gift did Bilbo give Frodo in Rivendell before the Fellowship departed?","answer":"Sting and the Mithril shirt","options":["Sting and the Mithril shirt","The Red Book and Sting","A pouch of pipe-weed and Sting","A ring of courage and Sting"]},
{"leg":"3. Rivendell & The Council","difficulty":"Hard","name":"What date did the Fellowship depart from Rivendell on their quest?","answer":"December 25","options":["October 24","December 25","January 15","September 22"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Easy","name":"What mountain pass did the Fellowship attempt to cross before being forced into Moria by a snowstorm?","answer":"Caradhras (Redhorn Pass)","options":["Methedras","Caradhras (Redhorn Pass)","Bundushathûr","Zirakzigil"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Easy","name":"What monster attacked the Fellowship outside the West-gate of Moria?","answer":"The Watcher in the Water","options":["A Cave Troll","The Watcher in the Water","The Balrog","Shelob"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Easy","name":"What Elven password opened the Doors of Durin at the West-gate of Moria?","answer":"Mellon","options":["Elenila","Mellon","Namarie","Mae govannen"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Medium","name":"Whose tomb did the Fellowship discover in the Chamber of Mazarbul?","answer":"Balin","options":["Fundin","Thror","Balin","Ori"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Medium","name":"What ancient demon of flame and shadow did Gandalf face on the Bridge of Khazad-dûm?","answer":"Durin's Bane (A Balrog)","options":["Ancalagon","Glaurung","Durin's Bane (A Balrog)","Carcharoth"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Medium","name":"What was the name of Gandalf's sword, originally found in the troll-hoard in The Hobbit?","answer":"Glamdring","options":["Orcrist","Glamdring","Hadhafang","Herugrim"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Hard","name":"What were the three peaks that stood above Moria called in Khuzdul?","answer":"Barazinbar, Zirakzigil, and Bundushathûr","options":["Barazinbar, Zirakzigil, and Bundushathûr","Celebdil, Fanuidhol, and Amon Hen","Ered Luin, Ered Mithrin, and Mindolluin","Thangorodrim, Orodruin, and Erebor"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Hard","name":"Who was the dwarven scribe whose final written words in the Book of Mazarbul were 'They are coming'?","answer":"Ori","options":["Oin","Ori","Flói","Lóni"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Easy","name":"Who ruled the Elven realm of Lothlórien alongside Lord Celeborn?","answer":"Lady Galadriel","options":["Lúthien","Lady Galadriel","Arwen","Idril"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Easy","name":"What special Elven bread did the Fellowship receive from Lothlórien for their journey?","answer":"Lembas","options":["Cram","Lembas","Miruvor","Elven-wafers"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Medium","name":"What gift did Galadriel give to Samwise Gamgee in Lothlórien?","answer":"A box of earth from her garden and a Mallorn seed","options":["A vial of light","A golden belt","A box of earth from her garden and a Mallorn seed","A silver cloak-pin"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Medium","name":"What were the two giant carved stone statues depicting Isildur and Anárion along the Anduin called?","answer":"The Argonath (Pillars of the Kings)","options":["The Argonath (Pillars of the Kings)","The Gates of Sirion","The Hornburg Statues","The Pillars of Erech"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Medium","name":"On which hill did Boromir attempt to take the Ring from Frodo, leading to the breaking of the Fellowship?","answer":"Amon Hen","options":["Amon Lhaw","Amon Hen","Amon Sûl","Amon Serech"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Hard","name":"Which Marchwarden of Lothlórien first intercepted the Fellowship on the borders of Nimrodel?","answer":"Haldir","options":["Rumil","Orophin","Haldir","Legolas"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Hard","name":"What gift did Gimli request from Galadriel, which she granted him?","answer":"Three strands of her golden hair","options":["A dwarven ring","A silver belt","Three strands of her golden hair","An Elven dagger"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Easy","name":"Who was the King of Rohan during the War of the Ring?","answer":"Théoden","options":["Théodred","Eothain","Théoden","Eorl"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Easy","name":"What was the golden hall of the King of Rohan in Edoras called?","answer":"Meduseld","options":["Meduseld","Hornburg","Mundburg","Aldburg"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Easy","name":"Which tree-like ancient beings attacked and destroyed Saruman's fortress at Isengard?","answer":"Ents","options":["Huorns","Ents","Wargs","Wood-elves"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Medium","name":"What was Saruman's advisor named who secretly poisoned King Théoden's mind?","answer":"Gríma Wormtongue","options":["Lurtz","Uglúk","Gríma Wormtongue","Sharkey"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Medium","name":"What fortress in Helm's Deep was the site of the massive battle against Saruman's army?","answer":"The Hornburg","options":["Dunharrow","The Hornburg","Aglarond","Isengard"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Medium","name":"What horse was gifted to Gandalf, known as the Lord of all Horses?","answer":"Shadowfax","options":["Arod","Hasufel","Shadowfax","Firefoot"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Hard","name":"What was the name of Théoden's chief marshal and nephew who led the Riders of Rohan?","answer":"Éomer","options":["Éomer","Théodred","Erkenbrand","Elfhelm"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Hard","name":"What legendary Ent elder was the oldest living creature in Middle-earth?","answer":"Treebeard (Fangorn)","options":["Fimbrethil","Bregalad (Quickbeam)","Treebeard (Fangorn)","Leaflock"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Easy","name":"Who guided Frodo and Sam through the Dead Marshes toward Mordor?","answer":"Gollum (Sméagol)","options":["Gollum (Sméagol)","Faramir","Strider","Radagast"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Easy","name":"Who was Boromir's younger brother, the Captain of the Rangers of Ithilien?","answer":"Faramir","options":["Denethor","Faramir","Imrahil","Forlong"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Medium","name":"What hidden Ranger outpost behind a waterfall in Ithilien did Faramir take Frodo and Sam to?","answer":"Henneth Annûn","options":["Cair Andros","Henneth Annûn","Osgiliath","Erech"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Medium","name":"What creature did Samwise spot in Ithilien that fulfilled a boyhood hobbit dream?","answer":"An Oliphaunt (Mûmakil)","options":["A Dragon","An Oliphaunt (Mûmakil)","A Great Eagle","A Warg"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Hard","name":"What ancient battlefield lay submerged beneath the Dead Marshes?","answer":"Dagorlad (The Battle Plain of the Last Alliance)","options":["Dagor Aglareb","Dagorlad (The Battle Plain of the Last Alliance)","Tumhalad","Nirnaeth Arnoediad"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Hard","name":"What was the forbidden pool beneath Henneth Annûn where Gollum was captured fishing?","answer":"The Forbidden Pool (Pool of Henneth Annûn)","options":["Lake Evendim","Nen Hithoel","The Forbidden Pool (Pool of Henneth Annûn)","Mirrormere"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Easy","name":"What was the capital city of Gondor with seven levels carved into Mount Mindolluin?","answer":"Minas Tirith","options":["Minas Morgul","Osgiliath","Minas Tirith","Dol Amroth"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Easy","name":"Who was the Ruling Steward of Gondor during the siege of Minas Tirith?","answer":"Denethor II","options":["Denethor II","Ecthelion II","Boromir","Faramir"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Easy","name":"Who slew the Witch-king of Angmar on the Pelennor Fields?","answer":"Éowyn and Merry Brandybuck","options":["Aragorn and Gimli","Éowyn and Merry Brandybuck","Théoden and Éomer","Gandalf and Pippin"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Medium","name":"What path did Aragorn, Legolas, and Gimli take through the mountains to summon the Oathbreakers?","answer":"The Paths of the Dead","options":["The Pass of Cirith Ungol","The Paths of the Dead","The Redhorn Gate","The Gap of Rohan"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Medium","name":"What was the name of the prince of Dol Amroth who led the Swan Knights to Minas Tirith?","answer":"Prince Imrahil","options":["Prince Imrahil","Lord Forlong","Hirluin the Fair","Beregond"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Hard","name":"What giant battering ram, named after the underworld hammer of Morgoth, broke the Great Gate of Minas Tirith?","answer":"Grond","options":["Grond","Angrist","Belthronding","Dramaer"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Hard","name":"Who was the Guard of the Citadel in Minas Tirith who befriended Peregrin Took?","answer":"Beregond","options":["Bergil","Beregond","Ingold","Ioreth"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Easy","name":"What giant spider lurked in the pass of Cirith Ungol?","answer":"Shelob","options":["Ungoliant","Shelob","Saeros","Ancalagon"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Easy","name":"What was the volcano in Mordor where the One Ring was forged and could be destroyed?","answer":"Mount Doom (Orodruin)","options":["Erebor","Mount Doom (Orodruin)","Thangorodrim","Gundabad"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Easy","name":"Who ultimately fell into the fires of Mount Doom with the One Ring, destroying it?","answer":"Gollum","options":["Frodo","Sam","Gollum","Sauron"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Medium","name":"What weapon did Samwise Gamgee use to strike and mortally wound Shelob?","answer":"Sting and the Phial of Galadriel","options":["Sting and the Phial of Galadriel","Andúril","A Barrow-blade","Glamdring"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Medium","name":"Where did the Host of the West gather to distract Sauron while Frodo reached Mount Doom?","answer":"The Black Gate (Morannon)","options":["Minas Morgul","The Black Gate (Morannon)","Barad-dûr","Durthang"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Hard","name":"What was the name of the Orc captain of the Tower of Cirith Ungol who fought with Gorbag over Frodo's mithril coat?","answer":"Shagrat","options":["Shagrat","Gorbag","Lagduf","Muzgash"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Hard","name":"On what date in Middle-earth history was the One Ring destroyed and Sauron defeated?","answer":"March 25","options":["March 25","April 12","September 22","May 1"]}
];

const FRODOSAM_LEG_META = {
  "1. The Shire & Old Forest": {
    shortName: "The Shire & Old Forest",
    enemy: { name: "Black Riders (Nazgûl)", icon: "emblem-nazgul" },
    mapPoint: { x: 100, y: 120 },
    flavor: "Your journey begins. Leaving Bag End behind, you and your companions slip quietly out of Hobbiton toward the wilds of the Old Forest."
  },
  "2. Bree & Weathertop": {
    shortName: "Bree & Weathertop",
    enemy: { name: "The Witch-king of Angmar", icon: "emblem-witchking" },
    mapPoint: { x: 230, y: 150 },
    flavor: "Beyond the Shire's borders the road grows wary. Ahead lies the walled town of Bree, and the dark hill of Weathertop beyond it."
  },
  "3. Rivendell & The Council": {
    shortName: "Rivendell & The Council",
    enemy: { name: "The Nine Ringwraiths", icon: "emblem-ninewraiths" },
    mapPoint: { x: 345, y: 110 },
    flavor: "Wounded and pursued, you flee east along the Road, chased by shadow, until the hidden valley of Rivendell opens before you."
  },
  "4. Misty Mountains & Moria": {
    shortName: "Misty Mountains & Moria",
    enemy: { name: "Durin's Bane (The Balrog)", icon: "emblem-balrog" },
    mapPoint: { x: 400, y: 230 },
    flavor: "The Fellowship turns south along the mountains for the high pass of Caradhras — but the mountain refuses them, and the road turns instead into darkness underground."
  },
  "5. Lothlórien & Amon Hen": {
    shortName: "Lothlórien & Amon Hen",
    enemy: { name: "Uglúk (Uruk-hai Captain)", icon: "emblem-uruk" },
    mapPoint: { x: 460, y: 350 },
    flavor: "Grief-stricken, the Fellowship presses out of the mines into the golden woods beyond Moria's eastern gate, then south along the Anduin's shore to the shadow of Amon Hen."
  },
  "6. Rohan, Isengard & Helm's Deep": {
    shortName: "Rohan & Helm's Deep",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 270, y: 440 },
    flavor: "At Amon Hen the Fellowship is scattered — but before your own road turns east, it bends west first. A detour across the plains of Rohan, to Edoras's golden hall and the horn-walls of Helm's Deep."
  },
  "7. Dead Marshes & Ithilien": {
    shortName: "Dead Marshes & Ithilien",
    enemy: { name: "Gollum", icon: "emblem-gollum" },
    mapPoint: { x: 610, y: 420 },
    flavor: "The Rohan road behind you, you and Sam turn east once more — alone but for a strange guide — into the reeking Dead Marshes and the tangled eaves of Ithilien, on Mordor's very doorstep."
  },
  "8. Gondor & Minas Tirith": {
    shortName: "Gondor & Minas Tirith",
    enemy: { name: "The Witch-king of Angmar", icon: "emblem-witchking" },
    mapPoint: { x: 560, y: 495 },
    flavor: "Far to the west, the white city rises under siege — Minas Tirith, last hope of Men, ringed by the shadow of the East."
  },
  "9. Cirith Ungol, Mordor & Mount Doom": {
    shortName: "Cirith Ungol & Mount Doom",
    enemy: { name: "Sauron (The Dark Lord)", icon: "emblem-eye" },
    mapPoint: { x: 790, y: 470 },
    flavor: "Through ash and fume the final road climbs, past the watching Tower, to the fires at the Mountain's heart."
  }
};

// ---------------------------------------------------------------------------
// Merry & Pippin — from their capture at Amon Hen through the Scouring
// of the Shire.
// ---------------------------------------------------------------------------
const MERRYPIPPIN_QUESTIONS = [
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Easy","name":"Which member of the Fellowship died defending Merry and Pippin at Amon Hen?","answer":"Boromir","options":["Boromir","Aragorn","Legolas","Gimli"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Easy","name":"What did Boromir sound to call for aid as he fought at Amon Hen?","answer":"The Horn of Gondor","options":["The Horn of Gondor","The Horn of Helm Hammerhand","The Horn of Rohan","The Great Horn of Minas Tirith"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Medium","name":"What was the name of the Uruk-hai captain, serving Saruman, who led the party that captured Merry and Pippin?","answer":"Uglúk","options":["Uglúk","Grishnákh","Gothmog","Shagrat"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Medium","name":"What small item did Pippin drop near the riverbank as a clue for anyone tracking the Fellowship?","answer":"His Elven cloak-brooch","options":["His Elven cloak-brooch","A page from the Red Book","His dagger sheath","A lock of hair"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Hard","name":"Which orc-band, loyal to Sauron rather than Saruman, tried to seize Merry and Pippin for themselves, believing they carried the Ring?","answer":"Grishnákh's Mordor-orcs","options":["Grishnákh's Mordor-orcs","Shagrat's Tower guard","Gorbag's company","The Watchers of Cirith Ungol"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Hard","name":"What ancient dagger, given to Merry in the Barrow-downs, would one day help slay the Witch-king of Angmar?","answer":"A Barrow-blade (Westernesse blade)","options":["A Barrow-blade (Westernesse blade)","Sting","Andúril","Herugrim"]},

{"leg":"2. The Ride Across Rohan","difficulty":"Easy","name":"Which people of horse-lords rode out and destroyed the orc-band carrying Merry and Pippin?","answer":"The Rohirrim (Riders of Rohan)","options":["The Rohirrim (Riders of Rohan)","The Rangers of Ithilien","The Dúnedain of the North","The Swan Knights"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Easy","name":"Who commanded the éored that surrounded the orcs in Rohan?","answer":"Éomer","options":["Éomer","Théoden","Erkenbrand","Elfhelm"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Medium","name":"How did Merry and Pippin manage to slip away during the battle with the Rohirrim?","answer":"They crawled off unseen in the confusion and fled into Fangorn Forest","options":["They crawled off unseen in the confusion and fled into Fangorn Forest","They were rescued by Aragorn mid-battle","They fought free using orc knives","Treebeard pulled them from the fray"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Medium","name":"What did Grishnákh attempt to do to Pippin in the darkness before the Rohirrim attacked?","answer":"Search him for the Ring, nearly carrying him off alone","options":["Search him for the Ring, nearly carrying him off alone","Force him to eat orc-draught","Cut off his bonds to make him walk faster","Trade him to Saruman for a reward"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Hard","name":"What did Pippin bite in self-defense during Grishnákh's assault on him?","answer":"Grishnákh's hand","options":["Grishnákh's hand","Uglúk's ear","A rope binding him","An orc's boot"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Hard","name":"How did Grishnákh ultimately meet his death?","answer":"Speared by a Rider of Rohan in the darkness","options":["Speared by a Rider of Rohan in the darkness","Burned in the grass-fire","Slain by Uglúk in a duel","Trampled by Éomer's horse"]},

{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Easy","name":"What ancient tree-herder found Merry and Pippin in Fangorn Forest?","answer":"Treebeard","options":["Treebeard","Old Man Willow","Quickbeam","Leaflock"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Easy","name":"What is Treebeard's name for his own kind, the tree-shepherds of Fangorn?","answer":"Ents","options":["Ents","Woses","Wargs","Wood-elves"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Medium","name":"What long, deliberative gathering did Treebeard call the other Ents to, to decide whether to act against Saruman?","answer":"Entmoot","options":["Entmoot","The Council of the Trees","The Ent-thing","The Standing Council"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Medium","name":"What did Merry and Pippin drink at Treebeard's dwelling that made them grow taller?","answer":"Ent-draught (Ent-water)","options":["Ent-draught (Ent-water)","Miruvor","Athelas tea","Lembas broth"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Hard","name":"What was the name of Treebeard's dwelling place deep in Fangorn where he brought Merry and Pippin?","answer":"Wellinghall","options":["Wellinghall","Derndingle","Rivendell","Isengard"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Hard","name":"What was the name of the great open dell where the Ents held their Entmoot?","answer":"Derndingle","options":["Derndingle","Wellinghall","Nan Curunír","Methedras"]},

{"leg":"4. The Ents March on Isengard","difficulty":"Easy","name":"What did the Ents do to Saruman's fortress at Isengard?","answer":"Tore it down and flooded it","options":["Tore it down and flooded it","Set it ablaze","Buried it in stone","Left it untouched"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Easy","name":"Which river did the Ents dam and divert to flood the ring of Isengard?","answer":"The Isen","options":["The Isen","The Entwash","The Anduin","The Snowbourn"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Medium","name":"Where was Saruman trapped after the Ents overran Isengard?","answer":"Atop the tower of Orthanc","options":["Atop the tower of Orthanc","In the caverns below Isengard","In his study at Bag End","In the Barad-dûr dungeons"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Medium","name":"What were Merry and Pippin doing amid the wreckage of Isengard when the rest of the company found them?","answer":"Feasting and smoking looted pipe-weed","options":["Feasting and smoking looted pipe-weed","Guarding a captured Saruman","Searching for the palantír","Sleeping in Treebeard's arms"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Hard","name":"What treasured item did Pippin secretly take from the wreckage of Isengard, unable to resist its pull?","answer":"The palantír (Orthanc-stone)","options":["The palantír (Orthanc-stone)","A phial of Saruman's oil","Wormtongue's dagger","A shard of Saruman's staff"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Hard","name":"Who threw the palantír down from Orthanc at the company below?","answer":"Gríma Wormtongue","options":["Gríma Wormtongue","Saruman","An Isengard orc","Treebeard"]},

{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Easy","name":"What did Pippin swear to Denethor, Steward of Gondor, in payment of a life-debt to Boromir?","answer":"An oath of service to Gondor","options":["An oath of service to Gondor","An oath of silence","An oath to guard the palantír","An oath never to return to the Shire"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Easy","name":"Under what false identity did Éowyn disguise herself to ride to war, bringing Merry with her?","answer":"Dernhelm","options":["Dernhelm","Théodwyn","Idis","Hild"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Medium","name":"Who did Merry and Éowyn together slay on the Pelennor Fields?","answer":"The Witch-king of Angmar","options":["The Witch-king of Angmar","The Mouth of Sauron","Gothmog, Lieutenant of Morgul","Suladân, the Serpent Lord"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Medium","name":"What did Merry strike the Witch-king with, wounding him so that Éowyn's blow could be fatal?","answer":"A Barrow-blade","options":["A Barrow-blade","Andúril","Sting","A borrowed spear"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Hard","name":"Which Elf-lord's ancient prophecy said the Witch-king would not fall \"by the hand of man\"?","answer":"Glorfindel","options":["Glorfindel","Elrond","Galadriel","Gandalf"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Hard","name":"After the battle, what illness struck down Merry, Éowyn, and Faramir alike, requiring the touch of a king to heal?","answer":"The Black Breath","options":["The Black Breath","Morgul-fever","The Withering Sickness","Shadow-plague"]},

{"leg":"6. The Scouring of the Shire","difficulty":"Easy","name":"What name had Saruman taken among the ruffians who occupied the Shire?","answer":"Sharkey","options":["Sharkey","Longshanks","Old Man Grey","The Chief"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Easy","name":"What did Merry and Pippin, now grown in stature and experience, rally the Shire's hobbits to do against the ruffians?","answer":"Take up arms and fight back","options":["Take up arms and fight back","Flee to Bree","Petition the Thain alone","Wait for Aragorn to intervene"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Medium","name":"What battle, the last fought on Shire soil, saw the hobbits defeat Saruman's ruffians?","answer":"The Battle of Bywater","options":["The Battle of Bywater","The Battle of Michel Delving","The Skirmish of Frogmorton","The Siege of Hobbiton"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Medium","name":"Who killed Saruman at the door of Bag End, only to be killed himself moments later?","answer":"Gríma Wormtongue","options":["Gríma Wormtongue","Ted Sandyman","Bill Ferny","Lotho Sackville-Baggins"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Hard","name":"What had Saruman's ruffians done to Bag End and much of Hobbiton under the rule of \"the Chief\"?","answer":"Torn it down and built mills/industrial sheds, polluting the Shire","options":["Torn it down and built mills/industrial sheds, polluting the Shire","Turned it into a fortress","Sold it to Men of Bree","Left it exactly as it was"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Hard","name":"Which hobbit, a distant Baggins relation, had sold out the Shire to Saruman's agents before being pushed aside himself?","answer":"Lotho Sackville-Baggins","options":["Lotho Sackville-Baggins","Otho Sackville-Baggins","Ted Sandyman","Fredegar Bolger"]}
];

const MERRYPIPPIN_LEG_META = {
  "1. Amon Hen & The Uruk-hai": {
    shortName: "Amon Hen & The Uruk-hai",
    enemy: { name: "Uglúk (Uruk-hai Captain)", icon: "emblem-uruk" },
    mapPoint: { x: 460, y: 350 },
    flavor: "Boromir has fallen defending you, and rough hands seize you from the grass of Parth Galen. Bound and slung over orc shoulders, your road turns north and east — into the heart of Rohan."
  },
  "2. The Ride Across Rohan": {
    shortName: "The Ride Across Rohan",
    enemy: { name: "Grishnákh", icon: "emblem-uruk" },
    mapPoint: { x: 320, y: 410 },
    flavor: "Slung across an orc's back, you're driven hard across the plains of Rohan, orc-factions snarling over your fate — while unseen, three hunters ride the same grass in pursuit."
  },
  "3. Fangorn Forest & Treebeard": {
    shortName: "Fangorn Forest & Treebeard",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 330, y: 460 },
    flavor: "Free of your captors, you flee into the ancient, wary dark of Fangorn — and find the forest itself is watching you back."
  },
  "4. The Ents March on Isengard": {
    shortName: "The Ents March on Isengard",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 255, y: 470 },
    flavor: "The Ents' long patience breaks at last. Roused to fury by Saruman's felling of their forest kin, the tree-shepherds march to war — and you march with them."
  },
  "5. Minas Tirith & The Pelennor Fields": {
    shortName: "Minas Tirith & Pelennor Fields",
    enemy: { name: "The Witch-king of Angmar", icon: "emblem-witchking" },
    mapPoint: { x: 560, y: 495 },
    flavor: "Pippin rides to the White City at Gandalf's side, sworn now to Gondor's service; Merry rides in secret with the Rohirrim. Both find themselves on the same terrible field."
  },
  "6. The Scouring of the Shire": {
    shortName: "The Scouring of the Shire",
    enemy: { name: "Gríma Wormtongue", icon: "emblem-wormtongue" },
    mapPoint: { x: 100, y: 120 },
    flavor: "Home at last — but the Shire you left is not the Shire you return to. Ruffians patrol the lanes, and a familiar evil has taken root at Bag End."
  }
};

// ---------------------------------------------------------------------------
// Aragorn, Legolas & Gimli (the "Three Hunters") — from the breaking of the
// Fellowship at Amon Hen through the coronation at Minas Tirith.
// ---------------------------------------------------------------------------
const THREEHUNTERS_QUESTIONS = [
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Easy","name":"Which two hobbits chose to go on alone to Mordor after the breaking of the Fellowship?","answer":"Frodo and Sam","options":["Frodo and Sam","Merry and Pippin","Frodo and Merry","Sam and Pippin"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Easy","name":"What funeral rite did Aragorn, Legolas, and Gimli give to the fallen Boromir?","answer":"Laid him in a boat and sent him over the Falls of Rauros","options":["Laid him in a boat and sent him over the Falls of Rauros","Buried him beneath a cairn of stones","Burned his body on a pyre","Carried his body all the way to Minas Tirith"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Medium","name":"What choice did Aragorn ultimately make about which companions to pursue?","answer":"To chase after Merry and Pippin, trusting Frodo to his own fate","options":["To chase after Merry and Pippin, trusting Frodo to his own fate","To follow Frodo and Sam toward Mordor","To return to Rivendell for reinforcements","To wait at Amon Hen for the others to return"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Medium","name":"What name did Aragorn, Legolas, and Gimli earn for themselves as they pursued the orc-band across Rohan?","answer":"The Three Hunters","options":["The Three Hunters","The Grey Company","The Rangers of the North","The Swordbrothers"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Hard","name":"What waterfall did Boromir's funeral boat pass over on its way to the sea?","answer":"The Falls of Rauros","options":["The Falls of Rauros","The Falls of Nimrodel","The Bruinen Falls","The Falls of Ivrin"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Hard","name":"What horn, later found drifted ashore far downriver at Minas Tirith, revealed Boromir's fate to his father Denethor?","answer":"The Horn of Gondor, cloven in two","options":["The Horn of Gondor, cloven in two","Boromir's shield","His cloak-clasp","His broken sword"]},

{"leg":"2. The Hunt Across Rohan","difficulty":"Easy","name":"Roughly how long did Aragorn, Legolas, and Gimli run across Rohan without proper rest?","answer":"About four days and nights","options":["About four days and nights","A single night","Two weeks","One full month"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Easy","name":"Which of the Three Hunters was the keenest tracker, reading signs in the grass invisible to the others?","answer":"Aragorn","options":["Aragorn","Legolas","Gimli","None of them"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Medium","name":"Who did the Three Hunters meet riding across Rohan, whose company had just destroyed the orc-band?","answer":"Éomer and his Riders","options":["Éomer and his Riders","King Théoden himself","Gandalf the White","Faramir's Rangers"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Medium","name":"What did Éomer lend Aragorn, Legolas, and Gimli to speed their search after their meeting on the plains?","answer":"Horses (Hasufel and Arod)","options":["Horses (Hasufel and Arod)","A company of Riders","Provisions only","Rohirric armor"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Hard","name":"What first gave the Three Hunters hope Merry and Pippin had survived the battle with the Rohirrim?","answer":"Signs the hobbits had crawled away — cut bonds and small footprints","options":["Signs the hobbits had crawled away — cut bonds and small footprints","A message carved into a tree","Pippin's brooch lying in the ashes","An orc's confession"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Hard","name":"What was the name of the horse lent to Legolas, swift but wary of any hand but a Rohir's?","answer":"Arod","options":["Arod","Hasufel","Firefoot","Snowmane"]},

{"leg":"3. Fangorn & The White Wizard","difficulty":"Easy","name":"Who did the Three Hunters encounter in Fangorn Forest, at first mistaking him for Saruman?","answer":"Gandalf, returned as Gandalf the White","options":["Gandalf, returned as Gandalf the White","Saruman himself","Radagast the Brown","Treebeard"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Easy","name":"What color robes did Gandalf now wear, marking his transformation?","answer":"White","options":["White","Grey","Gold","Silver"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Medium","name":"What did Gandalf reveal about his battle with the Balrog, which the Three Hunters had believed fatal?","answer":"He fell into the abyss with it, fought it to the death atop Zirakzigil, and was sent back","options":["He fell into the abyss with it, fought it to the death atop Zirakzigil, and was sent back","He never actually fought the Balrog","He was rescued by Eagles before falling","He struck a bargain with the Balrog to survive"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Medium","name":"What news did Gandalf give the Three Hunters about Merry and Pippin's fate?","answer":"They were safe, in the care of the Ents in Fangorn","options":["They were safe, in the care of the Ents in Fangorn","They had been slain by orcs","They had already reached Isengard alone","They had fled toward Gondor"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Hard","name":"What was the name of Gandalf's horse, \"Lord of all Horses,\" who came to him unbidden in Rohan?","answer":"Shadowfax","options":["Shadowfax","Hasufel","Arod","Snowmane"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Hard","name":"Where did Gandalf say he must ride urgently, ahead of the others, to warn a king?","answer":"Edoras, to warn King Théoden","options":["Edoras, to warn King Théoden","Minas Tirith, to warn Denethor","Isengard, to confront Saruman","The Shire, to warn the hobbits"]},

{"leg":"4. The Battle of the Hornburg","difficulty":"Easy","name":"What fortress did Théoden's people retreat to for defense against Saruman's army?","answer":"Helm's Deep (the Hornburg)","options":["Helm's Deep (the Hornburg)","Edoras","Isengard","Dunharrow"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Easy","name":"What was Saruman's army at Helm's Deep primarily made up of?","answer":"Uruk-hai and Dunlending warriors","options":["Uruk-hai and Dunlending warriors","Trolls and Wargs","Corsairs of Umbar","The Nine Ringwraiths"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Medium","name":"Who arrived at dawn with Gandalf to break the siege of Helm's Deep?","answer":"Erkenbrand and his men","options":["Erkenbrand and his men","Éomer alone","The Ents of Fangorn","The Dead Men of Dunharrow"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Medium","name":"What did Saruman's forces use to blast a breach in the Deeping Wall?","answer":"Blasting-fire (a kind of gunpowder)","options":["Blasting-fire (a kind of gunpowder)","A battering ram","Catapults hurling boulders","Fell beasts clawing the stone"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Hard","name":"What forest mysteriously appeared in the valley below Helm's Deep by morning, trapping the fleeing remnants of Saruman's army?","answer":"A Huorn-wood","options":["A Huorn-wood","Fangorn Forest itself, transplanted","A grove planted overnight by Ents","An illusion cast by Gandalf"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Hard","name":"What did Aragorn shout down to the attacking host from atop the wall, before the final assault?","answer":"An offer of quarter if they abandoned Saruman and went home","options":["An offer of quarter if they abandoned Saruman and went home","A challenge to single combat","A demand for their surrender to Rohan","A curse in the Black Speech"]},

{"leg":"5. The Paths of the Dead","difficulty":"Easy","name":"What ancient, haunted road did Aragorn lead Legolas and Gimli through to reach Gondor swiftly?","answer":"The Paths of the Dead","options":["The Paths of the Dead","The Redhorn Gate","Cirith Ungol","The Gap of Rohan"]},
{"leg":"5. The Paths of the Dead","difficulty":"Easy","name":"Which mountain did the entrance to the Paths of the Dead lie beneath?","answer":"Dwimorberg (the Haunted Mountain)","options":["Dwimorberg (the Haunted Mountain)","Mount Mindolluin","Zirakzigil","Amon Sûl"]},
{"leg":"5. The Paths of the Dead","difficulty":"Medium","name":"What ancient oath had the spirits haunting the Paths of the Dead broken generations before, cursing them to remain?","answer":"An oath of allegiance to Isildur, which they failed to honor","options":["An oath of allegiance to Isildur, which they failed to honor","An oath never to take up arms again","An oath to guard the mountain forever","An oath sworn to Sauron and later regretted"]},
{"leg":"5. The Paths of the Dead","difficulty":"Medium","name":"What did Aragorn, as heir of Isildur, do to compel the Dead to finally fulfill their oath?","answer":"Summoned them to fight for him and be released","options":["Summoned them to fight for him and be released","Defeated their king in single combat","Offered them a blessing from Elrond","Bribed them with treasure"]},
{"leg":"5. The Paths of the Dead","difficulty":"Hard","name":"Who brought Aragorn a black banner made by Arwen, along with word urging him onto the Paths of the Dead?","answer":"Elladan and Elrohir (Elrond's sons)","options":["Elladan and Elrohir (Elrond's sons)","Legolas and Gimli","Halbarad and the Rangers of the North","Glorfindel"]},
{"leg":"5. The Paths of the Dead","difficulty":"Hard","name":"At what ancient stone did Aragorn formally summon the Army of the Dead to answer their oath?","answer":"The Stone of Erech","options":["The Stone of Erech","The Argonath","The Hallows of Rath Dínen","The Black Stone of Amon Sûl"]},

{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Easy","name":"What enemy fleet sailed up the Anduin toward the besieged city of Minas Tirith?","answer":"The Corsairs of Umbar","options":["The Corsairs of Umbar","The Swan Knights' fleet","The Ships of the Elves","The Black Fleet of Angmar"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Easy","name":"Whose banner did Aragorn unfurl aboard the captured ships, revealing his identity to the defenders of Gondor?","answer":"The banner of the King (made by Arwen)","options":["The banner of the King (made by Arwen)","The White Tree of Gondor's old standard","Boromir's personal banner","The banner of the Dúnedain Rangers"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Medium","name":"How did Aragorn and the Army of the Dead deal with the Corsairs' fleet before it could reach Minas Tirith?","answer":"They boarded and routed the ships at Pelargir","options":["They boarded and routed the ships at Pelargir","They sank the fleet with fire-arrows","They negotiated the Corsairs' surrender","They let the fleet pass and struck later"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Medium","name":"After the Corsairs were dealt with, whom did Aragorn finally release from their long oath?","answer":"The Army of the Dead","options":["The Army of the Dead","The captured Corsair slaves","The Rangers of the North","The Riders of Rohan"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Hard","name":"What port town on the Anduin did Aragorn and the Dead capture from the Corsairs?","answer":"Pelargir","options":["Pelargir","Umbar itself","Dol Amroth","Osgiliath"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Hard","name":"Who did Aragorn free from the Corsairs' captured ships, who then joined his march to Minas Tirith?","answer":"Enslaved men of Gondor's southern fiefs","options":["Enslaved men of Gondor's southern fiefs","Elves of Lothlórien","Dwarves of Erebor","Hobbits of the Shire"]},

{"leg":"7. The Black Gate","difficulty":"Easy","name":"Why did the Captains of the West march the remaining army to the Black Gate after Pelennor Fields?","answer":"To draw Sauron's Eye away from Frodo and Sam's approach to Mount Doom","options":["To draw Sauron's Eye away from Frodo and Sam's approach to Mount Doom","To conquer Mordor outright","To rescue prisoners held at the Gate","To negotiate a permanent peace"]},
{"leg":"7. The Black Gate","difficulty":"Easy","name":"What is the other name for the Black Gate of Mordor?","answer":"The Morannon","options":["The Morannon","Cirith Ungol","The Gate of the Dead","Durthang"]},
{"leg":"7. The Black Gate","difficulty":"Medium","name":"Who rode out from the Black Gate to parley with the Captains of the West, claiming to speak for Sauron?","answer":"The Mouth of Sauron","options":["The Mouth of Sauron","The Witch-king of Angmar","Gothmog, Lieutenant of Morgul","Sauron himself"]},
{"leg":"7. The Black Gate","difficulty":"Medium","name":"What false proof did the Mouth of Sauron produce to try to convince the Captains the quest had failed?","answer":"Frodo's mithril shirt, Sting, and his Elven cloak","options":["Frodo's mithril shirt, Sting, and his Elven cloak","The One Ring itself","A forged letter from Frodo","Sam's cooking gear"]},
{"leg":"7. The Black Gate","difficulty":"Hard","name":"How did the Captains of the West respond to the Mouth of Sauron's terms?","answer":"Rejected the terms outright and prepared for battle","options":["Rejected the terms outright and prepared for battle","Agreed to Sauron's terms to save the hobbits","Beheaded the Mouth of Sauron on the spot","Retreated immediately"]},
{"leg":"7. The Black Gate","difficulty":"Hard","name":"What ultimately gave the Captains of the West victory at the Black Gate, turning certain defeat into salvation?","answer":"The destruction of the One Ring at Mount Doom","options":["The destruction of the One Ring at Mount Doom","The arrival of the Elves of Lothlórien","A surprise attack by the Ents","Reinforcements from the Dwarves of Erebor"]},

{"leg":"8. The Return of the King","difficulty":"Easy","name":"What title did Aragorn formally claim after his coronation in Minas Tirith?","answer":"King Elessar","options":["King Elessar","King Isildur II","The White King","Lord of the Dúnedain"]},
{"leg":"8. The Return of the King","difficulty":"Easy","name":"Who placed the crown upon Aragorn's head at his coronation?","answer":"Gandalf","options":["Gandalf","Frodo","Faramir","Elrond"]},
{"leg":"8. The Return of the King","difficulty":"Medium","name":"Who did Aragorn marry shortly after his coronation, fulfilling a promise made long before?","answer":"Arwen Undómiel","options":["Arwen Undómiel","Éowyn of Rohan","Galadriel","Ioreth of Gondor"]},
{"leg":"8. The Return of the King","difficulty":"Medium","name":"What healing herb, once thought a mere weed, proved vital in curing the wounded after the siege?","answer":"Athelas (Kingsfoil)","options":["Athelas (Kingsfoil)","Lembas","Miruvor","Elanor"]},
{"leg":"8. The Return of the King","difficulty":"Hard","name":"What title did Faramir receive from King Elessar, along with lordship of Ithilien?","answer":"Prince of Ithilien","options":["Prince of Ithilien","Warden of the Black Gate","Lord of Osgiliath","Marshal of the Rammas"]},
{"leg":"8. The Return of the King","difficulty":"Hard","name":"What did Legolas and Gimli do together after the war's end, as a token of their friendship?","answer":"Legolas brought Gimli to see the Glittering Caves, and Gimli took Legolas into Fangorn","options":["Legolas brought Gimli to see the Glittering Caves, and Gimli took Legolas into Fangorn","They dueled for sport","They founded a joint kingdom","They sailed to Valinor together immediately"]}
];

const THREEHUNTERS_LEG_META = {
  "1. Amon Hen & The Breaking of the Fellowship": {
    shortName: "Amon Hen",
    enemy: { name: "Uglúk (Uruk-hai Captain)", icon: "emblem-uruk" },
    mapPoint: { x: 460, y: 350 },
    flavor: "Boromir lies dead, Frodo and Sam gone east alone, and Merry and Pippin taken captive. The Fellowship is broken — and you three alone must choose which road to follow."
  },
  "2. The Hunt Across Rohan": {
    shortName: "The Hunt Across Rohan",
    enemy: { name: "Grishnákh", icon: "emblem-uruk" },
    mapPoint: { x: 320, y: 410 },
    flavor: "Four days and nights the Three Hunters run, tireless, across the endless grass of the Riddermark, reading every broken blade of grass the orcs left behind."
  },
  "3. Fangorn & The White Wizard": {
    shortName: "Fangorn & The White Wizard",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 330, y: 460 },
    flavor: "The trail leads into the eaves of Fangorn — and there, among the ancient trees, an old man in white steps from the shadows, and for a heartbeat you fear the worst."
  },
  "4. The Battle of the Hornburg": {
    shortName: "The Battle of the Hornburg",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 270, y: 440 },
    flavor: "Saruman's army marches on Helm's Deep. Behind its ancient walls, you three take your stand alongside the Riders of Rohan through the longest night of the war."
  },
  "5. The Paths of the Dead": {
    shortName: "The Paths of the Dead",
    enemy: { name: "The King of the Dead", icon: "emblem-deadking" },
    mapPoint: { x: 430, y: 500 },
    flavor: "With Gondor besieged and no time to ride the long way round, Aragorn turns to the one road no living man dares take — the road beneath the mountain, where the dead still wait."
  },
  "6. Pelennor Fields & The Corsairs of Umbar": {
    shortName: "Pelennor Fields",
    enemy: { name: "The Corsairs of Umbar", icon: "emblem-corsairs" },
    mapPoint: { x: 560, y: 495 },
    flavor: "Down the Anduin come black-sailed ships bearing the enemy's reinforcements — until the ships turn out to fly a different banner altogether, and the tide of the battle turns."
  },
  "7. The Black Gate": {
    shortName: "The Black Gate",
    enemy: { name: "The Mouth of Sauron", icon: "emblem-mouthofsauron" },
    mapPoint: { x: 830, y: 400 },
    flavor: "With the city saved, the Captains of the West march not to safety but to Mordor's very door — a last, desperate gambit to hold Sauron's Eye on the battlefield, and off two small hobbits."
  },
  "8. The Return of the King": {
    shortName: "The Return of the King",
    enemy: { name: "Sauron (The Dark Lord)", icon: "emblem-eye" },
    mapPoint: { x: 580, y: 510 },
    flavor: "Sauron's Eye is thrown down and the Ring unmade. What is left is not battle but healing — and, at long last, a crowning in the White City."
  }
};

// ---------------------------------------------------------------------------
// Gandalf — from his own captivity at Isengard (which, in the books,
// happens before he even reaches Rivendell) through the passing of the
// Ring and his final departure from Middle-earth.
// ---------------------------------------------------------------------------
const GANDALF_QUESTIONS = [
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Easy","name":"Which fellow Wizard did Gandalf travel to Isengard to consult before the Council of Elrond?","answer":"Saruman the White","options":["Saruman the White","Radagast the Brown","Alatar the Blue","Pallando the Blue"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Easy","name":"What did Saruman do to Gandalf upon his arrival at Isengard?","answer":"Imprisoned him atop the tower of Orthanc","options":["Imprisoned him atop the tower of Orthanc","Welcomed him warmly and aided him","Turned him away at the gate","Poisoned his food"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Medium","name":"What title did Saruman claim for himself, revealing his ambition to rival Gandalf and Sauron alike?","answer":"Saruman of Many Colours","options":["Saruman of Many Colours","Saruman the Great","Saruman the Wise","Saruman the Undying"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Medium","name":"What did Saruman try to convince Gandalf to do regarding the One Ring?","answer":"Help him seize it for themselves, or at least learn where it was","options":["Help him seize it for themselves, or at least learn where it was","Destroy it immediately","Give it to Radagast for safekeeping","Send it to the Valar"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Hard","name":"What order of Wizards, along with Gandalf and Saruman, was sent to Middle-earth to oppose Sauron?","answer":"The Istari","options":["The Istari","The Maiar Guard","The White Council","The Valar's Envoys"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Hard","name":"What message had Radagast unwittingly delivered to Gandalf that lured him to Isengard in the first place?","answer":"A summons from Saruman requesting his aid","options":["A summons from Saruman requesting his aid","A warning about the Nazgûl","News of Bilbo's death","A map to the Shire"]},

{"leg":"2. Rescue by Gwaihir","difficulty":"Easy","name":"What great Eagle rescued Gandalf from the top of Orthanc?","answer":"Gwaihir the Windlord","options":["Gwaihir the Windlord","Landroval","Meneldor","Thorondor"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Easy","name":"Where did Gwaihir carry Gandalf after lifting him from Orthanc?","answer":"To Edoras","options":["To Edoras","Straight to Rivendell","To the Shire","To Minas Tirith"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Medium","name":"How had word reached the Eagles that Gandalf needed rescuing?","answer":"Radagast the Brown carried the message to Gwaihir","options":["Radagast the Brown carried the message to Gwaihir","Frodo sent a messenger bird","Saruman himself repented and called them","Elrond foresaw it and sent them"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Medium","name":"What horse did Gandalf acquire in Rohan shortly after his rescue, one that would become his steadfast companion?","answer":"Shadowfax","options":["Shadowfax","Hasufel","Snowmane","Firefoot"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Hard","name":"What did Gandalf say of Shadowfax's price when Théoden's Master of the Horse objected to giving him away?","answer":"That Shadowfax had chosen Gandalf, and no price could be set on him","options":["That Shadowfax had chosen Gandalf, and no price could be set on him","That he would pay for the horse in gold from Rivendell","That Théoden owed him a debt from a past favor","That Shadowfax was already Gandalf's by an old treaty"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Hard","name":"What was the effect of Gandalf's delay at Isengard on his journey to the Council of Elrond?","answer":"He arrived late, after Frodo already had","options":["He arrived late, after Frodo already had","He arrived early, well before Frodo","He arrived at exactly the same time as Frodo","He never made it to the Council at all"]},

{"leg":"3. Moria — The Fall into Shadow","difficulty":"Easy","name":"What ancient terror did Gandalf face alone on the Bridge of Khazad-dûm to let the Fellowship escape?","answer":"The Balrog (Durin's Bane)","options":["The Balrog (Durin's Bane)","The Watcher in the Water","A Cave Troll","Shelob"]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Easy","name":"What command did Gandalf famously give the Balrog on the bridge?","answer":"\"You shall not pass!\"","options":["\"You shall not pass!\"","\"Begone, foul spirit!\"","\"Flee, or be destroyed!\"","\"I command thee, halt!\""]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Medium","name":"What happened to the bridge and Gandalf as the Balrog fell?","answer":"Gandalf broke the bridge, but the Balrog's whip dragged him down into the abyss too","options":["Gandalf broke the bridge, but the Balrog's whip dragged him down into the abyss too","Gandalf escaped unharmed as the Balrog fell alone","The bridge collapsed on its own, sparing them both","Gandalf leapt after the Balrog willingly"]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Medium","name":"Where did Gandalf and the Balrog eventually land after their long fall?","answer":"In a deep subterranean lake far below Moria","options":["In a deep subterranean lake far below Moria","In the Sea of Rhûn","Back on the bridge itself","In the mines of Erebor"]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Hard","name":"What did Gandalf and the Balrog do after their fall, continuing their fight?","answer":"Fought their way back up through the depths, climbing the Endless Stair","options":["Fought their way back up through the depths, climbing the Endless Stair","Both drowned in the lake","Called a truce and parted ways","Were separated forever by the fall"]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Hard","name":"What was the name of the ancient, spiraling stair that led from the deepest roots of Moria up to the peak of Zirakzigil?","answer":"The Endless Stair","options":["The Endless Stair","The Stair of Cirith Ungol","The Winding Stair","The Stair of the Dead"]},

{"leg":"4. The Peak of Zirakzigil","difficulty":"Easy","name":"On what mountain peak did Gandalf's final battle with the Balrog take place?","answer":"Zirakzigil (Celebdil, the Silvertine)","options":["Zirakzigil (Celebdil, the Silvertine)","Caradhras","Methedras","Mount Mindolluin"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Easy","name":"What happened to Gandalf after he defeated the Balrog atop the peak?","answer":"He died, and his body lay upon the mountaintop","options":["He died, and his body lay upon the mountaintop","He fell unconscious but recovered on his own","He was captured by eagles","He immediately returned to Rivendell"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Medium","name":"Who was sent to retrieve Gandalf from the mountaintop and bring him back to life?","answer":"Gwaihir the Windlord","options":["Gwaihir the Windlord","Radagast the Brown","Galadriel, in person","Elrond, in person"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Medium","name":"Where was Gandalf taken to recover and be clothed anew after his return from death?","answer":"Lothlórien","options":["Lothlórien","Rivendell","The Shire","Minas Tirith"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Hard","name":"What new name and station did Gandalf take on after his resurrection, replacing Saruman's former rank?","answer":"Gandalf the White","options":["Gandalf the White","Gandalf the Grey (unchanged)","Gandalf Stormcrow","Gandalf the Elder"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Hard","name":"How did Gandalf describe the time he spent \"sent back\" before waking on the mountaintop?","answer":"He wandered outside time, remembering little of it","options":["He wandered outside time, remembering little of it","He slept exactly one full year","He spent the time in the Halls of Mandos consciously","He remained fully conscious the entire time"]},

{"leg":"5. Fangorn — The White Rider","difficulty":"Easy","name":"Who did Gandalf reunite with in Fangorn Forest after his return?","answer":"Aragorn, Legolas, and Gimli","options":["Aragorn, Legolas, and Gimli","Frodo and Sam","Merry and Pippin, only","Théoden and Éomer"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Easy","name":"What did Gandalf reveal to his old companions about Merry and Pippin's fate?","answer":"They were safe with the Ents","options":["They were safe with the Ents","They had been killed","They had reached Minas Tirith","They were still captive"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Medium","name":"What urgent message did Gandalf bring, prompting the company to ride swiftly to Edoras?","answer":"That King Théoden was under Saruman's malign influence and needed to be freed","options":["That King Théoden was under Saruman's malign influence and needed to be freed","That Rohan had already fallen to Mordor","That Saruman had abandoned Isengard entirely","That Frodo needed rescue immediately"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Medium","name":"What did the Three Hunters notice right away about Gandalf's transformed appearance?","answer":"He was clothed all in white and seemed more powerful than before","options":["He was clothed all in white and seemed more powerful than before","He looked much older and frailer","He no longer carried a staff","He had grown a new, longer beard only"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Hard","name":"Which of the Three Hunters first recognized Gandalf despite his transformed appearance?","answer":"Aragorn","options":["Aragorn","Legolas","Gimli","None of them recognized him at first"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Hard","name":"What did Gandalf say had changed about his role and purpose since his death and return?","answer":"He was sent back with greater purpose, to finish his task","options":["He was sent back with greater purpose, to finish his task","He no longer had any interest in the Ring's fate","He now served Saruman's old order directly","He had lost most of his former power"]},

{"leg":"6. The Fall of Saruman","difficulty":"Easy","name":"What did Gandalf strip from Saruman when he confronted him atop the ruined Orthanc?","answer":"His staff and his authority as head of the Wizards' order","options":["His staff and his authority as head of the Wizards' order","His voice entirely","His memories","His White robes only, nothing else"]},
{"leg":"6. The Fall of Saruman","difficulty":"Easy","name":"What persuasive power did Saruman still retain even after his fall, nearly swaying Théoden and Gimli?","answer":"The Voice of Saruman","options":["The Voice of Saruman","A ring of invisibility","A palantír's compulsion","Illusion magic"]},
{"leg":"6. The Fall of Saruman","difficulty":"Medium","name":"What object, precious and dangerous, did Gríma Wormtongue throw down from Orthanc at Gandalf's company?","answer":"The palantír of Orthanc","options":["The palantír of Orthanc","A vial of poison","Saruman's staff","A dagger meant for Gandalf"]},
{"leg":"6. The Fall of Saruman","difficulty":"Medium","name":"Who caught the palantír after it was thrown down from the tower?","answer":"Pippin","options":["Pippin","Gandalf","Aragorn","Gimli"]},
{"leg":"6. The Fall of Saruman","difficulty":"Hard","name":"What did Gandalf do with the dangerous palantír to keep it out of the wrong hands, at least for a time?","answer":"Took charge of it himself and kept it covered","options":["Took charge of it himself and kept it covered","Destroyed it immediately","Gave it to Théoden for safekeeping","Threw it into the floodwaters of Isengard"]},
{"leg":"6. The Fall of Saruman","difficulty":"Hard","name":"What choice did Saruman refuse when Gandalf offered him a way out of Orthanc, which might have redeemed him at least partly?","answer":"He refused to repent and surrender, choosing to remain in his tower","options":["He refused to repent and surrender, choosing to remain in his tower","He accepted immediately and left with Gandalf","He asked to join the Fellowship instead","He demanded to be made a Ringwraith"]},

{"leg":"7. The Siege of Minas Tirith","difficulty":"Easy","name":"Which city did Gandalf ride to defend, arriving with Pippin ahead of the coming siege?","answer":"Minas Tirith","options":["Minas Tirith","Edoras","Osgiliath","Dol Amroth"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Easy","name":"Who was the Steward of Gondor that Gandalf clashed with over the city's defense and his despairing rule?","answer":"Denethor II","options":["Denethor II","Boromir","Faramir","Beregond"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Medium","name":"What did Gandalf do to stop Denethor from burning himself and the wounded Faramir alive on a pyre?","answer":"Rode in and physically intervened, saving Faramir","options":["Rode in and physically intervened, saving Faramir","Negotiated with Denethor peacefully","Sent Pippin to fetch Aragorn","Arrived too late to stop it"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Medium","name":"When the Witch-king broke the Great Gate of Minas Tirith and rode in alone, who stood to face him?","answer":"Gandalf, on Shadowfax","options":["Gandalf, on Shadowfax","Denethor","Beregond","Pippin"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Hard","name":"What interrupted the confrontation between Gandalf and the Witch-king at the gate, drawing the Witch-king away?","answer":"The horns of the Rohirrim arriving at dawn","options":["The horns of the Rohirrim arriving at dawn","A message from Sauron recalling him","The sudden appearance of the Army of the Dead","Denethor's death by fire"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Hard","name":"What battering ram, named for a demon of the underworld, broke the Great Gate of Minas Tirith?","answer":"Grond","options":["Grond","Angrist","Durendal","Belthronding"]},

{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Easy","name":"What strategy did Gandalf urge the Captains of the West to adopt after the siege of Minas Tirith was broken?","answer":"March on the Black Gate to draw Sauron's attention away from Frodo","options":["March on the Black Gate to draw Sauron's attention away from Frodo","Fortify Minas Tirith and wait","Retreat to Rohan to regroup","Sue for peace with Sauron"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Easy","name":"What happened to the One Ring at Mount Doom, ending Sauron's power?","answer":"It fell into the fire and was destroyed","options":["It fell into the fire and was destroyed","It was thrown into the sea","It was hidden away forever","It was given back to Sauron"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Medium","name":"What happened to Sauron's armies at the Black Gate the moment the Ring was destroyed?","answer":"They broke, fled, or were swallowed as Sauron's power collapsed","options":["They broke, fled, or were swallowed as Sauron's power collapsed","They fought on unaffected","They surrendered formally","They turned on each other"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Medium","name":"Who did Gandalf personally fly to rescue from the slopes of Mount Doom after the Ring's destruction?","answer":"Frodo and Sam","options":["Frodo and Sam","Aragorn and Legolas","Merry and Pippin","Denethor"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Hard","name":"Which Eagles joined Gwaihir in the rescue flight to Mount Doom?","answer":"Landroval and Meneldor","options":["Landroval and Meneldor","Thorondor and Meneldor","Radagast's eagles, unnamed","No other eagles joined him"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Hard","name":"What did Gandalf ultimately sail upon at the very end of the Third Age, departing Middle-earth from the Grey Havens?","answer":"An Elven ship bound for Valinor","options":["An Elven ship bound for Valinor","A Gondorian warship","Círdan's personal barge, staying in Middle-earth","He never sailed West at all"]}
];

const GANDALF_LEG_META = {
  "1. Isengard — Betrayed by Saruman": {
    shortName: "Isengard — Betrayed",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 250, y: 480 },
    flavor: "You ride to Isengard seeking counsel from Saruman the White, head of your order — and find instead a captor. The White Wizard's true colors, it seems, are no longer white at all."
  },
  "2. Rescue by Gwaihir": {
    shortName: "Rescue by Gwaihir",
    enemy: { name: "The Nazgûl (scouting below)", icon: "emblem-nazgul" },
    mapPoint: { x: 280, y: 430 },
    flavor: "Trapped on the pinnacle of Orthanc with no stair down, you have only the sky and a desperate hope that word of your plight has reached a very old friend."
  },
  "3. Moria — The Fall into Shadow": {
    shortName: "Moria — The Fall",
    enemy: { name: "Durin's Bane (The Balrog)", icon: "emblem-balrog" },
    mapPoint: { x: 400, y: 230 },
    flavor: "On the Bridge of Khazad-dûm, you turn to face the terror that has hunted the Fellowship through the dark — alone, so the others may run."
  },
  "4. The Peak of Zirakzigil": {
    shortName: "The Peak of Zirakzigil",
    enemy: { name: "Durin's Bane (The Balrog)", icon: "emblem-balrog" },
    mapPoint: { x: 420, y: 195 },
    flavor: "At the world's roof, upon a peak of eternal snow, the fight that began on the bridge of Moria finally ends — and something in you ends with it, and begins again."
  },
  "5. Fangorn — The White Rider": {
    shortName: "Fangorn — The White Rider",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 330, y: 460 },
    flavor: "Reborn and renamed, you step from the trees of Fangorn to meet three old companions — who, for one heart-stopping moment, mistake you for your old rival."
  },
  "6. The Fall of Saruman": {
    shortName: "The Fall of Saruman",
    enemy: { name: "Gríma Wormtongue", icon: "emblem-wormtongue" },
    mapPoint: { x: 260, y: 468 },
    flavor: "The wizard who once imprisoned you is himself imprisoned now — trapped in his flooded tower, stripped of allies, with only his sniveling servant left to turn against him."
  },
  "7. The Siege of Minas Tirith": {
    shortName: "The Siege of Minas Tirith",
    enemy: { name: "The Witch-king of Angmar", icon: "emblem-witchking" },
    mapPoint: { x: 560, y: 495 },
    flavor: "Mordor's armies break upon the White City's walls, and its Lord Steward's mind breaks with them. You alone stand between the Witch-king and the city's final gate."
  },
  "8. The Black Gate & The Passing of the Ring": {
    shortName: "The Black Gate",
    enemy: { name: "Sauron (The Dark Lord)", icon: "emblem-eye" },
    mapPoint: { x: 830, y: 400 },
    flavor: "The last throw of the dice: march the remnant of the West's strength to Mordor's door itself, and buy Frodo the only thing left to give him — time."
  }
};

const JOURNEYS = {
  FrodoSam: {
    label: "Frodo & Sam",
    icon: "portrait-frodosam",
    blurb: "Ring-bearer and gardener, master and truest friend — one bears the weight of the Ring, the other refuses to let him bear it alone.",
    questions: FRODOSAM_QUESTIONS,
    legMeta: FRODOSAM_LEG_META
  },
  MerryPippin: {
    label: "Merry & Pippin",
    icon: "portrait-merrypippin",
    blurb: "Two mischievous cousins of the Shire, swept into a war far bigger than themselves — and growing, leg by leg, into heroes neither expected to become.",
    questions: MERRYPIPPIN_QUESTIONS,
    legMeta: MERRYPIPPIN_LEG_META
  },
  ThreeHunters: {
    label: "Aragorn, Legolas & Gimli",
    icon: "portrait-threehunters",
    blurb: "Ranger, Elf, and Dwarf — the Three Hunters, bound by an unbreakable friendship and a relentless chase across Middle-earth.",
    questions: THREEHUNTERS_QUESTIONS,
    legMeta: THREEHUNTERS_LEG_META
  },
  Gandalf: {
    label: "Gandalf",
    icon: "portrait-gandalf",
    blurb: "A wizard of the Istari, fallen and reborn, whose long game against the Shadow spans the entire War of the Ring.",
    questions: GANDALF_QUESTIONS,
    legMeta: GANDALF_LEG_META
  }
};

window.LOTR_DATA = { JOURNEYS };
})();
