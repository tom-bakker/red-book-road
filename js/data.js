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
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Easy","name":"What was the pool beneath Henneth Annûn where Gollum was captured fishing?","answer":"The Forbidden Pool (Pool of Henneth Annûn)","options":["Lake Evendim","Nen Hithoel","The Forbidden Pool (Pool of Henneth Annûn)","Mirrormere"]},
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
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Hard","name":"On what date in Middle-earth history was the One Ring destroyed and Sauron defeated?","answer":"March 25","options":["March 25","April 12","September 22","May 1"]},
// --- Expansion batch: brings every leg up to 15 questions, researched from tolkiengateway.net ---
// 1. The Shire & Old Forest
{"leg":"1. The Shire & Old Forest","difficulty":"Easy","name":"Who was Frodo's devoted gardener and closest companion who set out with him from Bag End?","answer":"Samwise Gamgee","options":["Samwise Gamgee","Meriadoc Brandybuck","Peregrin Took","Fredegar Bolger"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Easy","name":"What river forms the eastern border of the Shire, crossed by the hobbits via the Bucklebury Ferry?","answer":"The Brandywine","options":["The Brandywine","The Withywindle","The Shirebourn","The Water"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Medium","name":"What was the name of Frodo's father, who drowned with his wife in a boating accident on the Brandywine?","answer":"Drogo Baggins","options":["Drogo Baggins","Bungo Baggins","Otho Baggins","Rorimac Brandybuck"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Medium","name":"On what date did Bilbo vanish from his own eleventy-first birthday party using the One Ring?","answer":"September 22","options":["September 22","October 6","December 25","June 30"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Hard","name":"What was the name of the river flowing through the Old Forest, on whose bank Old Man Willow grew?","answer":"The Withywindle","options":["The Withywindle","The Shirebourn","The Brandywine","The Entwash"]},
{"leg":"1. The Shire & Old Forest","difficulty":"Hard","name":"Who was the Mayor of Michel Delving at the time Frodo departed from the Shire?","answer":"Will Whitfoot","options":["Will Whitfoot","Odo Proudfoot","Flambard Bracegirdle","Hugo Bracegirdle"]},
// 2. Bree & Weathertop
{"leg":"2. Bree & Weathertop","difficulty":"Easy","name":"How many hobbit companions had joined Frodo by the time the group arrived in Bree?","answer":"Three","options":["Two","Three","Four","Five"]},
{"leg":"2. Bree & Weathertop","difficulty":"Easy","name":"What was the name of the pony bought in Bree to replace the company's stolen mounts, and later kept by Sam?","answer":"Bill","options":["Bill","Bumpkin","Asfaloth","Bracken"]},
{"leg":"2. Bree & Weathertop","difficulty":"Easy","name":"What fatal mistake did Frodo make atop Weathertop that made him visible to the Ringwraiths in their own world?","answer":"He put on the One Ring","options":["He put on the One Ring","He lit a torch","He shouted his true name","He drew Sting and charged"]},
{"leg":"2. Bree & Weathertop","difficulty":"Medium","name":"Which shady Bree-man, later exposed as an agent of the enemy, sold Frodo's company an old pony after their own were driven off?","answer":"Bill Ferny","options":["Bill Ferny","Harry Goatleaf","Barliman Butterbur","Bob"]},
{"leg":"2. Bree & Weathertop","difficulty":"Medium","name":"By what month had Gandalf's forgotten letter urged Frodo to leave the Shire, warning he might not return in time?","answer":"July","options":["July","June","August","September"]},
{"leg":"2. Bree & Weathertop","difficulty":"Hard","name":"What was the name of Barliman Butterbur's hobbit servant at The Prancing Pony, distinct from the stable-hand Bob?","answer":"Nob","options":["Nob","Mat","Harry","Rowlie"]},
{"leg":"2. Bree & Weathertop","difficulty":"Hard","name":"How many Ringwraiths took part in the assault on the hobbits' camp atop Weathertop?","answer":"Five","options":["Four","Five","Eight","Nine"]},
{"leg":"2. Bree & Weathertop","difficulty":"Hard","name":"What did Frodo cry out in Elvish as he was struck down by the Witch-king on Weathertop?","answer":"O Elbereth! Gilthoniel!","options":["O Elbereth! Gilthoniel!","Aiya Eärendil!","Namárië!","Mae govannen!"]},
// 3. Rivendell & The Council
{"leg":"3. Rivendell & The Council","difficulty":"Easy","name":"What is the Elvish name for the valley and refuge of Rivendell?","answer":"Imladris","options":["Imladris","Lothlórien","Eryn Lasgalen","Ost-in-Edhil"]},
{"leg":"3. Rivendell & The Council","difficulty":"Easy","name":"Who was Elrond's daughter, an Elf-maiden dwelling in Rivendell during Frodo's stay?","answer":"Arwen","options":["Arwen","Idril","Lúthien","Nimrodel"]},
{"leg":"3. Rivendell & The Council","difficulty":"Medium","name":"At the Council of Elrond, which wizard revealed that he had been imprisoned atop Orthanc by Saruman?","answer":"Gandalf","options":["Gandalf","Radagast","Elrond","Saruman"]},
{"leg":"3. Rivendell & The Council","difficulty":"Medium","name":"Which Man of Gondor came to the Council of Elrond seeking to interpret a prophetic dream about a broken sword and a halfling?","answer":"Boromir","options":["Boromir","Faramir","Denethor","Imrahil"]},
{"leg":"3. Rivendell & The Council","difficulty":"Hard","name":"What was the name of the Rivendell hall filled with song and firelight where Frodo was reunited with Bilbo after his recovery?","answer":"The Hall of Fire","options":["The Hall of Fire","The Council Chamber","The Hall of Records","The Golden Hall"]},
{"leg":"3. Rivendell & The Council","difficulty":"Hard","name":"What were the names of Elrond's twin sons, who were away hunting Orcs in the Misty Mountains during the Council?","answer":"Elladan and Elrohir","options":["Elladan and Elrohir","Amrothos and Erchirion","Celegorm and Curufin","Gildor and Glorfindel"]},
{"leg":"3. Rivendell & The Council","difficulty":"Hard","name":"What broken relic, displayed at the Council of Elrond, confirmed part of Boromir's dream concerning 'the Sword that was broken'?","answer":"The Shards of Narsil","options":["The Shards of Narsil","The Ring of Barahir","The Elendilmir","The Horn of Gondor"]},
// 4. Misty Mountains & Moria
{"leg":"4. Misty Mountains & Moria","difficulty":"Easy","name":"What was the ancient Dwarf-kingdom, also called Khazad-dûm, that the Fellowship traveled through beneath the Misty Mountains?","answer":"Moria","options":["Moria","Erebor","Nogrod","Belegost"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Easy","name":"Which member of the Fellowship was eager to enter Moria to seek news of his kinsfolk?","answer":"Gimli","options":["Gimli","Legolas","Boromir","Aragorn"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Medium","name":"What piece of armour, secretly worn beneath his clothes, saved Frodo from a deadly spear-thrust by a cave-troll in Moria?","answer":"A mithril shirt","options":["A mithril shirt","An Elven cloak","A dwarf-made helm","A Rivendell blade"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Medium","name":"What did Peregrin Took drop down an old well in Moria, provoking Gandalf's rebuke of 'Fool of a Took'?","answer":"A stone","options":["A stone","A torch","His pack","A coin"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Hard","name":"What magical substance, visible only by starlight or moonlight, formed the inscription on the Doors of Durin?","answer":"Ithildin","options":["Ithildin","Mithril","Galvorn","Silverlode"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Hard","name":"What did Gimli show Frodo and Sam reflected in the still waters of Mirrormere near Moria's East-gate?","answer":"Durin's Crown","options":["Durin's Crown","The Evening Star","Eärendil's light","The Silmaril"]},
{"leg":"4. Misty Mountains & Moria","difficulty":"Hard","name":"Where was Balin killed by an orc-archer's arrow, having gone out alone and unguarded?","answer":"At the shore of Mirrormere","options":["At the shore of Mirrormere","In the Chamber of Mazarbul","At the West-gate","On the Bridge of Khazad-dûm"]},
// 5. Lothlórien & Amon Hen
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Easy","name":"What is the name of the great golden-leaved trees unique to the woods of Lothlórien?","answer":"Mallorn","options":["Mallorn","Huorn","Ent-tree","Fangorn"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Easy","name":"What magical basin did Galadriel use to show Frodo and Sam visions of things that may yet come to pass?","answer":"The Mirror of Galadriel","options":["The Mirror of Galadriel","The Palantír","The Phial of Galadriel","A silver ewer"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Easy","name":"Where did the Fellowship sleep during their first night in Lothlórien, built high in the branches of the trees?","answer":"On flets (talan)","options":["On flets (talan)","In caves","In longhouses","In tents"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Medium","name":"Why was the entire Fellowship, including Legolas, blindfolded before being led into the heart of Lothlórien?","answer":"Because Gimli refused to be blindfolded alone","options":["Because Gimli refused to be blindfolded alone","Because Elves feared spies among them","Because it was Elven law for all outsiders","Because Frodo demanded it to protect the Ring"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Medium","name":"What was the name of the great Elven city, built amid mighty mallorn trees, where Celeborn and Galadriel held their court?","answer":"Caras Galadhon","options":["Caras Galadhon","Minas Anor","Tirion","Ost-in-Edhil"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Hard","name":"When Frodo offered Galadriel the One Ring, what did she declare she would do instead of taking it?","answer":"Remain Galadriel, and diminish","options":["Remain Galadriel, and diminish","Take it and rule all","Destroy it herself","Give it to Celeborn"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Hard","name":"What was the name of the hill of 'hearing' that stood opposite Amon Hen on the eastern bank of the Anduin?","answer":"Amon Lhaw","options":["Amon Lhaw","Amon Sûl","Amon Din","Tol Brandir"]},
{"leg":"5. Lothlórien & Amon Hen","difficulty":"Hard","name":"What was the name of the sheer, unclimbable island of rock in the Anduin near the Falls of Rauros, close to Amon Hen?","answer":"Tol Brandir","options":["Tol Brandir","Cair Andros","Tolfalas","The Argonath"]},
// 6. Rohan, Isengard & Helm's Deep
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Easy","name":"What is the name of the horse-people of Rohan, renowned as the finest riders in Middle-earth?","answer":"The Rohirrim","options":["The Rohirrim","The Rangers","The Dúnedain","The Éothéod"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Easy","name":"What was the name of Saruman's tall black tower at the centre of Isengard?","answer":"Orthanc","options":["Orthanc","Barad-dûr","Minas Morgul","Dol Guldur"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Medium","name":"Who was Théoden's niece, a shieldmaiden of Rohan who longed to ride to war rather than be left behind?","answer":"Éowyn","options":["Éowyn","Idis","Freda","Elfhild"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Medium","name":"What was the name of Théoden's son, mortally wounded defending the Fords of Isen before the Fellowship reached Rohan?","answer":"Théodred","options":["Théodred","Éomund","Elfhelm","Erkenbrand"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Hard","name":"Who was the doorward of Meduseld who required Aragorn and his companions to surrender their weapons before meeting Théoden?","answer":"Háma","options":["Háma","Gamling","Erkenbrand","Widfara"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Hard","name":"After which legendary King of Rohan, said to have slain Orcs with his bare hands, were the Hornburg and Helm's Deep named?","answer":"Helm Hammerhand","options":["Helm Hammerhand","Eorl the Young","Brego","Fréaláf Hildeson"]},
{"leg":"6. Rohan, Isengard & Helm's Deep","difficulty":"Hard","name":"What was the name of the outer trench and rampart before Helm's Deep, breached by Saruman's forces during the battle?","answer":"Helm's Dike","options":["Helm's Dike","The Deeping Wall","The Rammas Echor","Entwash Dike"]},
// 7. Dead Marshes & Ithilien
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Easy","name":"What eerie sight did Gollum warn Frodo and Sam not to look at or touch within the pools of the Dead Marshes?","answer":"The faces of dead warriors","options":["The faces of dead warriors","Will-o'-the-wisps","Sleeping Orcs","Sunken treasure"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Easy","name":"What nicknames did Sam give to Gollum's two quarrelling personalities?","answer":"Slinker and Stinker","options":["Slinker and Stinker","Sneak and Snarl","Grim and Grub","Snaga and Sméagol"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Medium","name":"What dish did Sam prepare using two coneys in Ithilien, wishing aloud that he also had potatoes?","answer":"Stewed rabbit","options":["Stewed rabbit","Mushroom soup","Fish stew","Venison pie"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Medium","name":"Under Gondorian law, what was the penalty for anyone found looking into the Forbidden Pool without leave?","answer":"Death","options":["Death","Banishment from Ithilien","Imprisonment","A heavy fine"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Medium","name":"What kind of gift, cut from a wood beloved of Gondor's woodwrights, did Faramir give Frodo and Sam as they left Ithilien?","answer":"Walking-staves of lebethron","options":["Walking-staves of lebethron","Elven travelling cloaks","Extra lembas bread","Coils of Elven rope"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Hard","name":"Which two Rangers of Ithilien stood guard over Frodo and Sam at Henneth Annûn while Faramir led an ambush nearby?","answer":"Mablung and Damrod","options":["Mablung and Damrod","Anborn and Damrod","Mablung and Anborn","Beregond and Anborn"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Hard","name":"What term did Gollum use for the flickering lights that appeared over the Dead Marshes at night?","answer":"Candles of corpses","options":["Candles of corpses","Marsh-fire","The Dead-lights","Will-o'-the-wisps"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Hard","name":"Which enemy soldiers, marching to reinforce Mordor, did Faramir's Rangers ambush in North Ithilien on the day Frodo and Sam were captured?","answer":"The Haradrim","options":["The Haradrim","The Easterlings","The Corsairs of Umbar","Orcs of Cirith Ungol"]},
{"leg":"7. Dead Marshes & Ithilien","difficulty":"Hard","name":"Which Ranger, stationed to guard the Forbidden Pool, nearly shot Gollum before Frodo intervened?","answer":"Anborn","options":["Anborn","Damrod","Mablung","Beregond"]},
// 8. Gondor & Minas Tirith
{"leg":"8. Gondor & Minas Tirith","difficulty":"Easy","name":"What withered symbol of Gondor's kingship stood in the Court of the Fountain in Minas Tirith?","answer":"The White Tree","options":["The White Tree","The Argonath","The Silver Rod","The Steward's Chair"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Easy","name":"What token, sent only in the direst need, did Denethor dispatch to Rohan to summon Théoden's aid?","answer":"The Red Arrow","options":["The Red Arrow","The White Rod","The Steward's Seal","The Horn of Gondor"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Medium","name":"What chain of signal fires, lit across the mountains, was used to summon Rohan's aid to Gondor?","answer":"The Beacons of Gondor","options":["The Beacons of Gondor","The Watch-fires of Amon Dîn","The Red Arrow","The Horns of the Mark"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Medium","name":"What task did Denethor send Faramir to perform that led to him being grievously wounded and borne back on a bier?","answer":"Defend Osgiliath","options":["Defend Osgiliath","Ride to Rohan for aid","Guard the Paths of the Dead","Escort Éowyn to safety"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Medium","name":"What was the name of the healing house in Minas Tirith where Éowyn, Merry, and Faramir were treated after the battle?","answer":"The Houses of Healing","options":["The Houses of Healing","The Infirmary of the Citadel","The Court of the Fountain","The Halls of Mending"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Hard","name":"During the siege, what gruesome projectiles did the forces of Mordor catapult over the walls of Minas Tirith to demoralize its defenders?","answer":"The heads of slain soldiers","options":["The heads of slain soldiers","Flaming boulders","Diseased carcasses","Poisoned arrows"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Hard","name":"What was the name of the great outer wall enclosing the Pelennor Fields, breached by Sauron's forces before the siege reached the city gates?","answer":"The Rammas Echor","options":["The Rammas Echor","The Deeping Wall","Helm's Dike","The Anórien Wall"]},
{"leg":"8. Gondor & Minas Tirith","difficulty":"Hard","name":"What sound broke the tension at dawn, just before the horns of the Rohirrim, as the Witch-king prepared to enter the broken Gate of Minas Tirith?","answer":"The crowing of a cock","options":["The crowing of a cock","The howl of wolves","A clap of thunder","The cry of an eagle"]},
// 9. Cirith Ungol, Mordor & Mount Doom
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Easy","name":"Who carried Frodo on his back up the final slopes of Mount Doom when Frodo could no longer walk?","answer":"Sam","options":["Sam","Gollum","Gandalf","Aragorn"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Easy","name":"What did Frodo and Sam disguise themselves as, using cast-off gear, to cross the plains of Mordor undetected?","answer":"Orcs","options":["Orcs","Rangers","Corsairs of Umbar","Haradrim"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Medium","name":"Believing Frodo to be dead from Shelob's poison, what did Sam decide to do with the One Ring?","answer":"Take it and continue the quest himself","options":["Take it and continue the quest himself","Destroy it immediately","Bury it beside Frodo","Give it to Gollum"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Medium","name":"At the very brink of the Cracks of Doom, what did Frodo unexpectedly declare, refusing to destroy the Ring?","answer":"He claimed the Ring as his own","options":["He claimed the Ring as his own","He threw the Ring at Gollum","He begged Sam to take it","He handed it to Gollum"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Medium","name":"How did Gollum finally reclaim the One Ring from Frodo at the Cracks of Doom?","answer":"By biting off Frodo's finger","options":["By biting off Frodo's finger","By wrestling it from his hand","By tricking him into giving it up","By stabbing him and taking it"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Hard","name":"What rumor about a mysterious intruder spread fear among the Orc-garrisons of Mordor after Sam's fight with Shelob?","answer":"A great Elf-warrior was loose in the land","options":["A great Elf-warrior was loose in the land","The Dark Lord had returned in disguise","A Nazgûl had gone rogue","A dragon had entered Mordor"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Hard","name":"What was the Sindarin name for Shelob's lair, the tunnel through which Frodo and Sam passed?","answer":"Torech Ungol","options":["Torech Ungol","Cirith Gorgor","Morgul Vale","Udûn"]},
{"leg":"9. Cirith Ungol, Mordor & Mount Doom","difficulty":"Hard","name":"What was the name of the ash-covered volcanic plateau of Mordor that Frodo and Sam had to cross to reach Mount Doom?","answer":"Gorgoroth","options":["Gorgoroth","Nurn","Udûn","Lithlad"]}
];

// mapPoint and mapRoad are pixel positions on assets/maps/middle-earth.webp.
// mapRoad lists the bends between the previous leg's stop and this one.
const FRODOSAM_LEG_META = {
  "1. The Shire & Old Forest": {
    shortName: "The Shire & Old Forest",
    enemy: { name: "Black Riders (Nazgûl)", icon: "emblem-nazgul" },
    mapPoint: { x: 334, y: 233 },
    flavor: "Your journey begins. Leaving Bag End behind, you and your companions slip quietly out of Hobbiton toward the wilds of the Old Forest.",
    // Illustrated battle art: names of files in assets/backdrops and assets/sprites.
    scene: { backdrop: "shire", player: "frodo-sam", enemy: "black-rider" }
  },
  "2. Bree & Weathertop": {
    shortName: "Bree & Weathertop",
    enemy: { name: "The Witch-king of Angmar", icon: "emblem-witchking" },
    mapPoint: { x: 521, y: 203 },
    // By the painted road to Bree, then on to Weathertop.
    mapRoad: [[352, 229], [376, 218], [405, 213], [428, 214], [444, 220], [462, 216], [478, 205], [500, 202]],
    flavor: "Beyond the Shire's borders the road grows wary. Ahead lies the walled town of Bree, and the dark hill of Weathertop beyond it.",
    scene: { backdrop: "weathertop", player: "frodo-sam", enemy: "witch-king" }
  },
  "3. Rivendell & The Council": {
    shortName: "Rivendell & The Council",
    enemy: { name: "The Nine Ringwraiths", icon: "emblem-ninewraiths" },
    mapPoint: { x: 646, y: 215 },
    mapRoad: [[546, 202], [570, 206], [592, 215], [618, 216]],
    flavor: "Wounded and pursued, you flee east along the Road, chased by shadow, until the hidden valley of Rivendell opens before you.",
    scene: { backdrop: "rivendell", player: "frodo-sam", enemy: "nine-ringwraiths" }
  },
  "4. Misty Mountains & Moria": {
    shortName: "Misty Mountains & Moria",
    enemy: { name: "Durin's Bane (The Balrog)", icon: "emblem-balrog" },
    mapPoint: { x: 640, y: 338 },
    // Down the mountains' western side to the gates of Moria.
    mapRoad: [[670, 214], [679, 230], [660, 250], [634, 266], [610, 284], [601, 306], [608, 328]],
    flavor: "The Fellowship turns south along the mountains for the high pass of Caradhras — but the mountain refuses them, and the road turns instead into darkness underground.",
    scene: { backdrop: "moria", player: "frodo-sam", enemy: "balrog" }
  },
  "5. Lothlórien & Amon Hen": {
    shortName: "Lothlórien & Amon Hen",
    enemy: { name: "Uglúk (Uruk-hai Captain)", icon: "emblem-uruk" },
    mapPoint: { x: 797, y: 336 },
    mapRoad: [[666, 347], [696, 353], [726, 352], [750, 345], [774, 341]],
    flavor: "Grief-stricken, the Fellowship presses out of the mines into the golden woods beyond Moria's eastern gate, then south along the Anduin's shore to the shadow of Amon Hen.",
    scene: { backdrop: "amon-hen", player: "frodo-sam", enemy: "ugluk" }
  },
  "6. Rohan, Isengard & Helm's Deep": {
    shortName: "Rohan & Helm's Deep",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 599, y: 453 },
    // South along the Anduin past Amon Hen, then west across Rohan.
    mapRoad: [[800, 364], [814, 394], [818, 430], [804, 462], [776, 483], [748, 491], [712, 498], [676, 501], [650, 498], [628, 489], [612, 480], [606, 466]],
    flavor: "At Amon Hen the Fellowship is scattered — but before your own road turns east, it bends west first. A detour across the plains of Rohan, to Edoras's golden hall and the horn-walls of Helm's Deep.",
    scene: { backdrop: "helms-deep", player: "frodo-sam", enemy: "saruman" }
  },
  "7. Dead Marshes & Ithilien": {
    shortName: "Dead Marshes & Ithilien",
    enemy: { name: "Gollum", icon: "emblem-gollum" },
    mapPoint: { x: 887, y: 486 },
    // Back over the same Rohan road, then east past the Emyn Muil.
    mapRoad: [[606, 466], [612, 480], [628, 489], [650, 498], [676, 501], [712, 498], [748, 498], [786, 514], [818, 517], [838, 496], [862, 487]],
    flavor: "The Rohan road behind you, you and Sam turn east once more — alone but for a strange guide — into the reeking Dead Marshes and the tangled eaves of Ithilien, on Mordor's very doorstep.",
    scene: { backdrop: "dead-marshes", player: "frodo-sam", enemy: "gollum" }
  },
  "8. Gondor & Minas Tirith": {
    shortName: "Gondor & Minas Tirith",
    enemy: { name: "The Witch-king of Angmar", icon: "emblem-witchking" },
    mapPoint: { x: 861, y: 598 },
    mapRoad: [[895, 502], [890, 528], [893, 554], [893, 576], [880, 592]],
    flavor: "Far to the west, the white city rises under siege — Minas Tirith, last hope of Men, ringed by the shadow of the East.",
    scene: { backdrop: "minas-tirith", player: "frodo-sam", enemy: "witch-king" }
  },
  "9. Cirith Ungol, Mordor & Mount Doom": {
    shortName: "Cirith Ungol & Mount Doom",
    enemy: { name: "Sauron (The Dark Lord)", icon: "emblem-eye" },
    mapPoint: { x: 1004, y: 547 },
    // By Cirith Ungol, then the ash road to the Mountain.
    mapRoad: [[880, 597], [901, 597], [918, 604], [950, 606], [985, 605], [1005, 597], [1003, 581], [984, 575], [960, 575], [945, 566], [937, 549], [946, 539], [958, 542], [967, 551], [984, 553]],
    flavor: "Through ash and fume the final road climbs, past the watching Tower, to the fires at the Mountain's heart.",
    scene: { backdrop: "mount-doom", player: "frodo-sam", enemy: "sauron" }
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
{"leg":"6. The Scouring of the Shire","difficulty":"Hard","name":"Which hobbit, a distant Baggins relation, had sold out the Shire to Saruman's agents before being pushed aside himself?","answer":"Lotho Sackville-Baggins","options":["Lotho Sackville-Baggins","Otho Sackville-Baggins","Ted Sandyman","Fredegar Bolger"]},
// --- Expansion batch: brings every leg up to 15 questions, researched from tolkiengateway.net ---
// 1. Amon Hen & The Uruk-hai
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Easy","name":"Where did Frodo go, still wearing the Ring, to escape Boromir at Amon Hen?","answer":"The Seat of Seeing","options":["The Seat of Seeing","The North Stair","Parth Galen","Tol Brandir"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Easy","name":"Which hobbit leapt into the river and swam after Frodo when he tried to leave the Fellowship alone?","answer":"Samwise Gamgee","options":["Samwise Gamgee","Meriadoc Brandybuck","Peregrin Took","Aragorn"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Easy","name":"What had pierced Boromir many times when Aragorn found him dying beneath a tree?","answer":"Arrows","options":["Arrows","Spears","Orc-swords","Poisoned darts"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Medium","name":"What did Boromir confess to Aragorn with his dying breath?","answer":"That he had tried to take the Ring from Frodo","options":["That he had tried to take the Ring from Frodo","That he had betrayed the Fellowship's path to Saruman","That he doubted Aragorn's claim to the throne","That he had hidden the Ring from Sauron's spies"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Medium","name":"About how many Orcs and Uruk-hai lay slain around Boromir when Aragorn found him?","answer":"At least twenty","options":["At least twenty","About a dozen","Only three","Over fifty"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Medium","name":"Lacking time to bury him, how did Aragorn, Legolas, and Gimli lay Boromir to rest?","answer":"They set him adrift in a boat over the Falls of Rauros","options":["They set him adrift in a boat over the Falls of Rauros","They burned his body on a pyre","They buried him beneath a cairn of stones","They carried him back to Minas Tirith"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Hard","name":"After Boromir's death, which pair did Aragorn choose to pursue rather than follow Frodo and Sam?","answer":"Merry and Pippin","options":["Merry and Pippin","Frodo and Sam","Legolas and Gimli","No one — he stayed at Amon Hen"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Hard","name":"What told Aragorn that Frodo had deliberately left the company and gone on alone?","answer":"One of the three boats was missing","options":["One of the three boats was missing","Frodo's sword Sting was left on the shore","Footprints led away from the boats into the woods","The Ring's chain was found discarded"]},
{"leg":"1. Amon Hen & The Uruk-hai","difficulty":"Hard","name":"Boromir's horn was later found cloven in two and brought down the Anduin to Minas Tirith — what did its arrival foretell to Denethor?","answer":"Boromir's death","options":["Boromir's death","The Fellowship's failure","Sauron's growing power","The fall of Osgiliath"]},
// 2. The Ride Across Rohan
{"leg":"2. The Ride Across Rohan","difficulty":"Easy","name":"How many Riders made up the éored Éomer led against the orc-band in Rohan?","answer":"About 120","options":["About 120","About 60","About 300","About 20"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Easy","name":"What did the Rohirrim do with the bodies of the slain Orcs and Uruk-hai after the battle?","answer":"Piled them up and burned them","options":["Piled them up and burned them","Buried them in a mass grave","Left them for carrion-birds","Cast them into the Entwash"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Easy","name":"Which two riderless horses, later lent to Aragorn, Legolas, and Gimli, had lost their masters in the battle near Fangorn?","answer":"Hasufel and Arod","options":["Hasufel and Arod","Shadowfax and Brego","Snowmane and Firefoot","Windfola and Stybba"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Medium","name":"In single combat, whom did Éomer personally slay during the battle at the edge of Fangorn?","answer":"Uglúk","options":["Uglúk","Grishnákh","Mauhúr","Lugdush"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Medium","name":"Roughly how many Orcs and Uruk-hai in total made up the mixed company marching toward Isengard before the battle?","answer":"About two hundred","options":["About two hundred","About fifty","About five hundred","About seventy-five"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Medium","name":"What disagreement among the orc-factions repeatedly delayed the march across Rohan?","answer":"Whether to kill and eat the hobbit prisoners","options":["Whether to kill and eat the hobbit prisoners","Which route to take to Isengard","Who should lead the company","Whether to turn back for reinforcements"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Hard","name":"How many Riders of Rohan were killed in the battle against the orc-band at the eaves of Fangorn?","answer":"Fifteen","options":["Fifteen","Five","Thirty","None"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Hard","name":"Which orc-group, over a hundred strong at the outset, fled in panic from the Rohirrim and was left for dead by the Isengarders?","answer":"The Orcs of the Misty Mountains","options":["The Orcs of the Misty Mountains","The Uruk-hai of Isengard","Grishnákh's Mordor-orcs","The Orcs of Cirith Ungol"]},
{"leg":"2. The Ride Across Rohan","difficulty":"Hard","name":"What fiery drink did the Uruk-hai force on Merry and Pippin from a flask to keep them moving swiftly across Rohan?","answer":"A fiery orc-liquor","options":["A fiery orc-liquor","Miruvor cordial","Ent-draught","Plain water"]},
// 3. Fangorn Forest & Treebeard
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Easy","name":"Besides Treebeard, who else in Middle-earth is described as one of the oldest living beings?","answer":"Tom Bombadil","options":["Tom Bombadil","Gandalf the White","Círdan the Shipwright","Galadriel"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Easy","name":"What did Treebeard say Saruman possessed, unlike the Ents, that made him indifferent to growing things?","answer":"A mind of metal and wheels","options":["A mind of metal and wheels","A heart of stone and fire","An army of iron and flame","A voice of glass and thunder"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Easy","name":"Beneath the southern end of which mountain range does Fangorn Forest lie?","answer":"The Misty Mountains","options":["The Misty Mountains","The White Mountains","The Ered Nimrais","The Grey Mountains"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Medium","name":"What finally provoked Treebeard's anger against Saruman enough to call an Entmoot?","answer":"Learning that Saruman's Orcs had been felling great numbers of trees at the forest's edges","options":["Learning that Saruman's Orcs had been felling great numbers of trees at the forest's edges","Discovering Saruman had imprisoned Gandalf","Meeting Merry and Pippin and hearing their plight","Seeing smoke rise from Isengard"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Medium","name":"Which young, unusually hasty Ent entertained Merry and Pippin while the Entmoot deliberated?","answer":"Quickbeam (Bregalad)","options":["Quickbeam (Bregalad)","Leaflock","Skinbark","Beechbone"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Medium","name":"What kind of trees had Quickbeam lost to Saruman's Orcs, stirring his eagerness to fight?","answer":"Rowan trees","options":["Rowan trees","Oak trees","Elm trees","Birch trees"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Hard","name":"Roughly how long did the Entmoot last before the Ents reached their decision?","answer":"From noon on the first day to the afternoon of the third day","options":["From noon on the first day to the afternoon of the third day","A single afternoon","Just over a week","One full month"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Hard","name":"What was the name of Treebeard's long-missing wife, one of the vanished Entwives?","answer":"Fimbrethil","options":["Fimbrethil","Nimrodel","Ioreth","Arwen"]},
{"leg":"3. Fangorn Forest & Treebeard","difficulty":"Hard","name":"In his song of remembered lands, whose willow-meads did Treebeard recall walking through in springtime?","answer":"Tasarinan","options":["Tasarinan","Ossiriand","Dorthonion","Neldoreth"]},
// 4. The Ents March on Isengard
{"leg":"4. The Ents March on Isengard","difficulty":"Easy","name":"What title did Treebeard grant Merry and Pippin once he left them in charge amid Isengard's ruins?","answer":"Doorwardens of Orthanc","options":["Doorwardens of Orthanc","Keepers of the Keys","Wardens of the Watchwood","Guards of the Gate"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Easy","name":"Which fresh victory had Gandalf, Théoden, and their company just won before arriving at Isengard to find Merry and Pippin feasting?","answer":"The Battle of the Hornburg","options":["The Battle of the Hornburg","The Battle of the Pelennor Fields","The Battle of the Fords of Isen","The Battle of Bywater"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Easy","name":"What did Gandalf do to Saruman's staff during their parley at Isengard, stripping him of his authority as a wizard?","answer":"He broke it in two","options":["He broke it in two","He hurled it into the flooded valley","He locked it away in Orthanc","He burned it to ash"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Medium","name":"What name did Treebeard declare for the new forest he intended to grow within the flooded ring of Isengard?","answer":"The Watchwood","options":["The Watchwood","The Treegarth","The Greenmantle","The Ringwood"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Medium","name":"Which of Saruman's servants arrived at Isengard with a message shortly after the flooding, only to be trapped there by Treebeard?","answer":"Gríma Wormtongue","options":["Gríma Wormtongue","Sharku","Uglúk","A Southron messenger"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Medium","name":"What did Treebeard force Saruman to surrender before finally letting him and Gríma leave Orthanc months later?","answer":"The keys of Orthanc","options":["The keys of Orthanc","His staff and cloak","The palantír","His remaining Orcs"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Hard","name":"Roughly how many months passed between the Ents' flooding of Isengard and Treebeard finally releasing Saruman from Orthanc?","answer":"About five months","options":["About five months","About two weeks","About a year","About ten years"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Hard","name":"What term did Treebeard use for the Ents' assault on Isengard, marking it as a historic, final effort of his people?","answer":"The Last March of the Ents","options":["The Last March of the Ents","The Great Uprooting","The Vengeance of the Trees","The Fall of the Wizard"]},
{"leg":"4. The Ents March on Isengard","difficulty":"Hard","name":"After the flooding, what fate befell many Orcs who tried to flee through the trees the Ents had planted in the ring of Isengard?","answer":"They met their doom among the trees","options":["They met their doom among the trees","They escaped safely into the mountains","They were captured and enslaved by the Ents","They surrendered to Treebeard"]},
// 5. Minas Tirith & The Pelennor Fields
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Easy","name":"What livery did Pippin wear as a Guard of the Citadel of Minas Tirith?","answer":"Black, bearing the White Tree and stars","options":["Black, bearing the White Tree and stars","Crimson and gold, bearing a rearing horse","Green and brown, bearing an oak leaf","Blue and silver, bearing a swan"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Easy","name":"What rank did King Théoden grant Merry in his household before the ride to war?","answer":"Esquire of Rohan","options":["Esquire of Rohan","Knight of the Mark","Marshal of the Riddermark","Captain of the Guard"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Easy","name":"Why did Théoden initially order Merry to remain behind rather than ride to Gondor?","answer":"He judged Merry too small to endure the hard, swift ride","options":["He judged Merry too small to endure the hard, swift ride","He wanted Merry to guard Edoras","He feared Merry would be recognized by Saruman's spies","He needed Merry to carry messages to Isengard"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Medium","name":"Which Rider of Rohan secretly helped Dernhelm smuggle Merry along on the ride to Gondor?","answer":"Elfhelm","options":["Elfhelm","Erkenbrand","Gamling","Grimbold"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Medium","name":"What did Denethor prepare to do to himself and Faramir, convinced all hope was lost?","answer":"Burn them both together on a pyre","options":["Burn them both together on a pyre","Surrender the city to the Witch-king","Poison them both","Cast them from the White Tower"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Medium","name":"Which guard did Pippin first alert about Denethor's intention to burn Faramir alive?","answer":"Beregond","options":["Beregond","Bergil","Húrin the Tall","Imrahil"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Hard","name":"How did Steward Denethor ultimately die?","answer":"He threw himself upon the burning pyre","options":["He threw himself upon the burning pyre","He was struck down by the Witch-king","He fell from the White Tower","He was slain defending Faramir"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Hard","name":"Which Prince of Dol Amroth led Gondorian reinforcements onto the Pelennor Fields?","answer":"Prince Imrahil","options":["Prince Imrahil","Prince Faramir","Lord Húrin","Duke Angbor"]},
{"leg":"5. Minas Tirith & The Pelennor Fields","difficulty":"Hard","name":"What happened to Merry's Barrow-blade immediately after it struck the Witch-king?","answer":"It smoked, withered, and was consumed away","options":["It smoked, withered, and was consumed away","It shattered into a thousand pieces","It turned to solid ice","It burst into flame and burned Merry's hand"]},
// 6. The Scouring of the Shire
{"leg":"6. The Scouring of the Shire","difficulty":"Easy","name":"What did Merry sound to rally the Shire-folk to rise against the ruffians?","answer":"The Horn of the Mark","options":["The Horn of the Mark","The Horn of Gondor","The Horn of Helm Hammerhand","A hunting horn of the Tooks"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Easy","name":"Which hobbit Mayor of Michel Delving had been imprisoned by the ruffians in the Lockholes?","answer":"Will Whitfoot","options":["Will Whitfoot","Fredegar Bolger","Robin Smallburrow","Odo Proudfoot"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Easy","name":"What was the first offense the Shirriffs charged Frodo and his companions with on their return to the Shire?","answer":"Gate-breaking","options":["Gate-breaking","Poaching","Tax evasion","Desertion"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Medium","name":"Which hobbit led early partisan resistance against the ruffians from hiding in the Brockenbores before being captured and imprisoned?","answer":"Fredegar \"Fatty\" Bolger","options":["Fredegar \"Fatty\" Bolger","Farmer Cotton","Tom Cotton","Robin Smallburrow"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Medium","name":"What did Gríma Wormtongue confess to having done on Saruman's orders shortly before killing him?","answer":"Murdering Lotho Sackville-Baggins","options":["Murdering Lotho Sackville-Baggins","Burning down Bag End","Betraying the location of the Lockholes","Poisoning the Party Tree"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Medium","name":"Roughly how many Bucklanders answered Merry's horn-call to muster at Bywater?","answer":"About two hundred","options":["About two hundred","About fifty","About a thousand","About twenty"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Hard","name":"How many hobbits were killed in the Battle of Bywater, the last battle fought on Shire soil?","answer":"Nineteen","options":["Nineteen","Three","Forty-two","None"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Hard","name":"What did Pippin declare himself to a group of ruffians near Hobbiton, invoking his unfinished service to the new King?","answer":"The King's emissary","options":["The King's emissary","The new Thain of the Shire","A Knight of Gondor","The Steward's herald"]},
{"leg":"6. The Scouring of the Shire","difficulty":"Hard","name":"What did Sam plant, using a single silver seed from Galadriel's gift, where the old Party Tree had stood?","answer":"A mallorn tree","options":["A mallorn tree","An oak sapling","A white tree sapling","A rowan tree"]}
];

const MERRYPIPPIN_LEG_META = {
  "1. Amon Hen & The Uruk-hai": {
    shortName: "Amon Hen & The Uruk-hai",
    enemy: { name: "Uglúk (Uruk-hai Captain)", icon: "emblem-uruk" },
    mapPoint: { x: 460, y: 350 },
    flavor: "Boromir has fallen defending you, and rough hands seize you from the grass of Parth Galen. Bound and slung over orc shoulders, your road turns north and east — into the heart of Rohan.",
    scene: { backdrop: "amon-hen", player: "merry-pippin-pre-rohan-gondor", enemy: "ugluk" }
  },
  "2. The Ride Across Rohan": {
    shortName: "The Ride Across Rohan",
    enemy: { name: "Grishnákh", icon: "emblem-uruk" },
    mapPoint: { x: 320, y: 410 },
    flavor: "Slung across an orc's back, you're driven hard across the plains of Rohan, orc-factions snarling over your fate — while unseen, three hunters ride the same grass in pursuit.",
    scene: { backdrop: "rohan-plains", player: "merry-pippin-pre-rohan-gondor", enemy: "grishnakh" }
  },
  "3. Fangorn Forest & Treebeard": {
    shortName: "Fangorn Forest & Treebeard",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 330, y: 460 },
    flavor: "Free of your captors, you flee into the ancient, wary dark of Fangorn — and find the forest itself is watching you back.",
    scene: { backdrop: "fangorn", player: "merry-pippin-pre-rohan-gondor", enemy: "saruman" }
  },
  "4. The Ents March on Isengard": {
    shortName: "The Ents March on Isengard",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 255, y: 470 },
    flavor: "The Ents' long patience breaks at last. Roused to fury by Saruman's felling of their forest kin, the tree-shepherds march to war — and you march with them.",
    scene: { backdrop: "isengard", player: "merry-pippin-isengard", enemy: "saruman" }
  },
  "5. Minas Tirith & The Pelennor Fields": {
    shortName: "Minas Tirith & Pelennor Fields",
    enemy: { name: "The Witch-king of Angmar", icon: "emblem-witchking" },
    mapPoint: { x: 560, y: 495 },
    flavor: "Pippin rides to the White City at Gandalf's side, sworn now to Gondor's service; Merry rides in secret with the Rohirrim. Both find themselves on the same terrible field.",
    scene: { backdrop: "pelennor", player: "merry-pippin", enemy: "witch-king" }
  },
  "6. The Scouring of the Shire": {
    shortName: "The Scouring of the Shire",
    enemy: { name: "Gríma Wormtongue", icon: "emblem-wormtongue" },
    mapPoint: { x: 100, y: 120 },
    flavor: "Home at last — but the Shire you left is not the Shire you return to. Ruffians patrol the lanes, and a familiar evil has taken root at Bag End.",
    scene: { backdrop: "shire", player: "merry-pippin", enemy: "wormtongue" }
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
{"leg":"8. The Return of the King","difficulty":"Hard","name":"What did Legolas and Gimli do together after the war's end, as a token of their friendship?","answer":"Legolas brought Gimli to see the Glittering Caves, and Gimli took Legolas into Fangorn","options":["Legolas brought Gimli to see the Glittering Caves, and Gimli took Legolas into Fangorn","They dueled for sport","They founded a joint kingdom","They sailed to Valinor together immediately"]},
// --- Expansion batch: brings every leg up to 15 questions, researched from tolkiengateway.net ---
// 1. Amon Hen & The Breaking of the Fellowship
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Easy","name":"What did Frodo do to escape from Boromir after he tried to seize the Ring at Amon Hen?","answer":"Put on the Ring and vanished","options":["Put on the Ring and vanished","Fought Boromir off with Sting","Called out for Aragorn's help","Dove into the river and swam away"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Easy","name":"Into how many separate groups was the Fellowship divided by the end of the Breaking of the Fellowship?","answer":"Three","options":["Three","Two","Four","Five"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Easy","name":"Whom did Aragorn send to follow after Merry and Pippin when they ran off to search for the missing Frodo?","answer":"Boromir","options":["Boromir","Legolas","Gimli","Sam"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Medium","name":"What grassy lawn beside the lake of Nen Hithoel was the Fellowship's last camp before it broke apart?","answer":"Parth Galen","options":["Parth Galen","Amon Lhaw","Sarn Gebir","Cair Andros"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Medium","name":"What did Boromir confess to Aragorn with his dying breath?","answer":"That he had tried to take the Ring from Frodo","options":["That he had tried to take the Ring from Frodo","That he had betrayed the Fellowship to Saruman","That he feared his father's wrath","That he regretted ever leaving Gondor"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Medium","name":"Roughly how many Orcs lay slain around Boromir when Aragorn found him dying?","answer":"At least twenty","options":["At least twenty","Only two or three","Over a hundred","None; he was struck down at once"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Hard","name":"Besides Boromir's own broken sword and horn, what else did the Three Hunters lay in his funeral boat?","answer":"The weapons of his slain enemies","options":["The weapons of his slain enemies","Gifts he had received from Galadriel","A written record of his final battle","Merry and Pippin's cloaks"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Hard","name":"What did Boromir do the instant after Frodo vanished from Amon Hen?","answer":"Wept and called out for Frodo to return","options":["Wept and called out for Frodo to return","Drew his sword against the empty air","Ran at once to warn the rest of the Company","Sat down in despair and said nothing"]},
{"leg":"1. Amon Hen & The Breaking of the Fellowship","difficulty":"Hard","name":"On the ancient seat atop Amon Hen, what did Frodo briefly perceive searching for him?","answer":"The Eye of Sauron","options":["The Eye of Sauron","The voice of Gandalf","Galadriel's mirror-vision","Saruman's mind reaching out"]},
// 2. The Hunt Across Rohan
{"leg":"2. The Hunt Across Rohan","difficulty":"Easy","name":"What token, dropped as a secret trail-marker, gave the Three Hunters fresh heart during their pursuit?","answer":"Pippin's Elven leaf-brooch","options":["Pippin's Elven leaf-brooch","Merry's dagger","A scrap of Boromir's cloak","An orc's severed ear"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Easy","name":"What did Éomer's Riders do to the bodies of the slain Orcs after the battle at Fangorn's eaves?","answer":"Burned them in a great heap","options":["Burned them in a great heap","Buried them in individual graves","Left them for the crows","Threw them into the river"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Easy","name":"Where did Éomer's éored first catch sight of the fleeing Orc-band before surrounding them?","answer":"At the borders of Fangorn Forest","options":["At the borders of Fangorn Forest","Beside the Argonath","Near the Fords of Isen","At Amon Hen itself"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Medium","name":"How many riders made up the éored that Éomer led in pursuit of the Orc-band?","answer":"120","options":["120","60","300","20"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Medium","name":"What did Aragorn exclaim upon finding Pippin's brooch lying on the trampled grass?","answer":"Not idly do the leaves of Lórien fall","options":["Not idly do the leaves of Lórien fall","A star shines on the hour of our meeting","The hobbits live still, I deem","Small feet were made for silent hope"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Medium","name":"What did Uglúk's Isengarders and Grishnákh's Mordor-orcs quarrel over during the flight across Rohan?","answer":"How to treat their hobbit captives","options":["How to treat their hobbit captives","Which road to take toward Isengard","Who would lead the band","Whether to kill the horses they had stolen"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Hard","name":"Whose orders did Éomer defy by riding out with his éored to hunt the Orc-band?","answer":"King Théoden's","options":["King Théoden's","Gandalf's","Denethor's","Erkenbrand's"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Hard","name":"What did Wormtongue accuse Éomer of deserving upon his return to Edoras from the hunt?","answer":"Arrest, for defying Théoden's ban on leaving the land","options":["Arrest, for defying Théoden's ban on leaving the land","Exile from Rohan forever","Loss of his title as Marshal","A public flogging"]},
{"leg":"2. The Hunt Across Rohan","difficulty":"Hard","name":"Who among the Three Hunters first perceived Éomer's Riders approaching as a distant cloud of dust?","answer":"Legolas","options":["Legolas","Aragorn","Gimli","None of them; the Riders surprised them"]},
// 3. Fangorn & The White Wizard
{"leg":"3. Fangorn & The White Wizard","difficulty":"Easy","name":"What did Legolas and Gimli do when the mysterious white-robed figure first approached them in Fangorn, before they recognized him?","answer":"Attacked him — Legolas fired an arrow and Gimli raised his axe","options":["Attacked him — Legolas fired an arrow and Gimli raised his axe","Bowed low in greeting","Fled deeper into the forest","Called out Saruman's name in challenge"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Easy","name":"Who rescued Gandalf from the mountain peak after his battle with the Balrog?","answer":"Gwaihir the Eagle","options":["Gwaihir the Eagle","Legolas","Radagast","Shadowfax"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Easy","name":"Where was Gandalf healed and reclothed in white after his ordeal atop the mountain?","answer":"Lothlórien","options":["Lothlórien","Rivendell","Edoras","Fangorn"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Medium","name":"Who is credited with healing Gandalf and clothing him anew in white after his fall?","answer":"Galadriel","options":["Galadriel","Celeborn","Elrond","Treebeard"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Medium","name":"How long did Gandalf's battle with the Balrog atop Zirakzigil last?","answer":"Three days and two nights","options":["Three days and two nights","A single hour","Seven years","Ten days"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Medium","name":"What poisonous influence did Gandalf reveal was clouding King Théoden's judgment?","answer":"The counsel of Gríma Wormtongue","options":["The counsel of Gríma Wormtongue","A curse laid by Saruman's staff","Grief for his son Théodred alone","The lies of the Dunlendings"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Hard","name":"Whose place among the Wizards did Gandalf say he now filled, along with the right to bear that colour?","answer":"Saruman's","options":["Saruman's","Radagast's","Círdan's","Elrond's"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Hard","name":"What phrase did Gandalf use to describe his own condition upon being sent back to Middle-earth?","answer":"Naked I was sent back","options":["Naked I was sent back","Reborn in fire and shadow","Cloaked in Elven silver","Bound again by the Valar's decree"]},
{"leg":"3. Fangorn & The White Wizard","difficulty":"Hard","name":"Who first glimpsed the golden hall of Edoras shining in the distance as the group approached Rohan's capital?","answer":"Legolas","options":["Legolas","Gandalf","Aragorn","Gimli"]},
// 4. The Battle of the Hornburg
{"leg":"4. The Battle of the Hornburg","difficulty":"Easy","name":"Which member of the Three Hunters was posted to guard the culvert where the Deeping Stream ran beneath the wall?","answer":"Gimli","options":["Gimli","Legolas","Aragorn","Éomer"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Easy","name":"What title did Erkenbrand hold in Rohan?","answer":"Lord of the Westfold","options":["Lord of the Westfold","Marshal of the Mark","Steward of Edoras","Captain of the Eastfold"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Easy","name":"What battle-cry did Théoden shout as he led the dawn charge from the gates of the Hornburg?","answer":"Forth Eorlingas!","options":["Forth Eorlingas!","For Gondor and the King!","Death to Saruman!","No mercy, no retreat!"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Medium","name":"Where did the defenders retreat when the Deeping Wall was finally breached?","answer":"The Hornburg and the Glittering Caves","options":["The Hornburg and the Glittering Caves","Back across the plains to Edoras","Into Fangorn Forest for safety","Up onto the mountain slopes above the valley"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Medium","name":"What ancient horn was sounded to signal the desperate charge out of the Hornburg at dawn?","answer":"The Horn of Helm Hammerhand","options":["The Horn of Helm Hammerhand","The Horn of Gondor","The Horn of Eorl","Boromir's horn"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Medium","name":"What injury did Gimli suffer during the fighting at the Deeping Wall?","answer":"He lost his helmet and was wounded on the head","options":["He lost his helmet and was wounded on the head","He broke his axe-arm","He was blinded in one eye","He lost two fingers"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Hard","name":"How many Orcs did Gimli claim to have slain by the battle's end, edging out Legolas's tally?","answer":"Forty-two","options":["Forty-two","Thirty-nine","Fifty","Twenty-one"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Hard","name":"How did Saruman's Orcs first attempt to enter Helm's Deep through the Deeping Wall, before the blasting-fire breach?","answer":"By creeping through a culvert beneath the wall","options":["By creeping through a culvert beneath the wall","By scaling ropes over the battlements","By tunneling from outside the valley","By bribing a guard to open a postern gate"]},
{"leg":"4. The Battle of the Hornburg","difficulty":"Hard","name":"What happened to any of Saruman's Orcs who fled into the strange wood that had grown overnight in the valley?","answer":"None ever came out again","options":["None ever came out again","They were taken captive by the Ents","They regrouped and attacked again at dawn","They were welcomed and spared"]},
// 5. The Paths of the Dead
{"leg":"5. The Paths of the Dead","difficulty":"Easy","name":"Who led the thirty Rangers of the North, known as the Grey Company, that joined Aragorn on his march to the Paths of the Dead?","answer":"Halbarad","options":["Halbarad","Elladan","Elrohir","Erkenbrand"]},
{"leg":"5. The Paths of the Dead","difficulty":"Easy","name":"Which of the Three Hunters, though normally fearless, was overcome with dread inside the Paths of the Dead?","answer":"Gimli","options":["Gimli","Legolas","Aragorn","None of them"]},
{"leg":"5. The Paths of the Dead","difficulty":"Easy","name":"According to legend, which earlier prince of Rohan entered the Paths of the Dead and never returned?","answer":"Baldor","options":["Baldor","Brego","Helm Hammerhand","Folcwine"]},
{"leg":"5. The Paths of the Dead","difficulty":"Medium","name":"Whose horse balked and refused to enter the black doorway of the Paths of the Dead, requiring Legolas to calm it?","answer":"Arod","options":["Arod","Hasufel","Shadowfax","Roheryn"]},
{"leg":"5. The Paths of the Dead","difficulty":"Medium","name":"Who first foretold, long before Aragorn's birth, that the heir of Isildur would one day pass the Paths of the Dead?","answer":"Malbeth the Seer","options":["Malbeth the Seer","Glorfindel","Círdan","Elrond"]},
{"leg":"5. The Paths of the Dead","difficulty":"Medium","name":"What befell King Brego of Rohan after his son Baldor vanished into the Paths of the Dead?","answer":"He died of grief a year later","options":["He died of grief a year later","He sealed the doorway forever","He led an army in to find him","He abdicated the throne"]},
{"leg":"5. The Paths of the Dead","difficulty":"Hard","name":"What haunting words did Aragorn recite before the black door, warning of the doom awaiting any who entered unbidden?","answer":"The way is shut","options":["The way is shut","Abandon hope, all who enter","None shall pass this door alive","Only the King may enter"]},
{"leg":"5. The Paths of the Dead","difficulty":"Hard","name":"How was Prince Baldor believed to have met his end just beyond the Dark Door?","answer":"His legs were broken by unseen foes and he was left to die in the darkness","options":["His legs were broken by unseen foes and he was left to die in the darkness","He was turned to stone","He starved after being lost for years","He fell into a bottomless chasm"]},
{"leg":"5. The Paths of the Dead","difficulty":"Hard","name":"During whose reign did Malbeth the Seer first utter his prophecy of the Paths of the Dead?","answer":"Arvedui, last king of Arthedain","options":["Arvedui, last king of Arthedain","Isildur","Eärnil II","Elendil"]},
// 6. Pelennor Fields & The Corsairs of Umbar
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Easy","name":"What did the defenders on the Pelennor Fields at first fear when they saw black-sailed ships sailing up the Anduin?","answer":"That the ships carried fresh Corsair reinforcements for Mordor","options":["That the ships carried fresh Corsair reinforcements for Mordor","That the ships were abandoning the battle","That the ships belonged to Elves fleeing west","That the ships were a mirage conjured by Sauron"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Easy","name":"Who was the Lord of Lamedon that answered Aragorn's call and marched his men to join the host at Pelargir?","answer":"Angbor","options":["Angbor","Imrahil","Forlong","Hirluin"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Easy","name":"About how long did Aragorn's ride from the Stone of Erech to Pelargir take?","answer":"Three days and nights, almost without rest","options":["Three days and nights, almost without rest","A single day and night","About two weeks","One full month"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Medium","name":"What epithet was Angbor given for his willingness to face the Army of the Dead without fear?","answer":"Angbor the Fearless","options":["Angbor the Fearless","Angbor the Bold","Angbor Ironheart","Angbor Stormcrow"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Medium","name":"From which town did Angbor march to answer Aragorn's summons?","answer":"Calembel","options":["Calembel","Linhir","Erech","Tarlang's Neck"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Medium","name":"Besides Legolas and Gimli, who else accompanied Aragorn through the Paths of the Dead and on to Pelargir?","answer":"Halbarad and the Grey Company of Rangers","options":["Halbarad and the Grey Company of Rangers","Éomer and his Riders","Faramir's men of Ithilien","Imrahil's Swan Knights"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Hard","name":"How did the Corsairs of Umbar react when they saw the Army of the Dead boarding their ships at Pelargir?","answer":"Terror; many leapt overboard or fled in panic","options":["Terror; many leapt overboard or fled in panic","They surrendered peacefully","They fought fiercely and repelled the attack","They negotiated a truce with Aragorn"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Hard","name":"What did Aragorn do with the captured Corsair ships once Pelargir was secured?","answer":"Used them to ferry his growing host and freed slaves up the Anduin to Minas Tirith","options":["Used them to ferry his growing host and freed slaves up the Anduin to Minas Tirith","Burned them to deny them to the enemy","Sent them back to Umbar as a peace offering","Left them anchored and marched on foot"]},
{"leg":"6. Pelennor Fields & The Corsairs of Umbar","difficulty":"Hard","name":"How did the folk of Gondor's southern fiefs generally react to Aragorn's approach at the head of the Army of the Dead?","answer":"With terror, fleeing before the Grey Host","options":["With terror, fleeing before the Grey Host","With joyous welcome as their rightful king","With indifference","With open rebellion"]},
// 7. The Black Gate
{"leg":"7. The Black Gate","difficulty":"Easy","name":"What was the Mouth of Sauron's origin, before he became the Dark Lord's herald?","answer":"A Black Númenórean who entered Sauron's service","options":["A Black Númenórean who entered Sauron's service","A captured Orc-chieftain","A renegade Wizard","A Nazgûl in disguise"]},
{"leg":"7. The Black Gate","difficulty":"Easy","name":"What title did the Mouth of Sauron hold in Barad-dûr?","answer":"Lieutenant of the Dark Tower","options":["Lieutenant of the Dark Tower","Steward of Mordor","Warden of the Black Gate","Herald of the Nine"]},
{"leg":"7. The Black Gate","difficulty":"Easy","name":"Roughly how many soldiers made up the Host of the West that marched to the Black Gate?","answer":"Fewer than six thousand","options":["Fewer than six thousand","About fifty thousand","Only a few hundred","Over one hundred thousand"]},
{"leg":"7. The Black Gate","difficulty":"Medium","name":"On what defensive positions did Aragorn array his vastly outnumbered army before the Black Gate?","answer":"Two Slag-hills","options":["Two Slag-hills","The banks of the Anduin","A ring of standing stones","The ruins of Osgiliath"]},
{"leg":"7. The Black Gate","difficulty":"Medium","name":"By roughly what ratio were the Men of the West outnumbered by the forces that emerged from the hills around the Black Gate?","answer":"About ten to one","options":["About ten to one","Two to one","Fifty to one","They were not outnumbered at all"]},
{"leg":"7. The Black Gate","difficulty":"Medium","name":"Besides Aragorn and Gandalf, which two other commanders led the Host of the West to the Black Gate?","answer":"Éomer and Imrahil","options":["Éomer and Imrahil","Faramir and Denethor","Legolas and Gimli","Elrond and Celeborn"]},
{"leg":"7. The Black Gate","difficulty":"Hard","name":"What had become of the Mouth of Sauron's original identity by the time he served as herald at the Black Gate?","answer":"His true name was forgotten, even by himself","options":["His true name was forgotten, even by himself","He still used his Númenórean birth-name openly","He had taken the name of a fallen King","He was known only by a number"]},
{"leg":"7. The Black Gate","difficulty":"Hard","name":"What natural obstacle lay between the Host of the West's position and the Black Gate itself?","answer":"A mire of mud and stinking pools","options":["A mire of mud and stinking pools","A field of jagged black glass","A river of molten rock","A wall of thorns"]},
{"leg":"7. The Black Gate","difficulty":"Hard","name":"How many soldiers had the Host of the West originally numbered when it first set out, before losses and detachments shrank it?","answer":"About seven thousand","options":["About seven thousand","About three thousand","About twenty thousand","About one thousand"]},
// 8. The Return of the King
{"leg":"8. The Return of the King","difficulty":"Easy","name":"Who, as the last Ruling Steward of Gondor, formally offered the crown to Aragorn before the coronation?","answer":"Faramir","options":["Faramir","Denethor","Imrahil","Beregond"]},
{"leg":"8. The Return of the King","difficulty":"Easy","name":"What did Aragorn discover growing on the slopes of Mount Mindolluin shortly after his coronation?","answer":"A sapling of the White Tree","options":["A sapling of the White Tree","A hidden spring of healing water","An ancient stone throne","A buried Silmaril"]},
{"leg":"8. The Return of the King","difficulty":"Easy","name":"What became of the old, withered White Tree once Aragorn planted the new sapling in its place?","answer":"It was laid to rest in the Houses of the Dead","options":["It was laid to rest in the Houses of the Dead","It was burned to ashes","It was thrown into the Anduin","It was replanted in Ithilien"]},
{"leg":"8. The Return of the King","difficulty":"Medium","name":"Who guided Aragorn up to the high hallow on Mindolluin where the White Tree sapling was found?","answer":"Gandalf","options":["Gandalf","Faramir","Legolas","Imrahil"]},
{"leg":"8. The Return of the King","difficulty":"Medium","name":"Which three wounded companions did Aragorn personally heal with athelas in the Houses of Healing?","answer":"Faramir, Éowyn, and Merry","options":["Faramir, Éowyn, and Merry","Frodo, Sam, and Pippin","Théoden, Éomer, and Gimli","Denethor, Boromir, and Faramir"]},
{"leg":"8. The Return of the King","difficulty":"Medium","name":"What old saying of the healers of Gondor was recalled when Aragorn proved able to cure the Black Breath?","answer":"The hands of the king are the hands of a healer","options":["The hands of the king are the hands of a healer","A king's touch cures all sorrow","Only the pure of heart may heal","The White Tree blooms for a true king"]},
{"leg":"8. The Return of the King","difficulty":"Hard","name":"In which month did the newly-planted White Tree burst into bloom, shortly after Aragorn's coronation?","answer":"June","options":["June","October","December","March"]},
{"leg":"8. The Return of the King","difficulty":"Hard","name":"Where had the line of the new White Tree sapling ultimately descended from?","answer":"The line of Nimloth","options":["The line of Nimloth","The line of Telperion","The line of Galathilion in Valinor directly","The line of the Party Tree"]},
{"leg":"8. The Return of the King","difficulty":"Hard","name":"What did Aragorn do when Faramir offered to surrender his white rod of the Stewardship?","answer":"He bade Faramir keep it, saying the office would remain his and his heirs'","options":["He bade Faramir keep it, saying the office would remain his and his heirs'","He accepted it and named a new Steward","He broke the rod in two","He passed it to Gandalf for safekeeping"]}
];

const THREEHUNTERS_LEG_META = {
  "1. Amon Hen & The Breaking of the Fellowship": {
    shortName: "Amon Hen",
    enemy: { name: "Uglúk (Uruk-hai Captain)", icon: "emblem-uruk" },
    mapPoint: { x: 460, y: 350 },
    flavor: "Boromir lies dead, Frodo and Sam gone east alone, and Merry and Pippin taken captive. The Fellowship is broken — and you three alone must choose which road to follow.",
    scene: { backdrop: "amon-hen", player: "three-hunters", enemy: "ugluk" }
  },
  "2. The Hunt Across Rohan": {
    shortName: "The Hunt Across Rohan",
    enemy: { name: "Grishnákh", icon: "emblem-uruk" },
    mapPoint: { x: 320, y: 410 },
    flavor: "Four days and nights the Three Hunters run, tireless, across the endless grass of the Riddermark, reading every broken blade of grass the orcs left behind.",
    scene: { backdrop: "rohan-plains", player: "three-hunters", enemy: "grishnakh" }
  },
  "3. Fangorn & The White Wizard": {
    shortName: "Fangorn & The White Wizard",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 330, y: 460 },
    flavor: "The trail leads into the eaves of Fangorn — and there, among the ancient trees, an old man in white steps from the shadows, and for a heartbeat you fear the worst.",
    scene: { backdrop: "fangorn", player: "three-hunters", enemy: "saruman" }
  },
  "4. The Battle of the Hornburg": {
    shortName: "The Battle of the Hornburg",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 270, y: 440 },
    flavor: "Saruman's army marches on Helm's Deep. Behind its ancient walls, you three take your stand alongside the Riders of Rohan through the longest night of the war.",
    scene: { backdrop: "helms-deep", player: "three-hunters", enemy: "saruman" }
  },
  "5. The Paths of the Dead": {
    shortName: "The Paths of the Dead",
    enemy: { name: "The King of the Dead", icon: "emblem-deadking" },
    mapPoint: { x: 430, y: 500 },
    flavor: "With Gondor besieged and no time to ride the long way round, Aragorn turns to the one road no living man dares take — the road beneath the mountain, where the dead still wait.",
    scene: { backdrop: "paths-of-dead", player: "three-hunters", enemy: "king-of-the-dead" }
  },
  "6. Pelennor Fields & The Corsairs of Umbar": {
    shortName: "Pelennor Fields",
    enemy: { name: "The Corsairs of Umbar", icon: "emblem-corsairs" },
    mapPoint: { x: 560, y: 495 },
    flavor: "Down the Anduin come black-sailed ships bearing the enemy's reinforcements — until the ships turn out to fly a different banner altogether, and the tide of the battle turns.",
    scene: { backdrop: "pelennor", player: "three-hunters", enemy: "corsairs" }
  },
  "7. The Black Gate": {
    shortName: "The Black Gate",
    enemy: { name: "The Mouth of Sauron", icon: "emblem-mouthofsauron" },
    mapPoint: { x: 830, y: 400 },
    flavor: "With the city saved, the Captains of the West march not to safety but to Mordor's very door — a last, desperate gambit to hold Sauron's Eye on the battlefield, and off two small hobbits.",
    scene: { backdrop: "black-gate", player: "three-hunters", enemy: "mouth-of-sauron" }
  },
  "8. The Return of the King": {
    shortName: "The Return of the King",
    enemy: { name: "Sauron (The Dark Lord)", icon: "emblem-eye" },
    mapPoint: { x: 580, y: 510 },
    flavor: "Sauron's Eye is thrown down and the Ring unmade. What is left is not battle but healing — and, at long last, a crowning in the White City.",
    scene: { backdrop: "minas-tirith", player: "three-hunters", enemy: "sauron" }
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
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Hard","name":"What did Gandalf ultimately sail upon at the very end of the Third Age, departing Middle-earth from the Grey Havens?","answer":"An Elven ship bound for Valinor","options":["An Elven ship bound for Valinor","A Gondorian warship","Círdan's personal barge, staying in Middle-earth","He never sailed West at all"]},
// --- Expansion batch: brings every leg up to 15 questions, researched from tolkiengateway.net ---
// 1. Isengard — Betrayed by Saruman
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Easy","name":"What was the name of Saruman's tower fortress where Gandalf was held captive?","answer":"Orthanc","options":["Orthanc","Barad-dûr","Minas Morgul","Dol Guldur"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Easy","name":"Near which mountain range did Saruman's stronghold of Isengard lie?","answer":"The Misty Mountains","options":["The Misty Mountains","The White Mountains","The Iron Hills","The Grey Mountains"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Easy","name":"What was the great encircling wall of rock around Isengard called?","answer":"The Ring of Isengard","options":["The Ring of Isengard","The Girdle of Isengard","The Wall of the West","The Circle of Orthanc"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Medium","name":"What color were Saruman's robes before he began calling himself 'of Many Colours'?","answer":"White","options":["White","Grey","Brown","Blue"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Medium","name":"What group of Wise counselors, formed to oppose Sauron, did Saruman lead as chief for many years before his fall?","answer":"The White Council","options":["The White Council","The Grey Company","The Istari Council","The Council of Elrond"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Medium","name":"What had Saruman begun secretly assembling in the pits below Isengard, visible to Gandalf from atop Orthanc?","answer":"A great army of Orcs and Wolves","options":["A great army of Orcs and Wolves","A fleet of ships","A hoard of treasure","A company of Dunlendings only"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Hard","name":"Around what year of the Third Age did Saruman first take up residence in Isengard as its warden?","answer":"T.A. 2759","options":["T.A. 2759","T.A. 2941","T.A. 3000","T.A. 3018"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Hard","name":"By what Sindarin name was Saruman known before Men called him by his common Westron name?","answer":"Curunír","options":["Curunír","Aiwendil","Alatar","Pallando"]},
{"leg":"1. Isengard — Betrayed by Saruman","difficulty":"Hard","name":"What artifact had ensnared Saruman's mind and turned him to Sauron's service, years before Gandalf's captivity at Isengard?","answer":"The palantír of Orthanc","options":["The palantír of Orthanc","The One Ring","A Silmaril","The Mirror of Galadriel"]},
// 2. Rescue by Gwaihir
{"leg":"2. Rescue by Gwaihir","difficulty":"Easy","name":"What kind of creature was Gwaihir, who rescued Gandalf from Orthanc's pinnacle?","answer":"A Great Eagle","options":["A Great Eagle","A Dragon","A Giant Moth","A Griffin"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Easy","name":"In what season did Gwaihir's rescue of Gandalf from Orthanc take place?","answer":"Autumn","options":["Autumn","Winter","Spring","Summer"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Easy","name":"What did Gandalf have to do for two days before Shadowfax finally allowed him near?","answer":"Chase and tame him across the fields","options":["Chase and tame him across the fields","Feed him treats until he trusted him","Sing to him until he calmed down","Battle him in single combat"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Medium","name":"Why could Gwaihir not carry Gandalf all the way to safety after rescuing him from Orthanc?","answer":"He could not bear his weight for a long journey, so he left him at Edoras to find a steed","options":["He could not bear his weight for a long journey, so he left him at Edoras to find a steed","He was being pursued by Nazgûl","He was needed elsewhere in battle","Gandalf ordered him to turn back"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Medium","name":"About how far did Shadowfax carry Gandalf in roughly five days as he raced north?","answer":"Around 600 miles","options":["Around 600 miles","Around 100 miles","Around 1,500 miles","Around 50 miles"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Medium","name":"When the Nazgûl found Gandalf near Weathertop, what did Shadowfax do to aid the Ring-bearer's escape?","answer":"Carried Gandalf far to the north to draw the Ringwraiths away in pursuit","options":["Carried Gandalf far to the north to draw the Ringwraiths away in pursuit","Carried Gandalf straight to the Shire to warn the hobbits","Threw Gandalf off and fled alone","Carried Gandalf into Rivendell immediately"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Hard","name":"Besides news of Gandalf's plight, what other tidings had the Eagles gathered on their flights that Radagast wished to share?","answer":"Wolves and Orcs mustering, the movements of the Nine Riders, and Gollum's escape from Mirkwood","options":["Wolves and Orcs mustering, the movements of the Nine Riders, and Gollum's escape from Mirkwood","The location of the One Ring","The fall of Isengard","The death of Théodred"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Hard","name":"What kinship did Gwaihir hold to Thorondor, mightiest of the Eagles of the First Age?","answer":"He was a descendant of Thorondor","options":["He was a descendant of Thorondor","He was Thorondor himself, reborn","He was unrelated to Thorondor","He was Thorondor's rival"]},
{"leg":"2. Rescue by Gwaihir","difficulty":"Hard","name":"How many miles did Gandalf reportedly chase Shadowfax across the fields of Rohan before taming him?","answer":"Over twenty miles","options":["Over twenty miles","About two miles","Nearly a hundred miles","Less than a mile"]},
// 3. Moria — The Fall into Shadow
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Easy","name":"What race of miners unwittingly awakened the Balrog while delving too deep for mithril?","answer":"The Dwarves of Khazad-dûm","options":["The Dwarves of Khazad-dûm","The Elves of Eregion","The Men of Gondor","The Goblins of the Misty Mountains"]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Easy","name":"What sword did Gandalf wield against the Balrog on the Bridge of Khazad-dûm?","answer":"Glamdring","options":["Glamdring","Andúril","Sting","Orcrist"]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Easy","name":"What fiery weapon did the Balrog wield as it fought Gandalf, alongside its flaming sword?","answer":"A whip of many thongs","options":["A whip of many thongs","A great war-hammer","A spiked mace","A bow of black arrows"]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Medium","name":"What title did Gandalf give himself when he confronted the Balrog, declaring his service to a sacred flame?","answer":"A servant of the Secret Fire, wielder of the flame of Anor","options":["A servant of the Secret Fire, wielder of the flame of Anor","The last of the Istari","The Warden of the West","The Keeper of the Flame of Udûn"]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Medium","name":"What happened to Gandalf's staff during the struggle with the Balrog, just before the bridge broke?","answer":"It was destroyed","options":["It was destroyed","It was thrown into the chasm unbroken","It transformed into a sword","He gave it to Aragorn for safekeeping"]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Medium","name":"In which chamber had the Fellowship fought a desperate battle against Orcs and a cave-troll, just before fleeing to the bridge?","answer":"The Chamber of Mazarbul","options":["The Chamber of Mazarbul","The Chamber of Records","The Hall of Durin","The Chamber of the Bridge"]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Hard","name":"What was the Balrog's true origin, before it became known as Durin's Bane?","answer":"A Maia corrupted by Morgoth in the First Age","options":["A Maia corrupted by Morgoth in the First Age","A Dwarf twisted by dark magic","A spirit created by Sauron","An Orc-chieftain empowered by a Ring"]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Hard","name":"What did Gandalf call the Balrog's own fire, contrasting it with the flame he himself wielded, on the bridge?","answer":"The flame of Udûn","options":["The flame of Udûn","The flame of Anor","The flame of Angband","The flame of Utumno"]},
{"leg":"3. Moria — The Fall into Shadow","difficulty":"Hard","name":"What ancient Dwarven realm, abandoned after the Balrog's awakening centuries earlier, did the Fellowship travel through?","answer":"Khazad-dûm (Moria)","options":["Khazad-dûm (Moria)","Nogrod","Belegost","Erebor"]},
// 4. The Peak of Zirakzigil
{"leg":"4. The Peak of Zirakzigil","difficulty":"Easy","name":"What ultimately happened to the Balrog after its long duel with Gandalf high upon the mountain?","answer":"It was slain, and its body lay broken upon the mountainside","options":["It was slain, and its body lay broken upon the mountainside","It fled back down into Moria's depths","It transformed into a dragon and flew away","It surrendered and became Gandalf's servant"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Easy","name":"What structure stood at the very summit of Celebdil, the site of Gandalf's final battle with the Balrog?","answer":"Durin's Tower","options":["Durin's Tower","The Endless Spire","The Silver Hall","The Tower of Zirak"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Easy","name":"What did Galadriel do for Gandalf once he arrived in Lothlórien to recover?","answer":"She clothed him anew in white","options":["She clothed him anew in white","She gave him a new Ring of Power","She restored his memory with a spell","She sent him back to Isengard immediately"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Medium","name":"What happened to the mountainside itself during Gandalf's climactic battle with the Balrog?","answer":"It was broken and shattered as the Balrog fell in ruin","options":["It was broken and shattered as the Balrog fell in ruin","It remained completely untouched","It collapsed entirely into the lake below","It turned permanently to solid ice"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Medium","name":"What name is given to Gandalf and the Balrog's final duel high in the mountains above Moria?","answer":"The Battle of the Peak","options":["The Battle of the Peak","The Battle of Zirak","The Last Stand of Durin","The Duel of Fire and Shadow"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Medium","name":"Who dispatched Gwaihir to search the mountains for Gandalf's body after his fall?","answer":"Galadriel","options":["Galadriel","Elrond","Celeborn","Radagast"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Hard","name":"What does 'Celebdil,' the Sindarin name for the peak also called Silvertine, translate to in English?","answer":"Silver horn","options":["Silver horn","Silver Spike","Grey Peak","White Horn"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Hard","name":"Tolkien said the peak of Celebdil was inspired by a real mountain view from his youth in which country?","answer":"Switzerland","options":["Switzerland","Norway","Scotland","Austria"]},
{"leg":"4. The Peak of Zirakzigil","difficulty":"Hard","name":"Of the three peaks that stood above Khazad-dûm, which two flanked Celebdil (Zirakzigil)?","answer":"Caradhras (Redhorn) and Fanuidhol (Cloudyhead)","options":["Caradhras (Redhorn) and Fanuidhol (Cloudyhead)","Methedras and Amon Sûl","Dol Guldur and Amon Lanc","Orthanc and Barad-dûr"]},
// 5. Fangorn — The White Rider
{"leg":"5. Fangorn — The White Rider","difficulty":"Easy","name":"How did Legolas and Gimli first react to the mysterious white-clad figure they encountered in Fangorn?","answer":"They prepared to attack, drawing bow and axe","options":["They prepared to attack, drawing bow and axe","They bowed low in immediate reverence","They fled the forest in terror","They offered him food and rest"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Easy","name":"What horse came to Gandalf of its own accord at the edge of Fangorn Forest?","answer":"Shadowfax","options":["Shadowfax","Hasufel","Arod","Brego"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Easy","name":"In what forest did Aragorn, Legolas, and Gimli search for Merry and Pippin, only to find Gandalf instead?","answer":"Fangorn Forest","options":["Fangorn Forest","Mirkwood","Lothlórien","The Old Forest"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Medium","name":"By what Elvish name did Aragorn address Gandalf upon recognizing him in Fangorn?","answer":"Mithrandir","options":["Mithrandir","Olórin","Incánus","Tharkûn"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Medium","name":"Before recognizing him as Gandalf, whom did Aragorn's companions at first believe the white-robed stranger to be?","answer":"Saruman","options":["Saruman","Radagast","Denethor","A Ringwraith"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Medium","name":"By what name did the Rohirrim commonly refer to Fangorn Forest?","answer":"Entwood","options":["Entwood","Greenwood","Old Forest","Mirkwood"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Hard","name":"In earlier, friendlier days, what had Treebeard allowed Saruman to do freely within Fangorn Forest?","answer":"Walk in the forest and talk with him, learning old lore","options":["Walk in the forest and talk with him, learning old lore","Fell any tree he desired","Build a second stronghold there","Command the Ents as soldiers"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Hard","name":"What ominous black crow-like birds are noted as native dwellers of Fangorn Forest?","answer":"Crebain","options":["Crebain","Fell beasts","Nazgûl-moths","Ravens of Erebor"]},
{"leg":"5. Fangorn — The White Rider","difficulty":"Hard","name":"On what day did Aragorn, Legolas, and Gimli enter Fangorn Forest, where they would find Gandalf instead of the hobbits?","answer":"1 March, T.A. 3019","options":["1 March, T.A. 3019","15 February, T.A. 3019","10 March, T.A. 3019","5 April, T.A. 3019"]},
// 6. The Fall of Saruman
{"leg":"6. The Fall of Saruman","difficulty":"Easy","name":"Who overwhelmed and flooded Isengard just before its lord's final confrontation with Gandalf?","answer":"The Ents of Fangorn Forest","options":["The Ents of Fangorn Forest","The Rohirrim cavalry","The Army of the Dead","Gondorian soldiers"]},
{"leg":"6. The Fall of Saruman","difficulty":"Easy","name":"Besides Théoden, Éomer, Gandalf, and Aragorn, which two other companions joined the parley at Orthanc's foot?","answer":"Legolas and Gimli","options":["Legolas and Gimli","Merry and Pippin","Frodo and Sam","Boromir and Faramir"]},
{"leg":"6. The Fall of Saruman","difficulty":"Easy","name":"From where did Saruman speak during his final confrontation with Gandalf, refusing to descend?","answer":"A balcony above the door of Orthanc","options":["A balcony above the door of Orthanc","The very top of the tower","The gates of Isengard","A hidden chamber underground"]},
{"leg":"6. The Fall of Saruman","difficulty":"Medium","name":"By what date had the Ents completely subdued Isengard, just before the parley at Orthanc?","answer":"3 March, T.A. 3019","options":["3 March, T.A. 3019","15 March, T.A. 3019","25 February, T.A. 3019","9 April, T.A. 3019"]},
{"leg":"6. The Fall of Saruman","difficulty":"Medium","name":"Why were the Ents unable to harm Orthanc itself, despite conquering the rest of Isengard?","answer":"The tower's rock was too hard for them to damage","options":["The tower's rock was too hard for them to damage","Saruman's magic shielded it completely","They chose to spare it out of respect","Gandalf ordered them to leave it standing"]},
{"leg":"6. The Fall of Saruman","difficulty":"Medium","name":"What did Gríma Wormtongue believe he was hurling down at the party below when he threw the palantír?","answer":"A mere heavy rock","options":["A mere heavy rock","A vial of dragon-fire","A cursed dagger","A sack of gold"]},
{"leg":"6. The Fall of Saruman","difficulty":"Hard","name":"Before Saruman departed Isengard for good, what did Treebeard compel him to do with the tower?","answer":"Lock it and hand over the keys of Orthanc","options":["Lock it and hand over the keys of Orthanc","Destroy his palantír","Free all his remaining Orcs","Swear an oath never to return"]},
{"leg":"6. The Fall of Saruman","difficulty":"Hard","name":"What river did the Ents divert to flood the pits and forges of Isengard?","answer":"The Isen","options":["The Isen","The Entwash","The Anduin","The Limlight"]},
{"leg":"6. The Fall of Saruman","difficulty":"Hard","name":"How did Saruman treat Wormtongue during their shared captivity in Orthanc after the tower's fall?","answer":"He mistreated him, leaving him weak and thin","options":["He mistreated him, leaving him weak and thin","He treated him as an honored guest","He set him free immediately","He made him joint lord of Isengard"]},
// 7. The Siege of Minas Tirith
{"leg":"7. The Siege of Minas Tirith","difficulty":"Easy","name":"On the Dawnless Day, whom did Gandalf ride out to rescue from the pursuing Nazgûl outside Minas Tirith?","answer":"Faramir","options":["Faramir","Boromir","Prince Imrahil","Beregond"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Easy","name":"From which city did reinforcements under Prince Imrahil arrive to help defend Minas Tirith?","answer":"Dol Amroth","options":["Dol Amroth","Dale","Erebor","Umbar"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Easy","name":"What dark, unnatural phenomenon spread out of Mordor as the siege began, blotting out the sun?","answer":"A great darkness (the Dawnless Day)","options":["A great darkness (the Dawnless Day)","A plague of black birds","A wall of fire","A poisonous fog"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Medium","name":"Wounded while retreating from Osgiliath, Faramir fell in battle against which kind of foe?","answer":"An Easterling champion","options":["An Easterling champion","A Haradrim chieftain","An Orc-captain","The Witch-king himself"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Medium","name":"What did the defenders of Minas Tirith watch the forces of Mordor do throughout the day before the final night assault?","answer":"Dig pits and set up siege engines beyond the walls' range","options":["Dig pits and set up siege engines beyond the walls' range","Retreat back toward Osgiliath","Parley for a surrender","Build a second Black Gate"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Medium","name":"What gruesome projectiles did the forces of Mordor hurl over the walls to break the defenders' spirits?","answer":"The heads of the slain","options":["The heads of the slain","Burning oil casks","Poisoned arrows","Captured banners"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Hard","name":"How did the Witch-king strengthen the battering ram Grond's blows against the Great Gate?","answer":"By crying spells of dreadful power","options":["By crying spells of dreadful power","By dousing it in dragon-fire","By wielding it himself in giant form","By blessing it with a captured palantír"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Hard","name":"About how many men from Belfalas and Dol Amroth arrived to reinforce the garrison just before the siege proper began?","answer":"Nearly 3,000","options":["Nearly 3,000","About 500","Over 10,000","Fewer than 100"]},
{"leg":"7. The Siege of Minas Tirith","difficulty":"Hard","name":"What outer defensive wall around the Pelennor Fields did Faramir's forces fail to hold against the invading host?","answer":"The Rammas Echor","options":["The Rammas Echor","The Ring of Isengard","The Deeping Wall","The Argonath"]},
// 8. The Black Gate & The Passing of the Ring
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Easy","name":"Who came forth from the Black Gate to parley with the Captains of the West before the final battle?","answer":"The Mouth of Sauron","options":["The Mouth of Sauron","The Witch-king","Saruman","Gollum"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Easy","name":"What creature ultimately caused the Ring's destruction by biting it from Frodo's finger?","answer":"Gollum","options":["Gollum","Shelob","An Orc-guard","Sam"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Easy","name":"Which two other Ring-bearers among the Wise sailed from the Grey Havens together with Gandalf?","answer":"Elrond and Galadriel","options":["Elrond and Galadriel","Celeborn and Círdan","Aragorn and Arwen","Bilbo and Frodo"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Medium","name":"What items did the Mouth of Sauron display as false proof that Frodo had been captured?","answer":"Sam's sword, an Elven cloak, and Frodo's mithril-coat","options":["Sam's sword, an Elven cloak, and Frodo's mithril-coat","The One Ring itself","Gandalf's staff","Aragorn's banner"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Medium","name":"About how many soldiers did the Army of the West field at the Black Gate, badly outnumbered by Sauron's forces?","answer":"Fewer than 6,000","options":["Fewer than 6,000","About 500","Over 50,000","Exactly 1,000"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Medium","name":"How did Aragorn arrange his heavily outnumbered army for the battle before the Black Gate?","answer":"In a defensive formation upon two hills, with a mire between them and the Gate","options":["In a defensive formation upon two hills, with a mire between them and the Gate","In a single long battle line facing the Gate","Hidden in ambush within the hills","Split into three columns to flank the enemy"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Hard","name":"What ultimately destroyed the remaining Nazgûl as they flew to intercept Frodo at the moment of the Ring's ruin?","answer":"The eruption of Mount Doom","options":["The eruption of Mount Doom","The Eagles' talons","Aragorn's sword Andúril","Gandalf's staff of light"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Hard","name":"Besides the Black Gate itself, what other great stronghold of Sauron's collapsed to ruin the moment the Ring was destroyed?","answer":"Barad-dûr","options":["Barad-dûr","Minas Morgul","Orthanc","Dol Guldur"]},
{"leg":"8. The Black Gate & The Passing of the Ring","difficulty":"Hard","name":"During the battle at the Black Gate, who did Pippin save from a Troll-chief's grasp by driving his blade into the creature?","answer":"Beregond","options":["Beregond","Merry","Gimli","Prince Imrahil"]}
];

const GANDALF_LEG_META = {
  "1. Isengard — Betrayed by Saruman": {
    shortName: "Isengard — Betrayed",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 250, y: 480 },
    flavor: "You ride to Isengard seeking counsel from Saruman the White, head of your order — and find instead a captor. The White Wizard's true colors, it seems, are no longer white at all.",
    scene: { backdrop: "isengard", player: "gandalf", enemy: "saruman" }
  },
  "2. Rescue by Gwaihir": {
    shortName: "Rescue by Gwaihir",
    enemy: { name: "The Nazgûl (scouting below)", icon: "emblem-nazgul" },
    mapPoint: { x: 280, y: 430 },
    flavor: "Trapped on the pinnacle of Orthanc with no stair down, you have only the sky and a desperate hope that word of your plight has reached a very old friend.",
    scene: { backdrop: "orthanc-pinnacle", player: "gandalf", enemy: "black-rider" }
  },
  "3. Moria — The Fall into Shadow": {
    shortName: "Moria — The Fall",
    enemy: { name: "Durin's Bane (The Balrog)", icon: "emblem-balrog" },
    mapPoint: { x: 400, y: 230 },
    flavor: "On the Bridge of Khazad-dûm, you turn to face the terror that has hunted the Fellowship through the dark — alone, so the others may run.",
    scene: { backdrop: "moria", player: "gandalf", enemy: "balrog" }
  },
  "4. The Peak of Zirakzigil": {
    shortName: "The Peak of Zirakzigil",
    enemy: { name: "Durin's Bane (The Balrog)", icon: "emblem-balrog" },
    mapPoint: { x: 420, y: 195 },
    flavor: "At the world's roof, upon a peak of eternal snow, the fight that began on the bridge of Moria finally ends — and something in you ends with it, and begins again.",
    scene: { backdrop: "zirakzigil", player: "gandalf", enemy: "balrog" }
  },
  "5. Fangorn — The White Rider": {
    shortName: "Fangorn — The White Rider",
    enemy: { name: "Saruman the White", icon: "emblem-hand" },
    mapPoint: { x: 330, y: 460 },
    flavor: "Reborn and renamed, you step from the trees of Fangorn to meet three old companions — who, for one heart-stopping moment, mistake you for your old rival.",
    scene: { backdrop: "fangorn", player: "gandalf-white", enemy: "saruman" }
  },
  "6. The Fall of Saruman": {
    shortName: "The Fall of Saruman",
    enemy: { name: "Gríma Wormtongue", icon: "emblem-wormtongue" },
    mapPoint: { x: 260, y: 468 },
    flavor: "The wizard who once imprisoned you is himself imprisoned now — trapped in his flooded tower, stripped of allies, with only his sniveling servant left to turn against him.",
    scene: { backdrop: "isengard", player: "gandalf-white", enemy: "wormtongue" }
  },
  "7. The Siege of Minas Tirith": {
    shortName: "The Siege of Minas Tirith",
    enemy: { name: "The Witch-king of Angmar", icon: "emblem-witchking" },
    mapPoint: { x: 560, y: 495 },
    flavor: "Mordor's armies break upon the White City's walls, and its Lord Steward's mind breaks with them. You alone stand between the Witch-king and the city's final gate.",
    scene: { backdrop: "minas-tirith", player: "gandalf-white", enemy: "witch-king" }
  },
  "8. The Black Gate & The Passing of the Ring": {
    shortName: "The Black Gate",
    enemy: { name: "Sauron (The Dark Lord)", icon: "emblem-eye" },
    mapPoint: { x: 830, y: 400 },
    flavor: "The last throw of the dice: march the remnant of the West's strength to Mordor's door itself, and buy Frodo the only thing left to give him — time.",
    scene: { backdrop: "black-gate", player: "gandalf-white", enemy: "sauron" }
  }
};

const JOURNEYS = {
  FrodoSam: {
    label: "Frodo & Sam",
    icon: "portrait-frodosam",
    blurb: "Ring-bearer and gardener, master and truest friend — one bears the weight of the Ring, the other refuses to let him bear it alone.",
    questions: FRODOSAM_QUESTIONS,
    legMeta: FRODOSAM_LEG_META,
    // Painted map: names of files in assets/maps and assets/sprites.
    illustratedMap: { image: "middle-earth", traveler: "frodo-sam" }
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
