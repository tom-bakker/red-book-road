// ============================================================================
// data.js — All game content lives here, separate from engine and render
// code, per the "keep level/dialogue/item data as JSON separate from code"
// rule. Plain script (no ES modules) so this still works if the project is
// ever opened straight off disk via file:// as well as when it's served
// properly — see README for why modules/fetch of local JSON are avoided.
// ============================================================================
'use strict';

(function(){
'use strict';
const RAW_QUESTIONS = [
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
];;

const LEG_META = {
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
};;

const CHAR_META = {
  Frodo: { label: "Frodo Baggins", icon: "portrait-frodo", blurb: "Ring-bearer of the Shire. Steady, watchful, and quietly stubborn — burdened but unbroken." },
  Sam:   { label: "Samwise Gamgee", icon: "portrait-sam", blurb: "Gardener, cook, and truest of friends. Never one to leave his master's side, whatever comes." }
};;

window.LOTR_DATA = { RAW_QUESTIONS, LEG_META, CHAR_META };
})();
