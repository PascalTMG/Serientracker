const F="Film",S="Serie",P="Special";
const films=t=>t.split("|").map(x=>[x,F]),ser=t=>t.split("|").map(x=>[x,S]);
const base=[].concat(
ser("Eyes of Wakanda"),films("Captain America: The First Avenger"),ser("Agent Carter"),
films("Captain Marvel|Iron Man|Iron Man 2|Der unglaubliche Hulk|Thor|Marvel’s The Avengers|Iron Man 3|Thor – The Dark Kingdom|The Return of the First Avenger"),
ser("Agents of S.H.I.E.L.D. (Staffel 1)"),films("Guardians of the Galaxy"),ser("I Am Groot"),films("Guardians of the Galaxy Vol. 2"),
ser("Agents of S.H.I.E.L.D. (Staffel 2)"),films("Avengers: Age of Ultron|Ant-Man"),
ser("Daredevil (Staffel 1)|Jessica Jones (Staffel 1)|Agents of S.H.I.E.L.D. (Staffel 3)"),films("The First Avenger: Civil War"),
ser("Daredevil (Staffel 2)|Luke Cage (Staffel 1)|Agents of S.H.I.E.L.D. (Staffel 4)"),films("Black Widow|Black Panther|Spider-Man: Homecoming|Doctor Strange"),
ser("Iron Fist (Staffel 1)|The Defenders|The Punisher (Staffel 1)|Jessica Jones (Staffel 2)"),films("Thor: Tag der Entscheidung"),
ser("Luke Cage (Staffel 2)|Iron Fist (Staffel 2)|Daredevil (Staffel 3)|Inhumans|Runaways (Staffel 1–3)|Cloak & Dagger (Staffel 1–2)|The Punisher (Staffel 2)|Jessica Jones (Staffel 3)|Agents of S.H.I.E.L.D. (Staffel 5)"),
films("Ant-Man and the Wasp|Avengers: Infinity War"),ser("Agents of S.H.I.E.L.D. (Staffel 6)|Agents of S.H.I.E.L.D. (Staffel 7)"),films("Avengers: Endgame"),
ser("Loki (Staffel 1 und 2)|What If…? (Staffel 1–3)|Marvel Zombies|WandaVision|The Falcon and the Winter Soldier"),
films("Spider-Man: Far From Home|Shang-Chi|Eternals|Spider-Man: No Way Home|Doctor Strange in the Multiverse of Madness"),
ser("Hawkeye|Moon Knight"),[["Werewolf by Night",P]],ser("Echo|She-Hulk|Ms. Marvel"),films("Thor: Love and Thunder"),ser("Ironheart"),films("Black Panther: Wakanda Forever"),
[["Guardians of the Galaxy Holiday Special",P]],films("Ant-Man and the Wasp: Quantumania|Guardians of the Galaxy Vol. 3"),ser("Secret Invasion"),films("The Marvels|Deadpool & Wolverine"),
ser("Agatha All Along|Daredevil: Born Again (Staffel 1 und 2)"),[["The Punisher: One Last Kill",P]],films("Captain America: Brave New World|Thunderbolts*"),
ser("Wonder Man"),films("The Fantastic Four: First Steps|Spider-Man: Brand New Day"),ser("VisionQuest"),films("Avengers: Doomsday"));
const more={
"Stargate":[].concat(ser("Stargate Origins"),films("Stargate (Film, 1994)"),ser([1,2,3,4,5,6,7].map(n=>"SG-1 (Staffel "+n+")").join("|")+"|SG-1 (Staffel 8)|Atlantis (Staffel 1)|SG-1 (Staffel 9)|Atlantis (Staffel 2)|SG-1 (Staffel 10)|Atlantis (Staffel 3)"),films("Stargate: The Ark of Truth"),ser("Atlantis (Staffel 4)"),films("Stargate: Continuum"),ser("Atlantis (Staffel 5)|Stargate Universe (Staffel 1)|Stargate Universe (Staffel 2)|Stargate Infinity (Animation, nicht Kanon)")),
"Star Trek":[].concat(ser("Enterprise (Staffel 1–4)|Discovery (Staffel 1–2)|Strange New Worlds|Short Treks|Raumschiff Enterprise / TOS (Staffel 1–3)|The Animated Series"),films("Star Trek: Der Film|Star Trek II: Der Zorn des Khan|Star Trek III: Auf der Suche nach Mr. Spock|Star Trek IV: Zurück in die Gegenwart|Star Trek V: Am Rande des Universums|Star Trek VI: Das unentdeckte Land|Star Trek: Section 31"),ser("The Next Generation (Staffel 1–5)|The Next Generation (Staffel 6–7)|Deep Space Nine (Staffel 1–2)"),films("Star Trek: Treffen der Generationen"),ser("Deep Space Nine (Staffel 3–7)|Voyager (Staffel 1–7)"),films("Star Trek: Der erste Kontakt|Star Trek: Der Aufstand|Star Trek: Nemesis"),ser("Lower Decks|Prodigy|Picard (Staffel 1–3)|Discovery (Staffel 3–5)|Starfleet Academy|Very Short Treks"),films("Star Trek (2009, Kelvin-Zeitlinie)|Star Trek Into Darkness|Star Trek Beyond"))};
const L=s=>s.split("|").map(x=>x[0]==="~"?[x.slice(1),S]:[x,F]);
Object.assign(more,{
"Star Wars":L("~Young Jedi Adventures|~The Acolyte|Star Wars Episode I: Die dunkle Bedrohung|Episode II: Angriff der Klonkrieger|The Clone Wars (Film)|~The Clone Wars (Staffel 1–7)|Episode III: Die Rache der Sith|~Tales of the Jedi|~Tales of the Empire|~Tales of the Underworld|~The Bad Batch (Staffel 1–3)|~Maul: Shadow Lord|Solo|~Obi-Wan Kenobi|~Andor (Staffel 1–2)|~Star Wars Rebels (Staffel 1–4)|Rogue One|Episode IV: Eine neue Hoffnung|Episode V: Das Imperium schlägt zurück|Episode VI: Die Rückkehr der Jedi-Ritter|~The Mandalorian (Staffel 1–2)|~Das Buch von Boba Fett|~The Mandalorian (Staffel 3)|~Ahsoka (Staffel 1)|~Skeleton Crew|The Mandalorian & Grogu|~Star Wars Resistance|Episode VII: Das Erwachen der Macht|Episode VIII: Die letzten Jedi|Episode IX: Der Aufstieg Skywalkers|~Visions (nicht Kanon)"),
"DCU (neu)":L("~Creature Commandos|Superman (2025)|~Peacemaker (Staffel 2)|Supergirl (2026)|~Lanterns|Clayface"),
"DCEU (alt)":L("Wonder Woman|Wonder Woman 1984|Man of Steel|Batman v Superman|Suicide Squad|Zack Snyder's Justice League|Aquaman|Shazam!|Birds of Prey|The Suicide Squad|~Peacemaker (Staffel 1)|Black Adam|Shazam! Fury of the Gods|The Flash|Blue Beetle|Aquaman: Lost Kingdom"),
"Harry Potter":L("Phantastische Tierwesen und wo sie zu finden sind|Grindelwalds Verbrechen|Dumbledores Geheimnisse|Harry Potter und der Stein der Weisen|Die Kammer des Schreckens|Der Gefangene von Askaban|Der Feuerkelch|Der Orden des Phönix|Der Halbblutprinz|Die Heiligtümer des Todes Teil 1|Die Heiligtümer des Todes Teil 2|~Harry Potter (HBO-Neuverfilmung, Staffel 1)"),
"Mittelerde":L("~Die Ringe der Macht|Der Hobbit: Eine unerwartete Reise|Der Hobbit: Smaugs Einöde|Der Hobbit: Die Schlacht der Fünf Heere|Die Schlacht der Rohirrim|Die Gefährten|Die zwei Türme|Die Rückkehr des Königs"),
"X-Men":L("X-Men: Erste Entscheidung|X-Men: Zukunft ist Vergangenheit|X-Men Origins: Wolverine|X-Men: Apocalypse|Dark Phoenix|X-Men|X-Men 2|X-Men: Der letzte Widerstand|Wolverine: Weg des Kriegers|Deadpool|Deadpool 2|The New Mutants|Logan"),
"Fast & Furious":L("The Fast and the Furious|2 Fast 2 Furious|Fast & Furious – Neues Modell|Fast Five|Fast & Furious 6|Tokyo Drift|Fast & Furious 7|Fast & Furious 8|Hobbs & Shaw|F9|Fast X"),
"Alien & Predator":L("Prey|Predator|Predator 2|Alien vs. Predator|Aliens vs. Predator 2|Predators|Predator: Upgrade|Prometheus|Alien: Covenant|~Alien: Earth|Alien|Alien: Romulus|Aliens|Alien 3|Alien: Die Wiedergeburt|Predator: Killer of Killers|Predator: Badlands"),
"Jurassic":L("Jurassic Park|Vergessene Welt|Jurassic Park III|~Neue Abenteuer (Camp Cretaceous)|Jurassic World|Das gefallene Königreich|~Die Chaostheorie|Ein neues Zeitalter|Jurassic World: Die Wiedergeburt"),
"Fluch der Karibik":L("Fluch der Karibik|Fluch der Karibik 2|Am Ende der Welt|Fremde Gezeiten|Salazars Rache"),
"John Wick":L("~The Continental|John Wick|John Wick: Kapitel 2|John Wick: Kapitel 3|Ballerina|John Wick: Kapitel 4"),
"Terminator":L("Terminator|Terminator 2|~The Sarah Connor Chronicles|Terminator 3|Die Erlösung|Genisys|Dark Fate|~Terminator Zero"),
"MonsterVerse":L("Kong: Skull Island|~Monarch: Legacy of Monsters|Godzilla (2014)|Godzilla II: King of the Monsters|Godzilla vs. Kong|Godzilla x Kong: The New Empire"),
"Dune":L("~Dune: Prophecy|Dune (2021)|Dune: Part Two|Dune: Part Three|Dune – Der Wüstenplanet (1984)|~Dune – Der Wüstenplanet (Miniserie, 2000)|~Children of Dune (2003)")});
Object.assign(more,{
"James Bond":L("Dr. No|Liebesgrüße aus Moskau|Goldfinger|Feuerball|Man lebt nur zweimal|Im Geheimdienst Ihrer Majestät|Diamantenfieber|Leben und sterben lassen|Der Mann mit dem goldenen Colt|Der Spion, der mich liebte|Moonraker|In tödlicher Mission|Octopussy|Im Angesicht des Todes|Der Hauch des Todes|Lizenz zum Töten|GoldenEye|Der Morgen stirbt nie|Die Welt ist nicht genug|Stirb an einem anderen Tag|Casino Royale|Ein Quantum Trost|Skyfall|Spectre|Keine Zeit zu sterben"),
"Mission: Impossible":L("Mission: Impossible|M:I 2|M:I III|Phantom Protokoll|Rogue Nation|Fallout|Dead Reckoning|The Final Reckoning"),
"Conjuring-Universum":L("The Nun|Annabelle 2|The Nun II|Annabelle|Conjuring|Annabelle 3|Lloronas Fluch|Conjuring 2|Conjuring 3: Im Bann des Teufels|Conjuring 4: Das letzte Kapitel"),
"Saw":L("Saw|Saw II|Saw X|Saw III|Saw IV|Saw V|Saw VI|Saw 3D|Jigsaw|Spiral"),
"Scream":L("Scream|Scream 2|Scream 3|Scream 4|Scream (2022)|Scream VI|Scream 7"),
"Final Destination":L("Final Destination 5|Final Destination|Final Destination 2|Final Destination 3|Final Destination 4|Final Destination: Bloodlines"),
"Insidious":L("Insidious: Chapter 3|Insidious: The Last Key|Insidious|Insidious: Chapter 2|Insidious: The Red Door|Insidious 6"),
"Planet der Affen (neu)":L("Prevolution|Revolution|Survival|New Kingdom"),
"Planet der Affen (alt)":L("Planet der Affen (1968)|Rückkehr zum Planet der Affen|Flucht vom Planet der Affen|Eroberung vom Planet der Affen|Die Schlacht um den Planet der Affen"),
"Indiana Jones":L("~Die Abenteuer des jungen Indiana Jones|Tempel des Todes|Jäger des verlorenen Schatzes|Der letzte Kreuzzug|Königreich des Kristallschädels|Das Rad des Schicksals"),
"Die Tribute von Panem":L("The Ballad of Songbirds & Snakes|Sunrise on the Reaping|The Hunger Games|Catching Fire|Mockingjay Teil 1|Mockingjay Teil 2"),
"Twilight":L("Twilight|New Moon|Eclipse|Breaking Dawn Teil 1|Breaking Dawn Teil 2"),
"Matrix":L("Animatrix|Matrix|Matrix Reloaded|Matrix Revolutions|Matrix Resurrections"),
"Mad Max":L("Mad Max|Mad Max 2|Jenseits der Donnerkuppel|Furiosa|Fury Road"),
"Rocky & Creed":L("Rocky|Rocky II|Rocky III|Rocky IV|Rocky V|Rocky Balboa|Creed|Creed II|Creed III"),
"Rambo":L("Rambo|Rambo II|Rambo III|John Rambo|Rambo: Last Blood"),
"Stirb langsam":L("Stirb langsam|Stirb langsam 2|Jetzt erst recht|Stirb langsam 4.0|Ein guter Tag zum Sterben"),
"Zurück in die Zukunft":L("Zurück in die Zukunft|Teil II|Teil III"),
"Transformers":L("Bumblebee|Aufstieg der Bestien|Transformers|Die Rache|Transformers 3|Ära des Untergangs|The Last Knight|Transformers One (eigene Zeitlinie)"),
"Resident Evil":L("Resident Evil|Apocalypse|Extinction|Afterlife|Retribution|The Final Chapter|Welcome to Raccoon City|~Resident Evil (Netflix)|Resident Evil (2026)"),
"Spider-Man (ältere & Sony)":L("Spider-Man|Spider-Man 2|Spider-Man 3|The Amazing Spider-Man|The Amazing Spider-Man 2|Venom|Venom: Let There Be Carnage|Morbius|Madame Web|Venom: The Last Dance|Kraven the Hunter|Into the Spider-Verse|Across the Spider-Verse"),
"Batman (ältere)":L("Batman (1989)|Batmans Rückkehr|Batman Forever|Batman & Robin|Batman Begins|The Dark Knight|The Dark Knight Rises|Joker|Joker: Folie à Deux|The Batman|~The Penguin"),
"Game of Thrones":L("~A Knight of the Seven Kingdoms|~House of the Dragon|~Game of Thrones"),
"The Walking Dead":L("~The Walking Dead|~Fear the Walking Dead|~World Beyond|~Tales of the Walking Dead|~Dead City|~Daryl Dixon|~The Ones Who Live"),
"Toy Story":L("Toy Story|Toy Story 2|Toy Story 3|Toy Story 4|Toy Story 5|Lightyear"),
"Shrek":L("Shrek|Shrek 2|Shrek der Dritte|Für immer Shrek|Der gestiefelte Kater|Der letzte Wunsch"),
"Ice Age":L("Ice Age|Ice Age 2|Ice Age 3|Ice Age 4|Kollision voraus|Die Abenteuer von Buck Wild"),
"Minions":L("Minions & Monsters|Minions|Auf der Suche nach dem Mini-Boss|Ich – Einfach unverbesserlich|Ich 2|Ich 3|Ich 4"),
"Avatar":L("Aufbruch nach Pandora|The Way of Water|Fire and Ash"),
"Tron":L("Tron|~Tron: Uprising|Tron: Legacy|Tron: Ares"),
"Blade Runner":L("Blade Runner|Blade Runner 2049"),
"Ghostbusters":L("Ghostbusters|Ghostbusters II|Legacy|Frozen Empire|Ghostbusters (2016, eigene Zeitlinie)"),
"Men in Black":L("Men in Black|MIB II|MIB 3|MIB: International"),
"Kingsman":L("The King's Man|The Secret Service|The Golden Circle"),
"Jason Bourne":L("Identität|Verschwörung|Ultimatum|Vermächtnis|Jason Bourne"),
"Maze Runner":L("Die Auserwählten im Labyrinth|In der Brandwüste|In der Todeszone"),
"Narnia":L("Der König von Narnia|Prinz Kaspian|Die Reise auf der Morgenröte"),
"Percy Jackson":L("Diebe im Olymp|Im Bann des Zyklopen|~Percy Jackson (Serie, Staffel 1)|~Percy Jackson (Serie, Staffel 2)|~Percy Jackson (Serie, Staffel 3: Der Fluch des Titanen)"),
"Riddick":L("Pitch Black|Dark Fury|Riddick: Chroniken eines Kriegers|Riddick: Überleben ist seine Rache"),
"The Expendables":L("The Expendables|The Expendables 2|The Expendables 3|Expend4bles"),
"The Witcher":L("~Blood Origin|Nightmare of the Wolf|~The Witcher|Sirens of the Deep")});
more["Fluch der Karibik"]=L("Fluch der Karibik|Fluch der Karibik 2|Am Ende der Welt|Fremde Gezeiten|Salazars Rache");
more["Star Wars"].push(...L("Ewoks: Karawane der Tapferen|Ewoks: Kampf um Endor|~Ewoks|~Droids"));
more["X-Men"].push(...L("~Legion|~The Gifted|~X-Men '97 (Animation)"));
more["DC Universe"]=[].concat(more["DCU (neu)"],more["DCEU (alt)"],more["Batman (ältere)"],L("~Batman (Serie, 1966)|Batman hält die Welt in Atem|Superman (1978)|Superman II|Superman III|Supergirl (1984)|Superman IV|Superman Returns|Swamp Thing (1982)|Steel|Catwoman|Constantine|V wie Vendetta|Watchmen|Jonah Hex|Green Lantern (2011)|~Wonder Woman (Serie, 1975)|~Lois & Clark|~Smallville|~Birds of Prey (Serie)|~Arrow|~The Flash (Serie)|~Constantine (Serie)|~Supergirl (Serie)|~Legends of Tomorrow|~Black Lightning|~Batwoman|~Superman & Lois|~Stargirl|~Gotham|~Pennyworth|~Krypton|~Titans|~Doom Patrol|~Swamp Thing (Serie)|~Gotham Knights|~Batman: The Animated Series|~Superman: The Animated Series|~The New Batman Adventures|~Batman Beyond|~Static Shock|~Justice League (Animation)|~Justice League Unlimited|~Teen Titans|~Young Justice|~Harley Quinn|~Batman: Caped Crusader"));
["DCU (neu)","DCEU (alt)","Batman (ältere)"].forEach(k=>delete more[k]);
Object.assign(more,{
"Halloween":L("Halloween (1978)|Halloween II|Halloween III|Halloween 4|Halloween 5|Halloween 6|Halloween H20|Halloween: Resurrection|Halloween (2007)|Halloween II (2009)|Halloween (2018)|Halloween Kills|Halloween Ends"),
"Freitag der 13.":L("Freitag der 13.|Teil 2|Teil 3|Das letzte Kapitel|Ein neuer Anfang|Jason lebt|Jason im Blutrausch|Todesfalle Manhattan|Jason Goes to Hell|Jason X|Freddy vs. Jason|Freitag der 13. (2009)"),
"Nightmare on Elm Street":L("A Nightmare on Elm Street|Freddy's Revenge|Dream Warriors|The Dream Master|The Dream Child|Freddy's Dead|New Nightmare|A Nightmare on Elm Street (2010)"),
"Evil Dead":L("The Evil Dead|Evil Dead II|Armee der Finsternis|~Ash vs Evil Dead|Evil Dead (2013)|Evil Dead Rise|Evil Dead Burn"),
"Der Pate":L("Der Pate II|Der Pate|Der Pate III"),
"Kung Fu Panda":L("Kung Fu Panda|Kung Fu Panda 2|Kung Fu Panda 3|Kung Fu Panda 4"),
"Drachenzähmen":L("Drachenzähmen leicht gemacht|Drachenzähmen 2|Die geheime Welt"),
"Madagascar":L("Madagascar|Madagascar 2|Madagascar 3|Die Pinguine aus Madagascar"),
"Cars":L("Cars|Cars 2|Cars 3"),
"Sonic":L("Sonic the Hedgehog|Sonic 2|~Knuckles|Sonic 3")});
Object.assign(more,{
"Ocean's":L("Ocean's Eleven|Ocean's Twelve|Ocean's Thirteen|Ocean's 8"),
"Hangover":L("Hangover|Hangover 2|Hangover 3"),
"American Pie":L("American Pie|American Pie 2|American Pie – Jetzt wird geheiratet|American Pie: Das Klassentreffen"),
"Paddington":L("Paddington|Paddington 2|Paddington in Peru"),
"The Purge":L("The First Purge|The Purge|Anarchy|~The Purge (Serie)|Election Year|The Forever Purge"),
"Paranormal Activity":L("Paranormal Activity 3|Paranormal Activity 2|Paranormal Activity|Paranormal Activity 4|Die Gezeichneten|Ghost Dimension|Next of Kin"),
"Der Exorzist":L("Der Exorzist|Exorzist II|Der Exorzist III|Exorzist: Der Anfang|Dominion|~The Exorcist (Serie)|Der Exorzist: Bekenntnis"),
"Karate Kid & Cobra Kai":L("Karate Kid|Karate Kid II|Karate Kid III|Karate Kid IV|Karate Kid (2010)|~Cobra Kai|Karate Kid: Legends"),
"Beverly Hills Cop":L("Beverly Hills Cop|Beverly Hills Cop II|Beverly Hills Cop III|Axel F"),
"Bad Boys":L("Bad Boys|Bad Boys II|Bad Boys for Life|Bad Boys: Ride or Die"),
"Lethal Weapon":L("Lethal Weapon|Lethal Weapon 2|Lethal Weapon 3|Lethal Weapon 4|~Lethal Weapon (Serie)"),
"28 Days Later":L("28 Days Later|28 Weeks Later|28 Years Later|28 Years Later: The Bone Temple"),
"A Quiet Place":L("A Quiet Place: Tag Eins|A Quiet Place|A Quiet Place 2"),
"Die Eiskönigin":L("Die Eiskönigin|Die Eiskönigin 2"),
"Hotel Transsilvanien":L("Hotel Transsilvanien|Hotel Transsilvanien 2|Hotel Transsilvanien 3|Hotel Transsilvanien 4")});
("Austin Powers:3|Blade:3|Ringu:3|Cube:3|The Human Centipede:3|Hostel:3|Wrong Turn:7|Tremors:7|Chucky:8|Hellraiser:11|Texas Chainsaw Massacre:9|Leprechaun:8|Phantasm:5|Candyman:4|Das Omen:6|Der weiße Hai:4|Poltergeist:4|Psycho:4|Lake Placid:6|Sharknado:6|Starship Troopers:5|Underworld:5|The Strangers:5|Terrifier:3|Jeepers Creepers:4|Ich weiß, was du letzten Sommer getan hast:4|Düstere Legenden:3|Pitch Perfect:3|Step Up:5|High School Musical:3|Descendants:4|Magic Mike:3|Fifty Shades of Grey:3|After:5|Culpa Mía:3|The Kissing Booth:3|To All the Boys:3|Bridget Jones:4|My Big Fat Greek Wedding:3|Meine Braut, ihr Vater und ich:4|Nachts im Museum:3|Die nackte Kanone:4|Police Academy:7|Rush Hour:3|Taxi:5|The Transporter:4|96 Hours (Taken):3|Has Fallen:3|The Equalizer:3|xXx:3|Die Mumie (Brendan Fraser):3|Ip Man:4|Die Unfassbaren:3|Knives Out:3|Hercule Poirot (Branagh):3|Robert Langdon (Da Vinci Code):3|Millennium (Schweden):3|Die Bestimmung (Divergent):3|Cloverfield:3|Jumanji:4|RoboCop:4|Dirty Harry:5|Hannibal Lecter:5|Highlander:5|Crocodile Dundee:3|Ein Hund namens Beethoven:8|Free Willy:4|Kevin – Allein zu Haus:6|Santa Clause:3|Mighty Ducks:3|Die Indianer von Cleveland (Major League):3|Scary Movie:6|Friday:3|Barbershop:3|Big Mamas Haus:3|Kuck mal, wer da spricht:3|3 Ninjas:4|Liebling, ich habe die Kinder geschrumpft:3|Spy Kids:5|Gregs Tagebuch (Realfilme):4|Jagdfieber:4|Der König der Löwen (Animation):3|Aladdin (Animation):3|Cinderella (Animation):3|Arielle (Animation):3|TinkerBell:6|In einem Land vor unserer Zeit:14|Trolls:3|SpongeBob (Kinofilme):4|Paw Patrol (Kinofilme):3|Werner:5|Fack ju Göhte:3|Die wilden Kerle:6|Die wilden Hühner:3|Bibi & Tina:5|Hanni & Nanni:4|Ostwind:5|Edelstein-Trilogie (Rubinrot):3|Sissi:3|Winnetou:3|Asterix (Realfilme):5|Die Besucher:3|Der Gendarm von Saint-Tropez:6|Die Olsenbande:14|Drei Farben:3|Dollar-Trilogie:3|Before-Trilogie:3|Cornetto-Trilogie:3|Infernal Affairs:3|Rache-Trilogie (Park Chan-wook):3|Apu-Trilogie:3|V/H/S:8|The Grudge:4|[REC]:4|Pusher:3|Species:4|Critters:5|Ghoulies:4|Silent Hill:3|Tomb Raider:3|Mortal Kombat:4|Shaft:5|Ein ausgekochtes Schlitzohr:3|Herbie:6|Die schrillen Vier (Vacation):5|Porky's:3|Die Rache der Eierköpfe:4|Neon Genesis Evangelion (Rebuild):4|Berserk – Das goldene Zeitalter:3|Kizumonogatari:3|Patlabor:3|Digimon Adventure tri.:6|Fate/stay night Heaven's Feel:3|Naruto (Kinofilme):11|One Piece (Kinofilme):15|Dragon Ball Z (Kinofilme):15|Bleach (Kinofilme):4|Detektiv Conan (Kinofilme):29|Pokémon (Kinofilme):23|My Hero Academia (Kinofilme):4|Mobile Suit Gundam (Filmtrilogie):3|A Better Tomorrow:3|Once Upon a Time in China:6|Police Story:6|Young and Dangerous:6|A Chinese Ghost Story:3|Detective Dee:3|The Monkey King:3|Ong Bak:3|Outrage:3|Samurai (Musashi Miyamoto):3|Rurouni Kenshin:5|Death Note (Realfilme):4|20th Century Boys:3|Detective Chinatown:4|Overheard:3|SPL (Kill Zone):3|The Roundup:4|Whispering Corridors:6|Dhoom:3|Golmaal:5|Krrish:3|Housefull:5|Race:3|Singham:3|Dabangg:3|Tiger (Salman Khan):3|Raaz:4|Hate Story:4|Die drei ??? (Kinofilme):5|Vorstadtkrokodile:3|Rico, Oskar:3|Das Sams:3|Die Schule der magischen Tiere:4|Jerry Cotton:8|Immenhof:5|Angélique:5|Fantomas:3|Les Tuche:5|Monsieur Claude:3|Death Wish:6|Delta Force:3|Missing in Action:3|American Ninja:5|Iron Eagle:4|Behind Enemy Lines:4|The Marine:6|12 Rounds:3|Bring It On:7|Eiskalte Engel:3|Wild Things:4|Ace Ventura:3|Ein Satansbraten (Problem Child):3|Air Bud:5|Halloweentown:4|Zombies (Disney):4|Die unendliche Geschichte:3|Return of the Living Dead:5|Ginger Snaps:3|Hatchet:4|Maniac Cop:3|Pumpkinhead:4|Wishmaster:4|Warlock:3|Mimic:3|Joy Ride:3|Butterfly Effect:3|Death Race:4|The Scorpion King:5|Kickboxer:7|Undisputed:4|Bloodsport:4|Stuart Little:3|Alvin und die Chipmunks:4|Balto:3|Feivel, der Mauswanderer:4").split("|").forEach(e=>{const i=e.lastIndexOf(":"),n=e.slice(0,i);
 if(!more[n])more[n]=Array.from({length:+e.slice(i+1)},(_,k)=>[n+" – Teil "+(k+1),F])});
const AN="Anime-Serien";
more[AN]=L("~One Piece|~Naruto|~Naruto Shippuden|~Boruto|~Bleach|~Dragon Ball|~Dragon Ball Z|~Dragon Ball GT|~Dragon Ball Super|~Dragon Ball Daima|~Detektiv Conan|~Pokémon|~Digimon Adventure|~Yu-Gi-Oh!|~Sailor Moon|~Attack on Titan|~Demon Slayer|~Jujutsu Kaisen|~My Hero Academia|~Chainsaw Man|~Spy x Family|~Frieren|~Solo Leveling|~Dandadan|~Kaiju No. 8|~Sakamoto Days|~Hell's Paradise|~Tokyo Revengers|~Tokyo Ghoul|~Death Note|~Code Geass|~Fullmetal Alchemist|~Fullmetal Alchemist: Brotherhood|~Hunter x Hunter|~Yu Yu Hakusho|~Inuyasha|~Ranma ½|~Fairy Tail|~Black Clover|~Gintama|~JoJo's Bizarre Adventure|~Fire Force|~Soul Eater|~Blue Exorcist|~The Seven Deadly Sins|~Magi|~Sword Art Online|~Log Horizon|~No Game No Life|~Overlord|~Re:Zero|~KonoSuba|~Mushoku Tensei|~That Time I Got Reincarnated as a Slime|~The Rising of the Shield Hero|~The Eminence in Shadow|~Danmachi|~Goblin Slayer|~Grimgar|~Saga of Tanya the Evil|~Ascendance of a Bookworm|~The Apothecary Diaries|~Delicious in Dungeon|~Mashle|~Wind Breaker|~Blue Lock|~Haikyu!!|~Kuroko's Basketball|~Slam Dunk|~Captain Tsubasa|~Hajime no Ippo|~Ace of Diamond|~Yowamushi Pedal|~Free!|~Yuri!!! on Ice|~Run with the Wind|~Initial D|~MF Ghost|~Cowboy Bebop|~Samurai Champloo|~Trigun|~Outlaw Star|~Neon Genesis Evangelion|~Gurren Lagann|~Kill la Kill|~Darling in the Franxx|~Mobile Suit Gundam|~Gundam Wing|~Gundam SEED|~Gundam 00|~Iron-Blooded Orphans|~The Witch from Mercury|~Macross|~86 Eighty-Six|~Aldnoah.Zero|~Ghost in the Shell: Stand Alone Complex|~Psycho-Pass|~Serial Experiments Lain|~Ergo Proxy|~Steins;Gate|~Erased|~Summer Time Rendering|~The Promised Neverland|~Made in Abyss|~Dr. Stone|~Vinland Saga|~Berserk|~Claymore|~Akame ga Kill!|~Parasyte|~Elfen Lied|~Another|~Higurashi|~Mirai Nikki|~Hellsing Ultimate|~Black Lagoon|~Jormungand|~Monster|~Pluto|~Odd Taxi|~Mob Psycho 100|~One-Punch Man|~The Disastrous Life of Saiki K.|~Great Teacher Onizuka|~Assassination Classroom|~Food Wars!|~Bakuman|~Toradora!|~Clannad|~Your Lie in April|~Anohana|~Angel Beats!|~Charlotte|~Violet Evergarden|~Fruits Basket|~Horimiya|~Kaguya-sama: Love is War|~Rascal Does Not Dream of Bunny Girl Senpai|~My Dress-Up Darling|~Komi Can't Communicate|~Quintessential Quintuplets|~Rent-a-Girlfriend|~Nisekoi|~Golden Time|~Nana|~Ouran High School Host Club|~Maid Sama!|~Kimi ni Todoke|~Blue Box|~Oshi no Ko|~Bocchi the Rock!|~K-On!|~Love Live!|~The Melancholy of Haruhi Suzumiya|~Lucky Star|~Nichijou|~Azumanga Daioh|~Laid-Back Camp|~Barakamon|~Mushishi|~Natsume's Book of Friends|~March Comes in Like a Lion|~Hyouka|~A Silent Voice|Your Name|Weathering with You|Suzume|5 Centimeters per Second|The Garden of Words|Chihiros Reise ins Zauberland|Prinzessin Mononoke|Mein Nachbar Totoro|Das wandelnde Schloss|Das Schloss im Himmel|Nausicaä|Kikis kleiner Lieferservice|Porco Rosso|Ponyo|Wie der Wind sich hebt|Der Junge und der Reiher|Die letzten Glühwürmchen|Akira|Ghost in the Shell (1995)|Perfect Blue|Paprika|Millennium Actress|Tokyo Godfathers|Das Mädchen, das durch die Zeit sprang|Summer Wars|Ame & Yuki|Belle|~Baki|~Kengan Ashura|~Record of Ragnarok|~Cyberpunk: Edgerunners|~Devilman Crybaby|~Dororo|~Banana Fish|~Noragami|~D.Gray-man|~Shaman King|~Beyblade|~Zatch Bell!|~Rave Master|~Toriko|~World Trigger|~Twin Star Exorcists|~Seraph of the End");
const P2=(n,s)=>L(s.split("|").map(x=>(x[0]==="~"?"~":"")+n+": "+x.replace("~","")).join("|"));
const animeA={
"Ace of Diamond":"~Staffel 1|~Second Season|~Act II",
"Akame ga Kill!":"~Serie",
"Akira":"Film (1988)",
"Aldnoah.Zero":"~Staffel 1|~Staffel 2",
"Ame & Yuki":"Film (2012)",
"Angel Beats!":"~Serie|~OVAs",
"Anohana":"~Serie|Film (2013)",
"Another":"~OVA: The Other|~Serie",
"Ascendance of a Bookworm":"~Staffel 1|~OVAs|~Staffel 2|~Staffel 3",
"Assassination Classroom":"~Staffel 1|~Staffel 2|365 Days (Film)",
"Attack on Titan":"~Staffel 1|~OVAs|~No Regrets|~Staffel 2|~Staffel 3|~Lost Girls|~Final Season Teil 1–2|~Final Chapters|The Last Attack (Film)",
"Azumanga Daioh":"~Serie",
"Baki":"~Baki the Grappler|~Most Evil Death Row Convicts (OVA)|~Baki|~Son of Ogre|~Baki Hanma",
"Bakuman":"~Staffel 1|~Staffel 2|~Staffel 3",
"Banana Fish":"~Serie",
"Barakamon":"~Serie|~Handa-kun (Prequel)",
"Belle":"Film (2021)",
"Berserk":"~Serie (1997)|Goldenes Zeitalter I|Goldenes Zeitalter II|Goldenes Zeitalter III|~Serie (2016)|~Serie (2017)",
"Beyblade":"~Beyblade|~V-Force|~G-Revolution|~Metal Fusion|~Metal Masters|~Metal Fury|~Shogun Steel|~Burst|~Beyblade X",
"Black Clover":"~Serie|Das Schwert des Hexerkönigs (Film)",
"Black Lagoon":"~Staffel 1|~The Second Barrage|~Roberta's Blood Trail (OVA)",
"Bleach":"~Serie (2004)|Memories of Nobody|The DiamondDust Rebellion|Fade to Black|Hell Verse|~Thousand-Year Blood War Teil 1|~Thousand-Year Blood War Teil 2|~Thousand-Year Blood War Teil 3|~Thousand-Year Blood War Teil 4",
"Blue Box":"~Staffel 1|~Staffel 2",
"Blue Exorcist":"~Staffel 1|Der Film|~Kyoto Saga|~Shimane Illuminati Saga|~The Blue Night Saga",
"Blue Lock":"~Staffel 1|Episode Nagi (Film)|~Staffel 2",
"Bocchi the Rock!":"~Staffel 1|Recap-Filme",
"Boruto":"Boruto: Naruto the Movie|~Naruto Next Generations"};
const myth={
"Griechische Mythologie":L("~Blood of Zeus|Kampf der Titanen (1981)|Kampf der Titanen (2010)|Zorn der Titanen|Krieg der Götter|~Hercules: The Legendary Journeys|~Xena|Herkules (Disney)|Hercules (2014)|Jason und die Argonauten|Troja|~Troja: Untergang einer Stadt|Die Odyssee (2026)|~Die Abenteuer des Odysseus (1997)|~Kaos"),
"Nordische Mythologie":L("~Ragnarok|~Twilight of the Gods|The Northman|Beowulf|Der 13te Krieger|Valhalla Rising|~Vikings|~Vikings: Valhalla|Valhalla (2019)"),
"Ägyptische Mythologie":L("Gods of Egypt|Die Mumie (1999)|The Scorpion King|~Tut"),
"Artus-Sage":L("Excalibur|King Arthur (2004)|King Arthur: Legend of the Sword|Der 1. Ritter|Die Hexe und der Zauberer|Die Ritter der Kokosnuss|~Merlin|~Camelot|~Cursed|The Green Knight"),
"Asiatische Mythologie":L("~Die Reise nach Westen (1986)|The Monkey King (2014)|Ne Zha|Ne Zha 2|Jiang Ziya|47 Ronin|Onmyoji"),
"Indische Mythologie":L("~Ramayan (1987)|~Mahabharat (1988)|Kalki 2898 AD|Hanu-Man|Mahavatar Narsimha")};
for(const [n,s] of Object.entries(animeA))more["Anime – "+n]=P2(n,s);
const SP={};
`Chainsaw Man@1@Reze-Arc (Film)
Charlotte@1@~OVA
Clannad@1@~After Story@Clannad (Film)
Claymore@1
Code Geass@2@Lelouch of the Re;surrection@Akito the Exiled
Cowboy Bebop@1@Der Film
Dandadan@2
Danmachi@5@Arrow of the Orion
Death Note@1@~Relight-Specials
Demon Slayer@0@Mugen Train@~Staffel 1@~Entertainment District@~Swordsmith Village@~Hashira Training@Infinity Castle Teil 1
Detektiv Conan@0@~Serie@Kinofilme (siehe Conan-Reihe)
Dr. Stone@4@~Ryusui (Special)
Dragon Ball Super@0@~Serie@Broly@Super Hero
Fairy Tail@0@~Serie (2009)@Phoenix Priestess@~Serie (2014)@Dragon Cry@~Final Series@~100 Years Quest
Fire Force@3
Food Wars!@5
Free!@3@High Speed!@Timeless Medley@Take Your Marks@The Final Stroke
Frieren@2
Fruits Basket@3@~Serie (2001)@Prelude (Film)
Fullmetal Alchemist@0@~Serie (2003)@Der Eroberer von Shamballa
Fullmetal Alchemist: Brotherhood@0@~Serie@The Sacred Star of Milos
Gintama@0@~Serie (2006)@Gintama: The Movie@~Gintama’ (2011)@Be Forever Yorozuya@~Gintama° (2015)@~Gintama. (2017–2018)@The Very Final
Great Teacher Onizuka@1
Gurren Lagann@1@Gurren-hen (Film)@Lagann-hen (Film)
Haikyu!!@4@Schlacht auf der Müllhalde
Hajime no Ippo@0@~The Fighting@~New Challenger@~Rising
Hell's Paradise@2
Hellsing Ultimate@0@~OVA 1–10
Higurashi@0@~Serie (2006)@~Kai@~Rei@~Gou@~Sotsu
Horimiya@1@~The Missing Pieces
Hunter x Hunter@0@~Serie (1999)@~Serie (2011)@Phantom Rouge@The Last Mission
Initial D@0@~First Stage@~Second Stage@Third Stage (Film)@~Fourth Stage@~Fifth Stage@~Final Stage
Inuyasha@0@~Serie@~The Final Act@~Yashahime
JoJo's Bizarre Adventure@0@~Phantom Blood & Battle Tendency@~Stardust Crusaders@~Diamond is Unbreakable@~Golden Wind@~Stone Ocean@~Steel Ball Run
Jujutsu Kaisen@3@Jujutsu Kaisen 0
K-On!@2@K-On! Der Film
Kaguya-sama: Love is War@3@The First Kiss That Never Ends
Kaiju No. 8@2
Kengan Ashura@2
Kill la Kill@1
Kimi ni Todoke@3
Komi Can't Communicate@2
KonoSuba@3@Legend of Crimson@~An Explosion on This Wonderful World!
Kuroko's Basketball@3@Last Game
Laid-Back Camp@3@Der Film
Log Horizon@3
Love Live!@0@~School Idol Project@The School Idol Movie@~Sunshine!!@~Nijigasaki@~Superstar!!
Magi@0@~The Labyrinth of Magic@~The Kingdom of Magic@~Adventure of Sinbad
Made in Abyss@2@Dawn of the Deep Soul
Macross@0@~Super Dimension Fortress@Do You Remember Love?@~Plus@~Macross 7@~Zero@~Frontier@~Delta
March Comes in Like a Lion@2
Mashle@2
Mob Psycho 100@3
Mushoku Tensei@2
Mushishi@2
My Dress-Up Darling@2
My Hero Academia@8
Natsume's Book of Friends@7
Naruto@0@~Serie@Kinofilme (siehe Naruto-Reihe)
Neon Genesis Evangelion@0@~Serie@The End of Evangelion@Rebuild 1.0@Rebuild 2.0@Rebuild 3.0@Rebuild 3.0+1.0
Nisekoi@2
Noragami@0@~Staffel 1@~Aragoto
One-Punch Man@3
Oshi no Ko@3
Overlord@4@The Sacred Kingdom
Parasyte@1
Psycho-Pass@3@Der Film@Sinners of the System@Providence
Quintessential Quintuplets@2@Der Film
Ranma ½@0@~Serie (1989)@~Remake (2024)
Re:Zero@4
Rent-a-Girlfriend@4
Rurouni Kenshin@1
Sailor Moon@0@~Sailor Moon@~R@~S@~SuperS@~Sailor Stars@~Crystal@Eternal@Cosmos
Seraph of the End@2
Slam Dunk@0@~Serie@The First Slam Dunk
Soul Eater@0@~Serie@~Soul Eater Not!
Spy x Family@3@Code: White
Steins;Gate@0@~Serie@Load Region of Déjà Vu@~Steins;Gate 0
Sword Art Online@0@~Staffel 1@~II@Ordinal Scale@~Alicization@~War of Underworld@Progressive 1@Progressive 2
That Time I Got Reincarnated as a Slime@3@Scarlet Bond
The Disastrous Life of Saiki K.@2@~Reawakened
The Eminence in Shadow@2
The Melancholy of Haruhi Suzumiya@2@Das Verschwinden der Haruhi Suzumiya
The Promised Neverland@2
The Rising of the Shield Hero@4
The Seven Deadly Sins@0@~Staffel 1@~Revival of the Commandments@Prisoners of the Sky@~Wrath of the Gods@~Dragon's Judgement@~Four Knights of the Apocalypse
Tokyo Ghoul@0@~Serie@~√A@~:re
Tokyo Revengers@3
Toradora!@1@~OVA
Trigun@0@~Trigun@Badlands Rumble@~Stampede
Vinland Saga@2
Violet Evergarden@1@Eternity and the Auto Memory Doll@Der Film
World Trigger@3
Yu Yu Hakusho@0@~Serie@Poltergeist Report
Yu-Gi-Oh!@0@~Duel Monsters@~GX@~5D's@~Zexal@~Arc-V@~VRAINS
Yuri!!! on Ice@1`.split("\n").forEach(l=>{const [n,c,...x]=l.replace("Re;surrection","Re\u0001surrection").split("@");
 SP[n]=[...Array.from({length:+c},(_,i)=>"~Staffel "+(i+1)),...x.map(v=>v.replace("Re\u0001surrection","Re;surrection"))]});
const rest=more[AN].filter(([t])=>!(t in animeA));
for(const [t,y] of rest)more["Anime – "+t]=SP[t]?P2(t,SP[t].join("|")):[[t,y]];
const addM=(k,s)=>myth[k].push(...L(s));
myth["Götter in der Gegenwart"]=L("~American Gods|~Lucifer|~Good Omens|Dogma|Percy Jackson und der Fluch der Götter (siehe Percy Jackson)|~Supernatural");
myth["Götter in der Gegenwart"].splice(4,1);
addM("Nordische Mythologie","Thor (siehe MCU)|~The Last Kingdom|~Norsemen|Ritter der Dämonen: Ragnarök");
myth["Nordische Mythologie"]=myth["Nordische Mythologie"].filter(x=>!x[0].includes("siehe")&&!x[0].startsWith("Ritter der"));
addM("Griechische Mythologie","Immortals: Krieg der Götter|Hercules (1958)|Odysseus (1954)|Helena von Troja (1956)|~Olympus|~Atlantis|O Brother, Where Art Thou?");
myth["Griechische Mythologie"]=myth["Griechische Mythologie"].filter(x=>x[0]!=="Immortals: Krieg der Götter");
addM("Ägyptische Mythologie","Die Götter Ägyptens (Doku-Serie entfällt)|Exodus: Götter und Könige");
myth["Ägyptische Mythologie"]=myth["Ägyptische Mythologie"].filter(x=>!x[0].includes("entfällt"));
Object.assign(more,myth);
const par={
"Mel Brooks":L("Frühling für Hitler|Die zwölf Stühle|Der wilde wilde Westen|Frankenstein Junior|Silent Movie|Höhenkoller|Die verrückte Geschichte der Welt|Spaceballs|Das Leben stinkt|Helden in Strumpfhosen|Dracula – Tot aber glücklich|~Get Smart (Mini-Max)|~When Things Were Rotten|~History of the World, Part II|~Spaceballs (Animationsserie)"),
"Parodien":L("Die unglaubliche Reise in einem verrückten Flugzeug|Airplane II|Top Secret!|Die nackte Kanone|Die nackte Kanone 2½|Die nackte Kanone 33⅓|Die nackte Kanone (2025)|Hot Shots!|Hot Shots! Der 2. Versuch|Mafia!|Scary Movie|Scary Movie 2|Scary Movie 3|Scary Movie 4|Scary Movie 5|Scary Movie (2026)|Date Movie|Epic Movie|Meine Frau, die Spartaner und ich|Disaster Movie|Nicht noch ein Teenie-Film|Walk Hard|Superhero Movie|Austin Powers|Austin Powers: Spion in geheimer Missionarsstellung|Austin Powers in Goldständer|Johnny English|Johnny English 2|Johnny English 3|Shaun of the Dead|Hot Fuzz|The World's End|Galaxy Quest|Tropic Thunder|Das Leben des Brian|Die Ritter der Kokosnuss|Der Sinn des Lebens|Der Schuh des Manitu|(T)Raumschiff Surprise|Das Kanu des Manitu|Beilight – Biss zum Abendbrot|Die Pute von Panem|Fantastic Movie|Ghost Movie|Ghost Movie 2|Fifty Shades of Black|Superfast!|~Police Squad!")};
Object.assign(more,par);
const animeSet=[AN,...rest.map(([t])=>"Anime – "+t),...Object.keys(animeA).map(n=>"Anime – "+n),...Object.keys(more).filter(n=>/Evangelion|Berserk –|Kizumonogatari|Patlabor|Digimon|Heaven's Feel|Kinofilme\)|Gundam \(Film/.test(n)&&!/SpongeBob|Paw Patrol/.test(n))];
const IM={"After Passion":["After",2019],"After Truth":["After We Collided",2020],"After Love":["After We Fell",2021],"After Forever":["After Ever Happy",2022],"After Everything":["After Everything",2023]};
more["After"]=L(Object.keys(IM).join("|"));
`Austin Powers=Das Schärfste, was Ihre Majestät zu bieten hat|Spion in geheimer Missionarsstellung|in Goldständer
Blade=Blade|Blade II|Blade: Trinity
Cube=Cube|Cube 2: Hypercube|Cube Zero
Hostel=Hostel|Hostel: Part II|Hostel: Part III
The Human Centipede=First Sequence|Full Sequence|Final Sequence
Chucky=Die Mörderpuppe|Chucky 2|Chucky 3|Chucky und seine Braut|Chucky's Baby|Curse of Chucky|Cult of Chucky|Child's Play (2019)
Der weiße Hai=Der weiße Hai|Der weiße Hai 2|Der weiße Hai 3-D|Der weiße Hai – Die Abrechnung
Psycho=Psycho|Psycho II|Psycho III|Psycho IV
Terrifier=Terrifier|Terrifier 2|Terrifier 3
Jeepers Creepers=Jeepers Creepers|Jeepers Creepers 2|Jeepers Creepers 3|Jeepers Creepers: Reborn
Underworld=Underworld|Underworld: Evolution|Underworld: Aufstand der Lykaner|Underworld: Awakening|Underworld: Blood Wars
Pitch Perfect=Pitch Perfect|Pitch Perfect 2|Pitch Perfect 3
High School Musical=High School Musical|High School Musical 2|High School Musical 3: Senior Year
Magic Mike=Magic Mike|Magic Mike XXL|Magic Mike: The Last Dance
The Kissing Booth=The Kissing Booth|The Kissing Booth 2|The Kissing Booth 3
Nachts im Museum=Nachts im Museum|Nachts im Museum 2|Nachts im Museum: Das geheimnisvolle Grabmal
Rush Hour=Rush Hour|Rush Hour 2|Rush Hour 3
The Transporter=The Transporter|Transporter: The Mission|Transporter 3|The Transporter Refueled
96 Hours (Taken)=96 Hours|96 Hours – Taken 2|96 Hours – Taken 3
Has Fallen=Olympus Has Fallen|London Has Fallen|Angel Has Fallen
The Equalizer=The Equalizer|The Equalizer 2|The Equalizer 3
Die Unfassbaren=Die Unfassbaren|Die Unfassbaren 2|Now You See Me: Now You Don't
Knives Out=Knives Out|Glass Onion|Wake Up Dead Man
Hercule Poirot (Branagh)=Mord im Orient Express|Tod auf dem Nil|A Haunting in Venice
Robert Langdon (Da Vinci Code)=The Da Vinci Code|Illuminati|Inferno
Die Bestimmung (Divergent)=Divergent|Insurgent|Allegiant
Cloverfield=Cloverfield|10 Cloverfield Lane|The Cloverfield Paradox
Jumanji=Jumanji|Jumanji: Willkommen im Dschungel|Jumanji: The Next Level|Jumanji: Open World
RoboCop=RoboCop (1987)|RoboCop 2|RoboCop 3|RoboCop (2014)
Dirty Harry=Dirty Harry|Calahan|Der Unerbittliche|Dirty Harry kommt zurück|Das Todesspiel
Crocodile Dundee=Crocodile Dundee|Crocodile Dundee II|Crocodile Dundee in Los Angeles
Santa Clause=Santa Clause|Santa Clause 2|Santa Clause 3
Drei Farben=Drei Farben: Blau|Drei Farben: Weiß|Drei Farben: Rot
Dollar-Trilogie=Für eine Handvoll Dollar|Für ein paar Dollar mehr|Zwei glorreiche Halunken
Before-Trilogie=Before Sunrise|Before Sunset|Before Midnight
Cornetto-Trilogie=Shaun of the Dead|Hot Fuzz|The World's End
Infernal Affairs=Infernal Affairs|Infernal Affairs II|Infernal Affairs III
Rache-Trilogie (Park Chan-wook)=Sympathy for Mr. Vengeance|Oldboy|Lady Vengeance
Apu-Trilogie=Pather Panchali|Aparajito|Apur Sansar
Sissi=Sissi|Sissi – Die junge Kaiserin|Sissi – Schicksalsjahre einer Kaiserin
Die wilden Hühner=Die wilden Hühner|Die wilden Hühner und die Liebe|Die wilden Hühner und das Leben
Edelstein-Trilogie (Rubinrot)=Rubinrot|Saphirblau|Smaragdgrün
Fack ju Göhte=Fack ju Göhte|Fack ju Göhte 2|Fack ju Göhte 3
Hangover=Hangover|Hangover 2|Hangover 3
Taxi=Taxi|Taxi Taxi|Taxi 3|Taxi 4|Taxi 5`.split("\n").forEach(l=>{const [n,s]=l.split("=");more[n]=L(s)});
more["Austin Powers"]=L("Austin Powers|Austin Powers: Spion in geheimer Missionarsstellung|Austin Powers in Goldständer");
`Wrong Turn=Wrong Turn|Dead End|Left for Dead|Bloody Beginnings|Bloodlines|Last Resort|Wrong Turn: The Foundation (2021)
Tremors=Tremors|Tremors II|Tremors 3|Tremors 4|Tremors 5: Bloodlines|Tremors: A Cold Day in Hell|Tremors: Shrieker Island
Hellraiser=Hellraiser|Hellbound|Hell on Earth|Bloodline|Inferno (Hellraiser)|Hellseeker|Deader|Hellworld|Revelations|Judgment|Hellraiser (2022)
Texas Chainsaw Massacre=Blutgericht in Texas|The Texas Chainsaw Massacre 2|Leatherface: TCM III|The Next Generation (TCM)|Michael Bay's Texas Chainsaw Massacre (2003)|The Beginning|Texas Chainsaw 3D|Leatherface (2017)|Texas Chainsaw Massacre (2022)
Das Omen=Das Omen|Damien: Omen II|Barbaras Baby – Omen III|Omen IV|Das Omen (2006)|Das erste Omen
Candyman=Candyman|Candyman 2|Candyman: Day of the Dead|Candyman (2021)
Poltergeist=Poltergeist|Poltergeist II|Poltergeist III|Poltergeist (2015)
The Strangers=The Strangers|Prey at Night|Chapter 1|Chapter 2|Chapter 3
Police Academy=Police Academy|Jetzt geht's erst richtig los|...und keiner kann sie bremsen|Und jetzt geht's rund|Auftrag Miami Beach|Widerstand zwecklos|Mission in Moskau
Bridget Jones=Schokolade zum Frühstück|Am Rande des Wahnsinns|Bridget Jones' Baby|Mad About the Boy
Step Up=Step Up|Step Up to the Streets|Step Up 3D|Miami Heat|All In
Kevin – Allein zu Haus=Kevin – Allein zu Haus|Kevin – Allein in New York|Wieder allein zu Haus|Home Alone 4|Home Alone: The Holiday Heist|Home Sweet Home Alone
Spy Kids=Spy Kids|Spy Kids 2|Spy Kids 3D|Alle Zeit der Welt|Armageddon
Gregs Tagebuch (Realfilme)=Von Idioten umzingelt!|Gibt's Probleme?|Ich war's nicht!|Böse Falle!
Ostwind=Zusammen sind wir frei|Ostwind 2|Aufbruch nach Ora|Aris Ankunft|Der große Orkan
Hanni & Nanni=Hanni & Nanni|Hanni & Nanni 2|Hanni & Nanni 3|Mehr als beste Freunde
Highlander=Highlander|Highlander II|Highlander III|Endgame|The Source
Hannibal Lecter=Hannibal Rising|Roter Drache|Das Schweigen der Lämmer|Hannibal|Blutmond
Kickboxer=Kickboxer|Kickboxer 2|Kickboxer 3|Kickboxer 4|Kickboxer 5|Vengeance|Retaliation
The Scorpion King=The Scorpion King|Aufstieg eines Kriegers|Kampf um den Thron|Der verlorene Thron|Das Buch der Seelen
Les Tuche=Les Tuche|Les Tuche 2|Les Tuche 3|Les Tuche 4|God Save the Tuche
Monsieur Claude=Monsieur Claude und seine Töchter|Monsieur Claude 2|Monsieur Claude und sein großes Fest`.split("\n").forEach(l=>{const [n,s]=l.split("=");more[n]=L(s)});
`Lake Placid=Lake Placid|Lake Placid 2|Lake Placid 3|The Final Chapter (Lake Placid)|Lake Placid vs. Anaconda|Lake Placid: Legacy
Sharknado=Sharknado|Sharknado 2|Oh Hell No!|The 4th Awakens|Global Swarming|The Last Sharknado
Starship Troopers=Starship Troopers|Held der Föderation|Marauder|Invasion|Traitor of Mars
Ip Man=Ip Man|Ip Man 2|Ip Man 3|Ip Man 4: The Finale
Die Mumie (Brendan Fraser)=Die Mumie|Die Mumie kehrt zurück|Das Grabmal des Drachenkaisers
xXx=xXx – Triple X|xXx 2: The Next Level|Die Rückkehr des Xander Cage
Tomb Raider=Lara Croft: Tomb Raider|Die Wiege des Lebens|Tomb Raider (2018)
Mortal Kombat=Mortal Kombat (1995)|Annihilation|Mortal Kombat (2021)|Mortal Kombat II
Silent Hill=Silent Hill|Silent Hill: Revelation|Return to Silent Hill
[REC]=[REC]|[REC] 2|[REC] 3: Genesis|[REC] 4: Apocalypse
Ginger Snaps=Ginger Snaps|Ginger Snaps II: Entfesselt|Ginger Snaps Back
Warlock=Warlock|Warlock: The Armageddon|Warlock III
Mimic=Mimic|Mimic 2|Mimic 3: Sentinel
Joy Ride=Joy Ride|Joy Ride 2: Dead Ahead|Joy Ride 3: Roadkill
Wishmaster=Wishmaster|Wishmaster 2|Wishmaster 3|Wishmaster 4
Rurouni Kenshin=Rurouni Kenshin|Kyoto Inferno|The Legend Ends|The Final (Kenshin)|The Beginning (Kenshin)
A Better Tomorrow=A Better Tomorrow|A Better Tomorrow II|A Better Tomorrow III
Ong Bak=Ong-Bak|Ong-Bak 2|Ong-Bak 3
Dhoom=Dhoom|Dhoom 2|Dhoom 3
Krrish=Koi... Mil Gaya|Krrish|Krrish 3
Iron Eagle=Der stählerne Adler|Iron Eagle II|Aces: Iron Eagle III|Iron Eagle IV
Delta Force=Delta Force|Delta Force 2|Delta Force 3
Missing in Action=Missing in Action|Missing in Action 2|Braddock
Alvin und die Chipmunks=Alvin und die Chipmunks|Chipmunks 2|Chipmunks 3: Chipbruch|Road Chip
Stuart Little=Stuart Little|Stuart Little 2|Stuart Little 3
Die Besucher=Die Besucher|Die Zeitritter – Auf der Suche nach dem heiligen Zahn|Die Besucher – Sturm auf die Bastille
Fantomas=Fantomas|Fantomas gegen Interpol|Fantomas bedroht die Welt
Rico, Oskar=Rico, Oskar und die Tieferschatten|Rico, Oskar und das Herzgebreche|Rico, Oskar und der Diebstahlstein`.split("\n").forEach(l=>{const [n,s]=l.split("=");more[n]=L(s)});
`Ringu=Ringu|Ringu 2|Ringu 0: Birthday
Leprechaun=Leprechaun|Leprechaun 2|Leprechaun 3|In Space|In the Hood|Back 2 tha Hood|Origins|Leprechaun Returns
Phantasm=Phantasm|Phantasm II|Phantasm III|Phantasm IV: Oblivion|Phantasm: Ravager
Ich weiß, was du letzten Sommer getan hast=Ich weiß, was du letzten Sommer getan hast|Ich weiß noch immer, was du letzten Sommer getan hast|Ich werde immer wissen, was du letzten Sommer getan hast|I Know What You Did Last Summer (2025)
Düstere Legenden=Düstere Legenden|Düstere Legenden 2|Urban Legends: Bloody Mary
Die nackte Kanone=Die nackte Kanone|Die nackte Kanone 2½|Die nackte Kanone 33⅓|Die nackte Kanone (2025)
Scary Movie=Scary Movie|Scary Movie 2|Scary Movie 3|Scary Movie 4|Scary Movie 5|Scary Movie (2026)
Friday=Friday|Next Friday|Friday After Next
Barbershop=Barbershop|Barbershop 2|Barbershop: The Next Cut
Big Mamas Haus=Big Mamas Haus|Big Mamas Haus 2|Big Mama's Haus – Die doppelte Portion
Kuck mal, wer da spricht=Kuck mal, wer da spricht|Kuck mal, wer da spricht 2|Kuck mal, wer da jetzt spricht
Liebling, ich habe die Kinder geschrumpft=Liebling, ich habe die Kinder geschrumpft|Liebling, jetzt haben wir ein Riesenbaby|Liebling, jetzt haben wir uns geschrumpft
Free Willy=Free Willy|Free Willy 2|Free Willy 3|Rettung aus der Piratenbucht
Mighty Ducks=Mighty Ducks|D2: The Mighty Ducks|D3: The Mighty Ducks
Die Indianer von Cleveland (Major League)=Die Indianer von Cleveland|Major League II|Major League: Back to the Minors
Jagdfieber=Jagdfieber|Jagdfieber 2|Jagdfieber 3|Jagdfieber 4
Der König der Löwen (Animation)=Der König der Löwen|Simbas Königreich|Hakuna Matata
Aladdin (Animation)=Aladdin|Dschafars Rückkehr|Aladdin und der König der Diebe
Cinderella (Animation)=Cinderella|Träume werden wahr|Wahre Liebe siegt
Arielle (Animation)=Arielle, die Meerjungfrau|Sehnsucht nach dem Meer|Wie alles begann
TinkerBell=TinkerBell|Die Suche nach dem verlorenen Schatz|Ein Sommer voller Abenteuer|Das Geheimnis der Feenflügel|Die Piratenfee|Die Legende vom Nimmerbiest
Trolls=Trolls|Trolls World Tour|Trolls – Gemeinsam stark
Die wilden Kerle=Die wilden Kerle|Die wilden Kerle 2|Die wilden Kerle 3|Die wilden Kerle 4|Die wilden Kerle 5|Die Legende lebt
Asterix (Realfilme)=Asterix und Obelix gegen Caesar|Mission Kleopatra|Asterix bei den Olympischen Spielen|Im Auftrag Ihrer Majestät|Asterix & Obelix im Reich der Mitte
Winnetou=Der Schatz im Silbersee|Winnetou 1. Teil|Winnetou 2. Teil|Winnetou 3. Teil
Porky's=Porky's|Porky's II|Porky's Revenge
Die schrillen Vier (Vacation)=Die schrillen Vier auf Achse|Hilfe, die Amis kommen|Schöne Bescherung|Die schrillen Vier in Las Vegas|Vacation (2015)
Eiskalte Engel=Eiskalte Engel|Eiskalte Engel 2|Eiskalte Engel 3
Wild Things=Wild Things|Wild Things 2|Wild Things: Diamonds in the Rough|Wild Things: Foursome`.split("\n").forEach(l=>{const [n,s]=l.split("=");more[n]=L(s)});
`12 Rounds=12 Rounds|12 Rounds 2: Reloaded|12 Rounds 3: Lockdown
20th Century Boys=Beginning of the End|The Last Hope|Redemption
A Chinese Ghost Story=A Chinese Ghost Story|A Chinese Ghost Story II|A Chinese Ghost Story III
Ace Ventura=Ace Ventura – Ein tierischer Detektiv|Ace Ventura – Jetzt wird's wild|Ace Ventura Jr.
American Ninja=American Fighter|American Fighter 2|American Fighter 3|American Fighter 4|American Ninja V
Balto=Balto|Auf der Spur der Wölfe|Sein größtes Abenteuer (Balto 3)
Behind Enemy Lines=Behind Enemy Lines|Axis of Evil|Colombia|SEAL Team 8
Bloodsport=Bloodsport|Bloodsport II|Bloodsport III|Bloodsport 4: The Dark Kumite
Bring It On=Girls United|Girls United Again|Alles oder Nichts|In It to Win It|Fight to the Finish|Worldwide Cheersmack|Cheer or Die
Butterfly Effect=Butterfly Effect|Butterfly Effect 2|Butterfly Effect: Revelations
Critters=Critters|Critters 2|Critters 3|Critters 4|Critters Attack!
Culpa Mía=Culpa Mía|Culpa Tuya|Culpa Nuestra
Death Race=Death Race|Death Race 2|Death Race: Inferno|Death Race: Anarchy|Death Race 2050
Death Wish=Ein Mann sieht rot|Der Mann ohne Gnade|Der Rächer von New York|Das Weiße im Auge|Death Wish V|Death Wish (2018)
Descendants=Descendants|Descendants 2|Descendants 3|The Rise of Red
Detective Dee=Das Geheimnis der Phantomflammen|Der Fluch des Seeungeheuers|Die vier himmlischen Könige
Die Rache der Eierköpfe=Die Rache der Eierköpfe|Nerds in Paradise|The Next Generation (Nerds)|Nerds in Love
Die Schule der magischen Tiere=Die Schule der magischen Tiere|Voller Löcher|Die Schule der magischen Tiere 3|Die Schule der magischen Tiere 4
Die unendliche Geschichte=Die unendliche Geschichte|Auf der Suche nach Phantásien|Rettung aus Phantásien
Ein ausgekochtes Schlitzohr=Ein ausgekochtes Schlitzohr|Das ausgekochte Schlitzohr ist wieder auf Achse|Smokey and the Bandit 3
Feivel, der Mauswanderer=Feivel, der Mauswanderer|Feivel im Wilden Westen|Der Schatz von Manhattan|Das Ungeheuer von Manhattan
Fifty Shades of Grey=Fifty Shades of Grey|Gefährliche Liebe|Befreite Lust
Hatchet=Hatchet|Hatchet II|Hatchet III|Victor Crowley
Herbie=Ein toller Käfer|Herbie groß in Fahrt|Die tollen Abenteuer in Monte Carlo|Herbie dreht durch|The Love Bug (1997)|Herbie: Fully Loaded
Maniac Cop=Maniac Cop|Maniac Cop 2|Maniac Cop 3
Meine Braut, ihr Vater und ich=Meine Braut, ihr Vater und ich|Meine Frau, ihre Schwiegereltern und ich|Meine Frau, unsere Kinder und ich|Focker-In-Law
My Big Fat Greek Wedding=My Big Fat Greek Wedding|My Big Fat Greek Wedding 2|My Big Fat Greek Wedding 3
Once Upon a Time in China=Once Upon a Time in China|Once Upon a Time in China II|Once Upon a Time in China III|Once Upon a Time in China IV|Once Upon a Time in China V|Once Upon a Time in China and America
Patlabor=Patlabor: The Movie|Patlabor 2|WXIII
Police Story=Police Story|Police Story 2|Supercop|First Strike|New Police Story|Police Story 2013
Pumpkinhead=Pumpkinhead|Blood Wings|Ashes to Ashes|Blood Feud
Return of the Living Dead=The Return of the Living Dead|Part II|Part III|Necropolis|Rave to the Grave
Species=Species|Species II|Species III|Species: The Awakening
The Grudge=Der Fluch – The Grudge|The Grudge 2|The Grudge 3|The Grudge (2020)
The Marine=The Marine|The Marine 2|The Marine 3|The Marine 4|The Marine 5|The Marine 6
To All the Boys=To All the Boys I've Loved Before|P.S. I Still Love You|Always and Forever
Undisputed=Undisputed|Undisputed II|Undisputed III|Boyka: Undisputed
V/H/S=V/H/S|V/H/S/2|V/H/S: Viral|V/H/S/94|V/H/S/99|V/H/S/85|V/H/S/Beyond|V/H/S/Halloween
Vorstadtkrokodile=Vorstadtkrokodile|Vorstadtkrokodile 2|Vorstadtkrokodile 3
Zombies (Disney)=Zombies|Zombies 2|Zombies 3|Zombies 4
Kizumonogatari=Tekketsu|Nekketsu|Reiketsu
Fate/stay night Heaven's Feel=I. Presage Flower|II. Lost Butterfly|III. Spring Song
Neon Genesis Evangelion (Rebuild)=1.0 You Are (Not) Alone|2.0 You Can (Not) Advance|3.0 You Can (Not) Redo|3.0+1.0 Thrice Upon a Time
Bleach (Kinofilme)=Memories of Nobody|The DiamondDust Rebellion|Fade to Black|Hell Verse
My Hero Academia (Kinofilme)=Two Heroes|Heroes Rising|World Heroes' Mission|You're Next
Naruto (Kinofilme)=Geheimmission im Land des ewigen Schnees|Die Legende des Steins von Gelel|Die Hüter des Sichelmondreiches|Shippuden The Movie|Bonds|The Will of Fire|The Lost Tower|Blood Prison|Road to Ninja|The Last|Boruto: Naruto the Movie`.split("\n").forEach(l=>{const [n,s]=l.split("=");more[n]=L(s)});
`Der Gendarm von Saint-Tropez=Der Gendarm von Saint-Tropez|Der Gendarm vom Broadway|Balduin, der Heiratsmuffel|Balduin, der Schrecken von Saint-Tropez|Louis und seine außerirdischen Kohlköpfe (Gendarm)|Louis' unheimliche Begegnung mit den Politessen
Werner=Werner – Beinhart!|Werner – Das muß kesseln!!!|Werner – Volles Rooää!!!|Werner – Gekotzt wird später!|Werner – Eiskalt!
Die drei ??? (Kinofilme)=Das Geheimnis der Geisterinsel|Das verfluchte Schloss|Erbe des Drachen|Der Karpatenhund|Die drei ??? und der Toteninsel
Bibi & Tina=Bibi & Tina: Der Film|Voll verhext!|Mädchen gegen Jungs|Tohuwabohu total|Einfach anders
Shaft=Shaft (1971)|Liebesgrüße aus Pistolen|Shaft in Afrika|Shaft (2000)|Shaft (2019)
SpongeBob (Kinofilme)=Der SpongeBob Schwammkopf Film|Schwamm aus dem Wasser|Eine schwammtastische Rettung|SpongeBob: Piraten Ahoi!
Paw Patrol (Kinofilme)=Paw Patrol: Der Kinofilm|Der Mighty Kinofilm|The Dino Movie
The Roundup=The Outlaws|The Roundup|The Roundup: No Way Out|The Roundup: Punishment
The Monkey King=The Monkey King (Hongkong)|The Monkey King 2|The Monkey King 3
Millennium (Schweden)=Verblendung|Verdammnis|Vergebung
Pusher=Pusher|Pusher II|Pusher III
Samurai (Musashi Miyamoto)=Samurai I: Musashi Miyamoto|Samurai II: Duel at Ichijoji Temple|Samurai III: Duel at Ganryu Island
Outrage=Outrage|Beyond Outrage|Outrage Coda
Mobile Suit Gundam (Filmtrilogie)=Mobile Suit Gundam I|Soldiers of Sorrow|Encounters in Space`.split("\n").forEach(l=>{const [n,s]=l.split("=");more[n]=L(s)});
const MY={
"Ägyptische Mythologie":"Die Mumie kehrt zurück|Die Mumie (2017)|The Mummy (1932)|Die Mumie (1959)|Stargate (Film, 1994)|Cleopatra (1963)|Land der Pharaonen|Der Prinz von Ägypten|Die zehn Gebote|Nachts im Museum: Das geheimnisvolle Grabmal|Adele und das Geheimnis des Pharaos|~Moon Knight|~Die Kane-Chroniken (angekündigt)|~Mumien Alive!",
"Griechische Mythologie":"Helen of Troy (2003)|Die Odyssee (1997)|Ulysses (1954)|Medea|Orpheus|Orfeu Negro|Perseus der Unbesiegbare|Herkules (1983)|The Legend of Hercules|300|Wonder Woman|Die Abenteuer des Herkules|Mythic Quest (entfällt)|~Young Hercules|~Odysseus (2013)|~Class of the Titans|~KAOS",
"Nordische Mythologie":"Thor|Thor – The Dark Kingdom|Thor: Tag der Entscheidung|Thor: Love and Thunder|Die Legende von Beowulf|Outlander (2008)|Die Nibelungen: Siegfried|Die Nibelungen: Kriemhilds Rache|Die Nibelungen (1966)|Die Nibelungen – Kampf der Könige|Prinz Eisenherz|Pathfinder|Die Wikinger (1958)|Erik der Wikinger|~Vinland Saga|~Record of Ragnarok",
"Artus-Sage":"Die Ritter der Tafelrunde|Camelot (Film)|Lancelot, der verwegene Ritter|Tristan & Isolde|The Kid Who Would Be King|Transformers: The Last Knight|~Die Nebel von Avalon|~Merlin (1998)|~Kaamelott|~The Winter King",
"Asiatische Mythologie":"A Chinese Ghost Story|The Monkey King 2|The Monkey King 3|Die Reise nach Westen (2013)|Creation of the Gods|White Snake|Green Snake|Kubo – Der tapfere Samurai|Raya und der letzte Drache|Chihiros Reise ins Zauberland|Prinzessin Mononoke|Die Legende der Prinzessin Kaguya|~Monkey (1978)|~The New Legends of Monkey|~American Born Chinese",
"Indische Mythologie":"Adipurush|Brahmāstra|Kantara|Kantara: Chapter 1|Ramayana: The Legend of Prince Rama|~Siya Ke Ram|~Devon Ke Dev Mahadev|~The Legend of Hanuman",
"Keltische Mythologie":"Die Melodie des Meeres|Das Geheimnis von Kells|Wolfwalkers|Das geheime Königreich|The Wicker Man|~Britannia",
"Slawische Mythologie":"Ilja Muromez|Abenteuer im Zauberwald|The Witcher (Film-Ableger siehe Witcher)|Der letzte Recke|Baba Jaga|~Gogol",
"Mittel- und südamerikanische Mythologie":"Coco|Manolo und das Buch des Lebens|The Fountain|Apocalypto|~Maya und die Drei|~Victor und Valentino",
"Polynesische Mythologie":"Vaiana|Vaiana 2|Vaiana (Realfilm)|Whale Rider",
"Biblische Stoffe":"Ben Hur|Noah|Die Passion Christi|Samson und Delilah|König David|~The Chosen|~Die Bibel (2013)",
"Götter in der Gegenwart":"Kevin – Allein unter Göttern (entfällt)|Bruce Allmächtig|Evan Allmächtig|~Loki|~Preacher|~Sandman|~Miracle Workers"};
for(const [k,s] of Object.entries(MY)){const add=L(s).filter(x=>!x[0].includes("entfällt")&&!x[0].includes("siehe")&&!x[0].includes("angekündigt"));
 const have=myth[k]||[];myth[k]=more[k]=have.concat(add.filter(x=>!have.some(h=>h[0].toLowerCase()===x[0].toLowerCase())))}
const ST={
"Bud Spencer & Terence Hill":"Gott vergibt… Django nie!|Vier für ein Ave Maria|Hügel der blutigen Stiefel|Die rechte und die linke Hand des Teufels|Vier Fäuste für ein Halleluja|Freibeuter der Meere|Zwei wie Pech und Schwefel|Zwei Missionare|Zwei außer Rand und Band|Zwei sind nicht zu bremsen|Das Krokodil und sein Nilpferd|Zwei Asse trumpfen auf|Zwei bärenstarke Typen|Vier Fäuste gegen Rio|Die Miami Cops|Die Troublemaker",
"Bud Spencer (Solo)":"Plattfuß räumt auf|Plattfuß in Afrika|Plattfuß am Nil|Plattfuß in Hongkong|Sie nannten ihn Mücke|Der Bomber|Banana Joe|Buddy haut den Lukas|Der Große mit seinem außerirdischen Kleinen|~Zwei Supertypen in Miami|~Jack Clementi – Anruf genügt",
"Terence Hill (Solo)":"Mein Name ist Nobody|Nobody ist der Größte|Keiner haut wie Don Camillo|Renegade|Lucky Luke|~Lucky Luke (Serie)|~Don Matteo",
"Jackie Chan":"Die Schlange im Schatten des Adlers|Sie nannten ihn Knochenbrecher|Der Meister mit den gebrochenen Händen|Projekt A|Projekt A II|Powerman|Der rechte Arm der Götter|Armour of God II|Police Story|Police Story 2|Supercop|Drunken Master II|Rumble in the Bronx|First Strike|Mr. Nice Guy|Who Am I?|Rush Hour|Rush Hour 2|Rush Hour 3|Shanghai Noon|Shanghai Knights|The Tuxedo|Das Medaillon|In 80 Tagen um die Welt|New Police Story|The Myth|Little Big Soldier|Karate Kid (2010)|Chinese Zodiac|Dragon Blade|Skiptrace|Kung Fu Yoga|The Foreigner|Bleeding Steel|Ride On|A Legend|Karate Kid: Legends|The Shadow's Edge",
"Bruce Lee":"Die Todesfaust des Cheng Li|Todesgrüße aus Shanghai|Die Todeskralle schlägt wieder zu|Der Mann mit der Todeskralle|Bruce Lee – Mein letzter Kampf|~The Green Hornet|~Warrior|Dragon: Die Bruce Lee Story",
"Die 36 Kammern der Shaolin":"Die 36 Kammern der Shaolin|Rückkehr zu den 36 Kammern der Shaolin|Die Söhne der 36 Kammern der Shaolin"};
for(const [n,s] of Object.entries(ST))more[n]=L(s);
const AF={"Jackie Chan":[["Big and Little Wong Tin Bar", "Big and Little Wong Tin Bar", 1962], ["The Golden Hairpin", "The Golden Hairpin", 1963], ["Liang Shan Po and Chu Ying Tai", "Liang Shan Po and Chu Ying Tai", 1964], ["The Story of Qin Xiang Lin", "The Story of Qin Xiang Lin", 1964], ["The Eighteen Darts (Part 1)", "The Eighteen Darts (Part 1)", 1966], ["The Eighteen Darts (Part 2)", "The Eighteen Darts (Part 2)", 1966], ["Lady of Steel", "Lady of Steel", 1970], ["The Blade Spares None", "The Blade Spares None", 1971], ["The Angry River", "The Angry River", 1971], ["Fist of Fury (Nebenrolle Jackie Chan)", "Fist of Fury", 1972], ["Hapkido", "Hapkido", 1972], ["The Black Tavern", "The Black Tavern", 1972], ["The Brutal Boxer", "The Brutal Boxer", 1972], ["The Bloody Fists", "The Bloody Fists", 1972], ["Stranger from Hong Kong", "Stranger from Hong Kong", 1972], ["Enter the Dragon (Nebenrolle Jackie Chan)", "Enter the Dragon", 1973], ["Facets of Love", "Facets of Love", 1973], ["Not Scared to Die", "Not Scared to Die", 1973], ["Police Woman", "Police Woman", 1973], ["Kung Fu Girl", "Kung Fu Girl", 1973], ["Little Tiger of Canton", "Little Tiger of Canton", 1973], ["Chinese Hercules", "Chinese Hercules", 1973], ["Ambush", "Ambush", 1973], ["The Awaken Punch", "The Awaken Punch", 1973], ["Fist of Unicorn", "Fist of Unicorn", 1973], ["Fist to Fist", "Fist to Fist", 1973], ["Supermen Against the Orient", "Supermen Against the Orient", 1973], ["The Golden Lotus", "The Golden Lotus", 1974], ["Village of Tigers", "Village of Tigers", 1974], ["All in the Family", "All in the Family", 1975], ["Flatfoot in Hong Kong", "Flatfoot in Hong Kong", 1975], ["No End of Surprises", "No End of Surprises", 1975], ["The Golden Lion", "The Golden Lion", 1975], ["The Hand of Death", "The Hand of Death", 1975], ["The Himalayan", "The Himalayan", 1976], ["New Fist of Fury", "New Fist of Fury", 1976], ["The Killer Meteors", "The Killer Meteors", 1976], ["Shaolin Wooden Men", "Shaolin Wooden Men", 1976], ["To Kill with Intrigue", "To Kill with Intrigue", 1977], ["The Face Behind the Mask", "The Face Behind the Mask", 1977], ["Die Schlange im Schatten des Adlers", "Snake in the Eagle's Shadow", 1978], ["Snake & Crane Arts of Shaolin", "Snake & Crane Arts of Shaolin", 1978], ["Magnificent Bodyguards", "Magnificent Bodyguards", 1978], ["Half a Loaf of Kung Fu", "Half a Loaf of Kung Fu", 1978], ["Sie nannten ihn Knochenbrecher", "Drunken Master", 1978], ["Spiritual Kung Fu", "Spiritual Kung Fu", 1978], ["Two in Black Belt", "Two in Black Belt", 1978], ["The Fearless Hyena", "The Fearless Hyena", 1979], ["Dragon Fist", "Dragon Fist", 1979], ["Fists and Guts", "Fists and Guts", 1979], ["Der Meister mit den gebrochenen Händen", "Master with Cracked Fingers", 1979], ["The Young Master", "The Young Master", 1980], ["Battle Creek Brawl", "Battle Creek Brawl", 1980], ["The Cannonball Run", "The Cannonball Run", 1981], ["Dragon Lord", "Dragon Lord", 1982], ["Fantasy Mission Force", "Fantasy Mission Force", 1983], ["Fearless Hyena II", "Fearless Hyena II", 1983], ["Winners and Sinners", "Winners and Sinners", 1983], ["Projekt A", "Project A", 1983], ["Powerman", "Wheels on Meals", 1984], ["Cannonball Run II", "Cannonball Run II", 1984], ["Pom Pom", "Pom Pom", 1984], ["My Lucky Stars", "My Lucky Stars", 1985], ["The Protector", "The Protector", 1985], ["Twinkle, Twinkle, Lucky Stars", "Twinkle, Twinkle, Lucky Stars", 1985], ["Heart of Dragon", "Heart of Dragon", 1985], ["Police Story", "Police Story", 1985], ["Naughty Boys", "Naughty Boys", 1986], ["Der rechte Arm der Götter", "Armour of God", 1986], ["Projekt A II", "Project A II", 1987], ["Police Story 2", "Police Story 2", 1988], ["Dragons Forever", "Dragons Forever", 1988], ["Miracles", "Miracles", 1989], ["I Am Sorry", "I Am Sorry", 1989], ["Island of Fire", "Island of Fire", 1991], ["A Kid from Tibet", "A Kid from Tibet", 1991], ["Armour of God II", "Armour of God II: Operation Condor", 1991], ["Beauty and the Beast (Stimme Jackie Chan)", "Beauty and the Beast", 1991], ["Supercop", "Supercop", 1992], ["Twin Dragons", "Twin Dragons", 1992], ["Supercop 2", "Supercop 2", 1993], ["City Hunter", "City Hunter", 1993], ["Crime Story", "Crime Story", 1993], ["Kin chan no Cinema Jack", "Kin chan no Cinema Jack", 1993], ["Drunken Master II", "Drunken Master II", 1994], ["Thunderbolt", "Thunderbolt", 1995], ["Rumble in the Bronx", "Rumble in the Bronx", 1995], ["First Strike", "First Strike", 1996], ["Mr. Nice Guy", "Mr. Nice Guy", 1997], ["Understanding Time and Space", "Understanding Time and Space", 1997], ["Burn Hollywood Burn", "Burn Hollywood Burn", 1997], ["Who Am I?", "Who Am I?", 1998], ["Rush Hour", "Rush Hour", 1998], ["Mulan (Stimme Jackie Chan)", "Mulan", 1998], ["King of Comedy", "King of Comedy", 1999], ["Gorgeous", "Gorgeous", 1999], ["Gen-X Cops", "Gen-X Cops", 1999], ["Shanghai Noon", "Shanghai Noon", 2000], ["Dragon Heat", "Dragon Heat", 2000], ["The Accidental Spy", "The Accidental Spy", 2001], ["Rush Hour 2", "Rush Hour 2", 2001], ["The Tuxedo", "The Tuxedo", 2002], ["Shanghai Knights", "Shanghai Knights", 2003], ["Vampire Effect", "Vampire Effect", 2003], ["Das Medaillon", "The Medallion", 2003], ["Enter the Phoenix", "Enter the Phoenix", 2004], ["In 80 Tagen um die Welt", "Around the World in 80 Days", 2004], ["The Twins Effect II", "The Twins Effect II", 2004], ["New Police Story", "New Police Story", 2004], ["The Myth", "The Myth", 2005], ["Rob-B-Hood", "Rob-B-Hood", 2006], ["Rush Hour 3", "Rush Hour 3", 2007], ["Kung Fu Zeng", "Kung Fu Zeng", 2007], ["The Forbidden Kingdom", "The Forbidden Kingdom", 2008], ["Kung Fu Panda", "Kung Fu Panda", 2008], ["Shinjuku Incident", "Shinjuku Incident", 2009], ["Looking for Jackie", "Looking for Jackie", 2009], ["The Founding of a Republic", "The Founding of a Republic", 2009], ["The Spy Next Door", "The Spy Next Door", 2010], ["Little Big Soldier", "Little Big Soldier", 2010], ["Karate Kid (2010)", "The Karate Kid", 2010], ["The Legend of Silk Boy", "The Legend of Silk Boy", 2010], ["Kung Fu Panda Holiday", "Kung Fu Panda Holiday", 2010], ["Shaolin", "Shaolin", 2011], ["Kung Fu Panda 2", "Kung Fu Panda 2", 2011], ["1911", "1911", 2011], ["Chinese Zodiac", "CZ12", 2012], ["Personal Tailor", "Personal Tailor", 2013], ["Police Story 2013", "Police Story 2013", 2013], ["The Unbelievable", "The Unbelievable", 2013], ["As the Light Goes Out", "As the Light Goes Out", 2014], ["Dragon Blade", "Dragon Blade", 2015], ["Monkey King: Hero Is Back", "Monkey King: Hero Is Back", 2015], ["Kung Fu Panda 3", "Kung Fu Panda 3", 2016], ["Skiptrace", "Skiptrace", 2016], ["Railroad Tigers", "Railroad Tigers", 2016], ["The Master: A Lego Ninjago Short", "The Master: A Lego Ninjago Short", 2016], ["Kung Fu Yoga", "Kung Fu Yoga", 2017], ["The Nut Job 2", "The Nut Job 2", 2017], ["The Lego Ninjago Movie", "The Lego Ninjago Movie", 2017], ["The Foreigner", "The Foreigner", 2017], ["Bleeding Steel", "Bleeding Steel", 2017], ["Namiya", "Namiya", 2017], ["Zane's Stand Up Promo", "Zane's Stand Up Promo", 2017], ["The Knight of Shadows", "The Knight of Shadows", 2019], ["Viy 2: Journey to China", "Viy 2: Journey to China", 2019], ["The Climbers", "The Climbers", 2019], ["Vanguard", "Vanguard", 2020], ["Wish Dragon", "Wish Dragon", 2021], ["All U Need Is Love", "All U Need Is Love", 2021], ["Good Night Beijing", "Good Night Beijing", 2021], ["Ride On", "Ride On", 2023], ["Hidden Strike", "Hidden Strike", 2023], ["Teenage Mutant Ninja Turtles: Mutant Mayhem", "Teenage Mutant Ninja Turtles: Mutant Mayhem", 2023], ["A Legend", "A Legend", 2024], ["Panda Plan", "Panda Plan", 2024], ["Karate Kid: Legends", "Karate Kid: Legends", 2025], ["The Shadow's Edge", "The Shadow's Edge", 2025], ["Unexpected Family", "Unexpected Family", 2026], ["Panda Plan: The Magical Tribe", "Panda Plan: The Magical Tribe", 2026]],"Bruce Lee":[["Golden Gate Girl", "Golden Gate Girl", 1941], ["The Birth of Mankind", "The Birth of Mankind", 1946], ["Wealth Is Like a Dream", "Wealth Is Like a Dream", 1948], ["Sai See in the Dream", "Sai See in the Dream", 1949], ["The Story of Fan Lei-fa", "The Story of Fan Lei-fa", 1949], ["The Kid (Bruce Lee)", "The Kid", 1950], ["Blooms and Butterflies", "Blooms and Butterflies", 1950], ["Infancy", "Infancy", 1951], ["A Myriad Homes", "A Myriad Homes", 1953], ["Blame It on Father", "Blame It on Father", 1953], ["The Guiding Light", "The Guiding Light", 1953], ["A Mother's Tears", "A Mother's Tears", 1953], ["In the Face of Demolition", "In the Face of Demolition", 1953], ["An Orphan's Tragedy", "An Orphan's Tragedy", 1955], ["Too Late for Divorce", "Too Late for Divorce", 1956], ["The Thunderstorm", "The Thunderstorm", 1957], ["Darling Girl", "Darling Girl", 1957], ["The Orphan", "The Orphan", 1960], ["Marlowe", "Marlowe", 1969], ["Die Todesfaust des Cheng Li", "The Big Boss", 1971], ["Todesgrüße aus Shanghai", "Fist of Fury", 1972], ["Die Todeskralle schlägt wieder zu", "The Way of the Dragon", 1972], ["Der Mann mit der Todeskralle", "Enter the Dragon", 1973], ["Bruce Lee – Mein letzter Kampf", "Game of Death", 1978]]};
for(const [n,l] of Object.entries(AF)){l.forEach(([d,e,y])=>IM[d]=[e,y]);more[n]=l.map(([d])=>[d,F])}
more["Bruce Lee"].push(["The Green Hornet",S]);
const NEB=new Set("Two in Black Belt|Fists and Guts|The Cannonball Run|Cannonball Run II|Pom Pom|Naughty Boys|I Am Sorry|A Kid from Tibet|Beauty and the Beast (Stimme Jackie Chan)|Supercop 2|Kin chan no Cinema Jack|Understanding Time and Space|Burn Hollywood Burn|Mulan (Stimme Jackie Chan)|King of Comedy|Gen-X Cops|Dragon Heat|Vampire Effect|Enter the Phoenix|The Twins Effect II|Kung Fu Zeng|Kung Fu Panda|The Founding of a Republic|The Legend of Silk Boy|Kung Fu Panda Holiday|Kung Fu Panda 2|Personal Tailor|The Unbelievable|As the Light Goes Out|Monkey King: Hero Is Back|Kung Fu Panda 3|The Master: A Lego Ninjago Short|The Nut Job 2|The Lego Ninjago Movie|Zane's Stand Up Promo|Namiya|The Climbers|Wish Dragon|All U Need Is Love|Good Night Beijing|Teenage Mutant Ninja Turtles: Mutant Mayhem".split("|"));
const neben=t=>NEB.has(t)||IM[t]?.[1]<1976;
more["Jackie Chan – Nebenrollen, Cameos & Stimme"]=more["Jackie Chan"].filter(([t])=>neben(t));
more["Jackie Chan"]=more["Jackie Chan"].filter(([t])=>!neben(t));
const doctorWhoClassicSeasons=Array.from({length:26},(_,i)=>"~Doctor Who (Classic 1963) – Staffel "+(i+1)).join("|");
const doctorWhoRevivalSeasons=Array.from({length:15},(_,i)=>"~Doctor Who (Revival 2005) – Staffel "+(i+1)).join("|");
more["Doctor Who"]=L("~Doctor Who – Classic Series (1963–1989)|Doctor Who (1965)|Daleks’ Invasion Earth: 2150 A.D.|"+doctorWhoClassicSeasons+"|Doctor Who (1996 TV-Film)|"+doctorWhoRevivalSeasons+"|~The Curse of Fatal Death|~Scream of the Shalka|~The Sarah Jane Adventures|~K-9|~Torchwood|~Class|~The Infinite Quest|~Dreamland|~Daleks!|~Tales of the TARDIS|~The War Between the Land and the Sea");
