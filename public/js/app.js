const $=id=>document.getElementById(id);
const names=["MCU",...Object.keys(more)].sort((a,b)=>a.localeCompare(b,"de"));
const EX={
"Dark Romance":"Fifty Shades of Grey|Fifty Shades of Grey – Gefährliche Liebe|Fifty Shades of Grey – Befreite Lust|365 Days|365 Days: Dieser Tag|365 Days: Noch ein Tag|After Passion|After Truth|After Love|After Forever|After Everything|Culpa Mía|Culpa Tuya|Culpa Nuestra|9½ Wochen|Secretary|Basic Instinct|Eiskalte Engel|Fatal Attraction|Obsessed|The Boy Next Door|Deep Water|Wuthering Heights (2026)|Crimson Peak|~You – Du wirst mich lieben|~365: Sex/Life|~Elite|~Dark Desire|~Obsession",
"Western":"Spiel mir das Lied vom Tod|Zwei glorreiche Halunken|Die glorreichen Sieben|Django|Django Unchained|The Hateful Eight|Erbarmungslos|Der mit dem Wolf tanzt|Todeszug nach Yuma|True Grit|Tombstone|Rio Bravo|Der Schwarze Falke|Zwölf Uhr mittags|~Yellowstone|~1883|~1923|~Deadwood|~American Primeval",
"Kriegsfilm":"Der Soldat James Ryan|1917|Dunkirk|Das Boot|Die Brücke|Stalingrad|Im Westen nichts Neues (2022)|Apocalypse Now|Full Metal Jacket|Platoon|Black Hawk Down|Hacksaw Ridge|Fury|Schindlers Liste|Der Untergang|~Band of Brothers|~The Pacific|~Masters of the Air",
"Musical":"Grease|The Sound of Music|West Side Story|Mamma Mia!|Mamma Mia! Here We Go Again|La La Land|The Greatest Showman|Les Misérables|Moulin Rouge!|Chicago|Wicked|Wicked: Teil 2|The Rocky Horror Picture Show|Sweeney Todd|~Glee",
"Drama":"Die Verurteilten|Forrest Gump|The Green Mile|Fight Club|Whiplash|Ziemlich beste Freunde|Titanic|Good Will Hunting|Der Club der toten Dichter|~Breaking Bad|~Better Call Saul|~The Sopranos",
"Thriller":"Sieben|Das Schweigen der Lämmer|Shutter Island|Gone Girl|Prisoners|Zodiac|Memento|Inception|No Country for Old Men|~Mindhunter|~Dark",
"Krimi":"Pulp Fiction|GoodFellas|Departed|Heat|L.A. Confidential|Chinatown|~The Wire|~Sherlock|~True Detective|~4 Blocks",
"Liebesfilm":"Wie ein einziger Tag|Pretty Woman|Dirty Dancing|Notting Hill|Stolz und Vorurteil|Ein ganzes halbes Jahr|La La Land|Titanic|~Bridgerton|~Outlander"};
for(const [n,s] of Object.entries(EX)){more[n+" – Auswahl"]=L(s);names.push(n+" – Auswahl")}
names.sort((a,b)=>a.localeCompare(b,"de"));
const GE={
"Abenteuer":"Indiana Jones|Fluch der Karibik|Jurassic|Mittelerde|Narnia|Percy Jackson|Die Mumie (Brendan Fraser)|Tomb Raider|MonsterVerse|Jumanji|Die unendliche Geschichte|Die drei ??? (Kinofilme)",
"Drama":"Drama – Auswahl|Der Pate|Rocky & Creed|Before-Trilogie|Drei Farben|Apu-Trilogie",
"Thriller":"Thriller – Auswahl|Jason Bourne|Hannibal Lecter|Millennium (Schweden)|Rache-Trilogie (Park Chan-wook)|Saw|Die Unfassbaren",
"Krimi":"Krimi – Auswahl|Der Pate|Infernal Affairs|Pusher|Knives Out|Hercule Poirot (Branagh)|Robert Langdon (Da Vinci Code)|Ocean's|Jerry Cotton|Fantomas|Detective Chinatown",
"Liebesfilm":"Liebesfilm – Auswahl|Twilight|Bridget Jones|My Big Fat Greek Wedding|After|Culpa Mía|Fifty Shades of Grey|The Kissing Booth|To All the Boys|Sissi|Angélique|Before-Trilogie",
"Western":"Western – Auswahl|Dollar-Trilogie|Winnetou",
"Kriegsfilm":"Kriegsfilm – Auswahl",
"Musical":"Musical – Auswahl|High School Musical|Descendants|Pitch Perfect|Step Up|Zombies (Disney)",
"Dark Romance":"Dark Romance – Auswahl|Fifty Shades of Grey|After|Culpa Mía",
"Action":"James Bond|Mission: Impossible|Fast & Furious|John Wick|Rocky & Creed|Rambo|Stirb langsam|Terminator|Transformers|Mad Max|Indiana Jones|Jason Bourne|Kingsman|The Expendables|Rush Hour|Taxi|The Transporter|96 Hours (Taken)|Has Fallen|The Equalizer|xXx|Ip Man|Bad Boys|Lethal Weapon|Beverly Hills Cop|Karate Kid & Cobra Kai|Police Story|Once Upon a Time in China|A Better Tomorrow|Ong Bak|Death Wish|Delta Force|Missing in Action|American Ninja|Iron Eagle|Behind Enemy Lines|The Marine|12 Rounds|Death Race|Kickboxer|Undisputed|Bloodsport|Dhoom|Race|Singham|Dabangg|Tiger (Salman Khan)|Dirty Harry|Shaft|RoboCop|Die Mumie (Brendan Fraser)|Tomb Raider|Mortal Kombat|Rurouni Kenshin|SPL (Kill Zone)|The Roundup|Dollar-Trilogie",
"Horror":"Conjuring-Universum|Saw|Scream|Final Destination|Insidious|Halloween|Freitag der 13.|Nightmare on Elm Street|Evil Dead|Resident Evil|Alien & Predator|The Purge|Paranormal Activity|Der Exorzist|28 Days Later|A Quiet Place|Blade|Ringu|Cube|The Human Centipede|Hostel|Wrong Turn|Tremors|Chucky|Hellraiser|Texas Chainsaw Massacre|Leprechaun|Phantasm|Candyman|Das Omen|Der weiße Hai|Poltergeist|Psycho|Lake Placid|Sharknado|The Strangers|Terrifier|Jeepers Creepers|Ich weiß, was du letzten Sommer getan hast|Düstere Legenden|Underworld|V/H/S|The Grudge|[REC]|Species|Critters|Ghoulies|Silent Hill|Return of the Living Dead|Ginger Snaps|Hatchet|Maniac Cop|Pumpkinhead|Wishmaster|Warlock|Mimic|Joy Ride|Whispering Corridors|The Walking Dead|Hannibal Lecter",
"Fantasy":"Harry Potter|Mittelerde|Game of Thrones|The Witcher|Percy Jackson|Narnia|Twilight|Fluch der Karibik|Highlander|A Chinese Ghost Story|The Monkey King|Die unendliche Geschichte|The Scorpion King|Edelstein-Trilogie (Rubinrot)",
"Science-Fiction":"Star Wars|Star Trek|Stargate|Doctor Who|Dune|Jurassic|MonsterVerse|Planet der Affen (neu)|Planet der Affen (alt)|Matrix|Blade Runner|Avatar|Tron|Riddick|Men in Black|Die Tribute von Panem|Maze Runner|Die Bestimmung (Divergent)|Cloverfield|Zurück in die Zukunft|Terminator|Starship Troopers|Butterfly Effect",
"Superhelden":"MCU|DC Universe|X-Men|Spider-Man (ältere & Sony)",
"Komödie":"Hangover|American Pie|Meine Braut, ihr Vater und ich|Nachts im Museum|Die nackte Kanone|Police Academy|Scary Movie|Friday|Barbershop|Big Mamas Haus|Austin Powers|Fack ju Göhte|Werner|Les Tuche|Monsieur Claude|Bring It On|Porky's|Die Rache der Eierköpfe|Die schrillen Vier (Vacation)|Ace Ventura|Der Gendarm von Saint-Tropez|Die Olsenbande|Mel Brooks|Parodien|Cornetto-Trilogie|Ghostbusters|Golmaal|Housefull",
"Familie & Animation":"Toy Story|Shrek|Ice Age|Minions|Kung Fu Panda|Drachenzähmen|Madagascar|Cars|Sonic|Paddington|Die Eiskönigin|Hotel Transsilvanien|TinkerBell|In einem Land vor unserer Zeit|Trolls|Kevin – Allein zu Haus|Stuart Little|Alvin und die Chipmunks|Balto|Die drei ??? (Kinofilme)|Vorstadtkrokodile|Das Sams|Die wilden Kerle|Bibi & Tina|Ostwind|Air Bud|Halloweentown"};
const KO="Komödie – Klassiker";
more[KO]=L("Mission: Rohr frei!|Unternehmen Petticoat|M*A*S*H|Stripes – Ich glaub' mich knutscht ein Elch!|Ich glaub', mich tritt ein Pferd|Caddyshack|Blues Brothers|Die Glücksritter|Der Prinz aus Zamunda|Spione wie wir|Drei Amigos!|Ferris macht blau|Ein Fisch namens Wanda|Twins|Kindergarten Cop|Und täglich grüßt das Murmeltier|Was ist mit Bob?|Dumm und Dümmer|Die Maske|Mrs. Doubtfire|Happy Gilmore|Big Daddy|Billy Madison|Waterboy|Wayne's World|Wayne's World 2|Bill & Teds verrückte Reise durch die Zeit|Beverly Hills Ninja|Dirty Rotten Scoundrels|Ein Ticket für zwei|Schöne Ferien mit Onkel Buck|Meine teuflischen Nachbarn|Loaded Weapon 1|Robin Hood – Helden in Strumpfhosen|Nur 48 Stunden|Manche mögen's heiß|Eins, Zwei, Drei|Die Feuerzangenbowle|Pappa ante portas|Ödi|Otto – Der Film|Otto – Der neue Film|Manta, Manta|Der bewegte Mann|Die Abenteuer des Rabbi Jacob|Louis und seine außerirdischen Kohlköpfe|Brust oder Keule|Der große Blonde mit dem schwarzen Schuh");
names.push(KO);names.sort((a,b)=>a.localeCompare(b,"de"));
GE["Komödie"]+="|"+KO+"|Hot Shots";
more["Hot Shots"]=L("Hot Shots!|Hot Shots! Der 2. Versuch");names.push("Hot Shots");names.sort((a,b)=>a.localeCompare(b,"de"));
function fill(){const g=$("g").value,old=$("w").value;
 $("g").options[0].text="Alle Reihen ("+names.length+")";
 const l=names.filter(n=>{const k=$("ge").value;return !k||GE[k].split("|").includes(n)}).filter(n=>!g||(g==="par"?n in par:g==="myth"?n in myth||n==="Percy Jackson":g==="anime"?animeSet.includes(n):((more[n]||base).length>=10)===(g==="big")));
 $("w").replaceChildren(...l.map(n=>new Option(n)));
 $("w").value=l.includes(old)?old:l.includes("MCU")?"MCU":l[0]}
fill();
$("ge").replaceChildren(new Option("Alle Genres",""),...Object.keys(GE).map(n=>new Option(n)));
$("ge").onchange=()=>{$("g").value="";fill();draw()};
$("g").onchange=()=>{fill();draw()};
const state={};
const key=t=>"s-"+t.toLowerCase().replace(/[^a-z0-9]+/g,"-");
const norm=s=>s.toLowerCase().replace(/[^a-z0-9äöüß]/g,"");
const YR={};
const years=(w,s)=>{YR[w]={};s.split("|").forEach(e=>{const [t,v]=e.split("=");YR[w][t]=v})};
years("MCU","Eyes of Wakanda=Antike bis 1896|Captain America: The First Avenger=1942–45|Agent Carter=1946|Captain Marvel=1995|Iron Man=2008–10|Iron Man 2=2010|Der unglaubliche Hulk=2010|Thor=2010|Marvel’s The Avengers=2012|Iron Man 3=2012|Thor – The Dark Kingdom=2013|The Return of the First Avenger=2014|Guardians of the Galaxy=2014|Guardians of the Galaxy Vol. 2=2014|Avengers: Age of Ultron=2015|Ant-Man=2015|The First Avenger: Civil War=2016|Black Widow=2016|Black Panther=2016|Spider-Man: Homecoming=2016|Doctor Strange=2016–17|Thor: Tag der Entscheidung=2017|Ant-Man and the Wasp=2018|Avengers: Infinity War=2018|Avengers: Endgame=2018 und 2023|WandaVision=2023|The Falcon and the Winter Soldier=2024|Spider-Man: Far From Home=2024|Shang-Chi=2024|Eternals=2024|Spider-Man: No Way Home=2024|Doctor Strange in the Multiverse of Madness=2024|Hawkeye=2024|Thor: Love and Thunder=2025|Black Panther: Wakanda Forever=2025|Ant-Man and the Wasp: Quantumania=2026|Guardians of the Galaxy Vol. 3=2026|The Marvels=2026");
years("Star Wars","Star Wars Episode I: Die dunkle Bedrohung=32 VSY|Episode II: Angriff der Klonkrieger=22 VSY|Episode III: Die Rache der Sith=19 VSY|Solo=ca. 10 VSY|Obi-Wan Kenobi=9 VSY|Rogue One=0 VSY|Episode IV: Eine neue Hoffnung=0|Episode V: Das Imperium schlägt zurück=3 NSY|Episode VI: Die Rückkehr der Jedi-Ritter=4 NSY|The Mandalorian (Staffel 1–2)=ab 9 NSY|Episode VII: Das Erwachen der Macht=34 NSY|Episode VIII: Die letzten Jedi=34 NSY|Episode IX: Der Aufstieg Skywalkers=35 NSY");
years("Harry Potter","Phantastische Tierwesen und wo sie zu finden sind=1926|Grindelwalds Verbrechen=1927|Dumbledores Geheimnisse=1932|Harry Potter und der Stein der Weisen=1991–92|Die Kammer des Schreckens=1992–93|Der Gefangene von Askaban=1993–94|Der Feuerkelch=1994–95|Der Orden des Phönix=1995–96|Der Halbblutprinz=1996–97|Die Heiligtümer des Todes Teil 1=1997|Die Heiligtümer des Todes Teil 2=1998");
function all(){const seen={};names.forEach(w=>{if(w==="Anime-Serien")return;items(w).forEach(i=>{if(!seen[i.id])seen[i.id]={...i,w}})});return Object.values(seen)}
function items(w=$("w").value){
 const a=(w?more[w]||base:[]).map(([t,y])=>({id:key(t),t,y}));
 Object.keys(state).filter(k=>k.startsWith("c-")&&((s=>/^(DCU|DCEU|Batman)/.test(s)?"DC Universe":s)(state[k].w||"MCU"))===w).sort().forEach(k=>a.push({id:k,t:state[k].t,y:state[k].y}));
 return a}
let pr="";
try{pr=localStorage.getItem("profil")||""}catch(e){}
if(!["","p2-","p3-","p4-"].includes(pr))pr="";
const PF=["","p2-","p3-","p4-"];
try{if(localStorage.getItem("profil")!==null)document.getElementById("who").hidden=true}catch(e){}
function profiles(){const n=state.profiles?.n||["Pascal","Baby","Profil 3","Profil 4"];
 $("pf").replaceChildren(...n.map((x,i)=>new Option(x,PF[i])));$("pf").value=pr;
 $("faces").replaceChildren(...n.map((x,i)=>{const b=document.createElement("button"),c=document.createElement("b"),s=document.createElement("span");b.type="button";c.textContent=x.slice(0,1).toUpperCase();c.style?.setProperty("--h",[200,330,30,140][i]);s.textContent=x;b.append(c,s);b.onclick=()=>{pr=PF[i];try{localStorage.setItem("profil",pr)}catch(e){}$("who").hidden=true;draw()};return b}))}
function actors(){const r={"Jackie Chan":["Jackie Chan","Jackie Chan – Nebenrollen, Cameos & Stimme"],"Bruce Lee":["Bruce Lee"],"Bud Spencer":["Bud Spencer & Terence Hill","Bud Spencer (Solo)"],"Terence Hill":["Bud Spencer & Terence Hill","Terence Hill (Solo)"]};
 return Object.fromEntries(Object.entries(r).map(([n,w])=>[n,w.flatMap(x=>items(x).map(i=>i.id))]))}
const mediaCache=new Map(),mediaRequests=new Map(),posterQueue=[];
const mediaGenres=new Map();
let posterUnavailable=false,posterRequestsActive=0;
let selectedPerson=null,selectedCredits=[],personSearchSequence=0,genreFilterLoading=false;
function posterStatus(message){$("posterStatus").textContent=message}
function updateMediaGenreOptions(){
 const select=$("mg"),current=select.value;
 const options=new Map(Array.from(select.options).slice(1).map(option=>[option.value,option.textContent]));
 for(const name of mediaGenres.values())options.set(name,name);
 select.replaceChildren(new Option("Alle Film- und Seriengenres",""),...Array.from(options,([value,label])=>new Option(label,value)).sort((a,b)=>a.text.localeCompare(b.text,"de")));
 select.value=current;
}
function posterTitle(item){
 return (IM[item.t]?.[0]||item.t)
  .replace(/^Anime\s*[–-]\s*/i,"")
  .replace(/ – Teil \d+$/,"")
  .replace(/ – Staffel \d+$/i,"")
  .replace(/ – Classic Series \([^)]*\)/i,"")
  .replace(/\s*\((?:Classic 1963|Revival 2005)\)/i,"")
  .replace(/\s*\((?:Staffel|Serie|Film|19|20)[^)]*\)/gi,"")
  .trim()
}
function mediaKey(item){
 return [(item.y===S?"tv":"movie"),posterTitle(item),IM[item.t]?.[1]||"",seasonNumber(item)||""].join("|");
}
function seasonNumber(item){
 return Number(item.t.match(/(?:Staffel|Season)\s*(\d+)/i)?.[1])||0;
}
function seasonLabel(item){
 const match=item.t.match(/(?:Staffel|Season)\s*\d+(?:[–-]\d+)?/i);
 return match?" – "+match[0]:"";
}
function doctorEra(item){
 if($("w").value!=="Doctor Who")return "";
 const season=seasonNumber(item);
 if(item.t.includes("Classic 1963")){
  if(season<=3)return "1. Doctor";
  if(season<=6)return "2. Doctor";
  if(season<=11)return "3. Doctor";
  if(season<=17)return "4. Doctor";
  if(season<=20)return "5. Doctor";
  if(season<=23)return "6. Doctor";
  if(season<=26)return "7. Doctor";
 }
 if(item.t.includes("Revival 2005")){
  if(season===1)return "9. Doctor";
  if(season<=4)return "10. Doctor";
  if(season<=7)return "11. Doctor";
  if(season<=10)return "12. Doctor";
  if(season<=13)return "13. Doctor";
  if(season===14)return "14. Doctor";
  if(season===15)return "15. Doctor";
 }
 return "";
}
function normalizedMediaTitle(title){
 return title.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"")
}
async function searchMedia(item,kind,title){
 const params=new URLSearchParams({kind,query:title});
 const year=IM[item.t]?.[1]||item.t.match(/(?:19|20)\d{2}/)?.[0];
 if(year)params.set("year",String(year));
 const response=await fetch("/api/posters?"+params);
 if(response.status===503){
  posterUnavailable=true;
  posterStatus("TMDb-Zugang fehlt. TMDB_READ_ACCESS_TOKEN in Vercel setzen.");
  return null;
 }
 if(!response.ok)throw new Error("TMDb-Suche antwortete mit HTTP "+response.status);
 const results=(await response.json()).results||[];
 const wanted=new Set([item.t,title,posterTitle(item)].map(normalizedMediaTitle));
 return results.find(result=>
  [result.title,result.originalTitle].some(value=>value&&wanted.has(normalizedMediaTitle(value)))
 )||null;
}
async function findMedia(item){
 const initialKind=item.y===S?"tv":"movie";
 const key=mediaKey(item);
 if(mediaCache.has(key))return mediaCache.get(key);
 if(mediaRequests.has(key))return mediaRequests.get(key);
 const request=(async()=>{
  if(posterUnavailable)return null;
  const titles=[...new Set([posterTitle(item),item.t])];
  let match=null,kind=initialKind;
  for(const title of titles){
   match=await searchMedia(item,kind,title);
   if(match||posterUnavailable)break;
  }
  if(!match&&!posterUnavailable){
   kind=initialKind==="movie"?"tv":"movie";
   for(const title of titles){
    match=await searchMedia(item,kind,title);
    if(match||posterUnavailable)break;
   }
  }
  if(!match)return null;
  let details={};
  try{
   const params=new URLSearchParams({kind:"details",mediaType:kind,id:String(match.id)});
   if(kind==="tv"&&seasonNumber(item))params.set("season",String(seasonNumber(item)));
   const response=await fetch("/api/posters?"+params);
   if(response.ok)details=await response.json();
  }catch(error){console.error("TMDb-Details konnten nicht geladen werden:",error)}
  const media={...match,...details,mediaType:kind,releaseDate:details.releaseDate||"",genreNames:(details.genres||[]).map(genre=>genre.name)};
  for(const genre of (details.genres||[]))mediaGenres.set(genre.id,genre.name);
  updateMediaGenreOptions();
  return media;
 })().catch(error=>{
  console.error("TMDb-Mediendaten konnten nicht geladen werden:",error);
  posterStatus("TMDb-Daten konnten nicht geladen werden. Bitte Verbindung prüfen.");
  return null;
 }).then(result=>{
  mediaCache.set(key,result);
  return result;
 }).finally(()=>mediaRequests.delete(key));
 mediaRequests.set(key,request);
 return request;
}
async function loadPoster(image){
 const item={t:image.dataset.posterTitle,y:image.dataset.posterKind==="tv"?S:F};
 const media=await findMedia(item);
 if(media&&image.isConnected){
  if(media.posterPath)image.src="https://image.tmdb.org/t/p/w342"+media.posterPath;
  const card=image.closest("label"),title=card?.querySelector(".item-title"),kind=card?.querySelector(".item-kind"),genres=card?.querySelector(".genre-list"),link=card?.querySelector(".imdb-link");
 if(title)title.textContent=(media.originalTitle||media.title||posterTitle(item))+seasonLabel(item);
 const credit=matchingPersonCredit(item);
 if(kind)kind.textContent=credit
  ?(media.mediaType==="tv"?S:F)+(credit.year?" · "+credit.year:"")+" · "+credit.role
  :(media.mediaType==="tv"?S:F)+(media.title&&media.originalTitle&&media.title!==media.originalTitle?" · "+media.title:"")+(media.releaseDate?" · "+media.releaseDate.slice(0,4):"");
  if(genres&&media.genreNames.length)genres.replaceChildren(...media.genreNames.map(name=>{const tag=document.createElement("span");tag.textContent=name;return tag}));
  if(link&&media.imdbId)link.href="https://www.imdb.com/title/"+media.imdbId+"/";
  if(media.mediaType!==(item.y===S?"tv":"movie")||media.originalTitle||media.genreNames.length)posterStatus("Titel, IMDb-ID, Genre und Poster werden mit TMDb abgeglichen.");
 }
}
function matchingPersonItems(){
 return all().filter(item=>{
  const titles=[item.t,posterTitle(item)].map(normalizedMediaTitle);
  return selectedCredits.some(credit=>
   [credit.title,credit.originalTitle].some(title=>title&&titles.includes(normalizedMediaTitle(title)))
  );
 });
}
function matchingPersonCredit(item){
 const titles=[item.t,posterTitle(item)].map(normalizedMediaTitle);
 return selectedCredits.find(credit=>
  [credit.title,credit.originalTitle].some(title=>title&&titles.includes(normalizedMediaTitle(title)))
 );
}
function renderPeople(results){
 const container=$("people");
 if(selectedPerson){
  const button=document.createElement("button");
  button.type="button";button.textContent="× "+selectedPerson.name+" – Suche zurücksetzen";
  button.onclick=()=>{selectedPerson=null;selectedCredits=[];renderPeople([]);draw()};
  container.replaceChildren(button);
  return;
 }
 const era=doctorEra(i);
 if(era)m.textContent+=(m.textContent?" · ":"")+era;
 container.replaceChildren(...results.map(person=>{
  const button=document.createElement("button");
  button.type="button";button.textContent=person.name+(person.department?" · "+person.department:"");
  if(person.profilePath){
   const image=document.createElement("img");image.alt="";image.loading="lazy";image.src="https://image.tmdb.org/t/p/w92"+person.profilePath;button.prepend(image);
  }
  button.onclick=async()=>{
   button.disabled=true;
   try{
    const response=await fetch("/api/posters?"+new URLSearchParams({kind:"credits",personId:String(person.id)}));
    if(!response.ok)throw new Error("Personenfilmografie antwortete mit HTTP "+response.status);
    const payload=await response.json();
    selectedPerson=person;selectedCredits=Array.isArray(payload.credits)?payload.credits:[];
    renderPeople([]);draw();
   }catch(error){
    console.error(error);button.disabled=false;posterStatus("Personenfilmografie konnte nicht geladen werden.");
   }
  };
  return button;
 }));
}
async function searchPeople(query){
 const sequence=++personSearchSequence;
 selectedPerson=null;selectedCredits=[];
 $("people").replaceChildren();
 if(query.length<2)return;
 try{
  const response=await fetch("/api/posters?"+new URLSearchParams({kind:"person",query}));
  if(!response.ok)throw new Error("Personensuche antwortete mit HTTP "+response.status);
  const payload=await response.json();
  if(sequence===personSearchSequence&&!selectedPerson)renderPeople(Array.isArray(payload.results)?payload.results:[]);
 }catch(error){
  console.error("Personensuche fehlgeschlagen:",error);
 }
}
async function loadGenreCatalog(){
 const query=$("q").value.trim(),catalog=selectedPerson?matchingPersonItems():query?all().filter(item=>norm(item.t).includes(norm(query))):items();
 const work=[...catalog];
 genreFilterLoading=true;posterStatus("Genres der aktuellen Reihe werden geladen …");
 await Promise.all(Array.from({length:3},async()=>{
  while(work.length){
   const item=work.shift();
   if(item)await findMedia(item);
  }
 }));
 genreFilterLoading=false;
 posterStatus("Genres aktualisiert.");
 draw();
}
async function loadTimelineCatalog(){
 const catalog=selectedPerson?matchingPersonItems():$("q").value.trim()?all().filter(item=>norm(item.t).includes(norm($("q").value.trim()))):items();
 const work=[...catalog];
 posterStatus("TMDb-Kategorien und Veröffentlichungsdaten werden geladen …");
 await Promise.all(Array.from({length:3},async()=>{
  while(work.length){
   const item=work.shift();
   if(item)await findMedia(item);
  }
 }));
 posterStatus("Timeline-Daten aktualisiert.");
 draw();
}
function queuePoster(image){
 posterQueue.push(image);
 drainPosterQueue();
}
function drainPosterQueue(){
 while(posterRequestsActive<3&&posterQueue.length){
  const image=posterQueue.shift();
  if(!image.isConnected||posterUnavailable)continue;
  posterRequestsActive++;
  loadPoster(image).finally(()=>{posterRequestsActive--;drainPosterQueue()});
 }
}
const posterObserver=typeof IntersectionObserver==="undefined"?null:new IntersectionObserver(entries=>{
 entries.forEach(entry=>{
  if(entry.isIntersecting){posterObserver.unobserve(entry.target);queuePoster(entry.target)}
 })
},{rootMargin:"300px"});
function draw(){
 profiles();
 const query=$("q").value.trim(),q=norm(query),who=q.length>3?Object.entries(actors()).filter(([n])=>norm(n).includes(q)).flatMap(([,v])=>v):[];
 const a=selectedPerson?matchingPersonItems():q?all().filter(i=>norm(i.t).includes(q)||who.includes(i.id)):items();
 const selectedGenre=$("mg").value;
 const filtered=a.filter(item=>{
  if(!selectedGenre||genreFilterLoading)return true;
  const cached=mediaCache.get(mediaKey(item));
  return cached?.genreNames?.includes(selectedGenre)||false;
 });
 const tl=!q&&!selectedPerson&&$("tl").checked,f=$("f").value,n=filtered.filter(i=>state[pr+i.id]?.done).length;
 $("timelineOrder").hidden=!tl;
 $("timelineNote").hidden=!tl;
 $("stat").textContent=n+" von "+filtered.length+" gesehen";$("pr").value=n;$("pr").max=filtered.length;
 if(selectedPerson)$("stat").textContent=selectedPerson.name+" – "+n+" von "+filtered.length+" gefundenen Titeln gesehen";
 const list=$("list");
 list.classList.toggle("timeline",tl);
 if(tl){
  const themes={"MCU":"multiverse","DC Universe":"metropolis","Stargate":"gate","Star Wars":"blueprint","Doctor Who":"vortex","Star Trek":"orbital"};
  list.dataset.theme=themes[$("w").value]||"generic";
 }else delete list.dataset.theme;
 if(posterObserver)list.querySelectorAll("img.poster").forEach(image=>posterObserver.unobserve(image));
 const orderedItems=$("timelineOrder").value==="release"&&tl
  ?[...filtered].sort((a,b)=>{
   const dateA=mediaCache.get(mediaKey(a))?.releaseDate||"9999-99-99";
   const dateB=mediaCache.get(mediaKey(b))?.releaseDate||"9999-99-99";
   return dateA.localeCompare(dateB);
  })
  :filtered;
 list.replaceChildren(...orderedItems.filter(i=>{
  const type=mediaCache.get(mediaKey(i))?.mediaType;
  return !f||(f==="open"?!state[pr+i.id]?.done:(type?type===(f==="Serie"?"tv":"movie"):i.y===f));
 }).slice(0,q?200:undefined).map(i=>{
  const l=document.createElement("label"),poster=document.createElement("img"),c=document.createElement("input"),s=document.createElement("span"),m=document.createElement("small");
  poster.className="poster";poster.alt="";poster.loading="lazy";poster.dataset.posterTitle=i.t;poster.dataset.posterKind=i.y===S?"tv":"movie";
  poster.addEventListener("error",()=>{poster.hidden=true},{once:true});
  c.type="checkbox";c.checked=!!state[pr+i.id]?.done;c.disabled=!ready;l.className=c.checked?"done":"";
  s.className="item-title";s.textContent=i.t;m.className="item-kind";m.textContent=i.y+(IM[i.t]?" "+IM[i.t][1]:"");c.onchange=()=>save(pr+i.id,{...state[pr+i.id],done:c.checked});l.append(c,s,m);l.style?.setProperty("--h",[...i.t].reduce((a,ch)=>(a*31+ch.charCodeAt(0))%360,7));
  l.prepend(poster);
  const genreList=document.createElement("div");genreList.className="genre-list";genreList.setAttribute("aria-label","Genres");l.append(genreList);
  const x=document.createElement("a");x.className="imdb-link";x.textContent="IMDb";x.target="_blank";x.rel="noopener";x.href=IM[i.t]?"https://www.imdb.com/search/title/?title="+encodeURIComponent(IM[i.t][0])+"&release_date="+IM[i.t][1]+"-01-01,"+IM[i.t][1]+"-12-31":"https://www.imdb.com/search/title/?title_type="+(i.y===F?"feature":"tv_series,tv_miniseries")+"&title="+encodeURIComponent(posterTitle(i));l.append(x);
  if(selectedPerson){
   const credit=matchingPersonCredit(i);
   if(credit)m.textContent=(credit.mediaType==="tv"?S:F)+(credit.year?" · "+credit.year:"")+" · "+credit.role;
  }
  if(q&&!selectedPerson){m.textContent=i.w;const b=document.createElement("button");b.type="button";b.textContent="Zeitstrahl";b.onclick=e=>{e.preventDefault();$("g").value="";$("ge").value="";$("q").value="";$("tl").checked=true;draw()};l.append(b)}
  if(tl){
   const y=document.createElement("em"),media=mediaCache.get(mediaKey(i));
   y.textContent=$("timelineOrder").value==="release"
    ?(media?.releaseDate||"Veröffentlichungsdatum wird geladen")
    :(YR[$("w").value]?.[i.t]||"Handlungsreihenfolge");
   s.append(y);l.classList.add("tl");
  }
  return l}));
 list.querySelectorAll("img.poster").forEach(image=>{
  if(posterObserver)posterObserver.observe(image);
  else queuePoster(image);
 });
}
let queue=Promise.resolve();
let ready=false;
let serverConnected=false;
let deviceId="";
let localStateKey="";
let pendingStorageKey="";
let pendingWrites=[];
function save(id,v){
 if(!ready)return;
 const old=state[id];state[id]=v;draw();
 queue=queue.then(async()=>{
  let serverSaved=false;
  let serverError=false;
  if(serverConnected){
   try{
    const response=await fetch("/api/state?device="+encodeURIComponent(deviceId),{
     method:"POST",
     headers:{"Content-Type":"application/json"},
     body:JSON.stringify({id,value:v})
    });
    if(!response.ok)throw new Error("Server returned "+response.status);
    serverSaved=true;
   }catch(e){serverConnected=false;serverError=true}
  }
  try{
   if(serverSaved){
   pendingWrites=pendingWrites.filter(entry=>entry.id!==id);
   }else{
   pendingWrites=pendingWrites.filter(entry=>entry.id!==id);
   pendingWrites.push({id,value:v});
   }
   localStorage.setItem(pendingStorageKey,JSON.stringify(pendingWrites));
   localStorage.setItem(localStateKey,JSON.stringify(state));
   $("msg").textContent=serverSaved?"Gespeichert":serverError?"Lokal gespeichert; Server-Speicherung fehlgeschlagen.":"Lokal gespeichert; Server nicht verbunden.";
  }catch(e){
   if(serverSaved){$("msg").textContent="Auf dem Server gespeichert; lokaler Cache nicht verfügbar.";return}
   if(state[id]===v){if(old)state[id]=old;else delete state[id];draw()}
   $("msg").textContent="Speichern fehlgeschlagen: lokaler Speicher ist nicht verfügbar.";
  }
 })}
$("pf").onchange=()=>{pr=$("pf").value;try{localStorage.setItem("profil",pr)}catch(e){}draw()};
$("pb").onclick=()=>{const v=$("pn").value.trim();if(!v||!ready)return;const n=[...(state.profiles?.n||["Pascal","Baby","Profil 3","Profil 4"])];n[PF.indexOf(pr)]=v;$("pn").value="";save("profiles",{n})};
$("posterRetry").onclick=()=>{
 posterUnavailable=false;mediaCache.clear();posterStatus("Poster werden erneut gesucht.");
 const images=$("list").querySelectorAll("img.poster");
 if(posterObserver)images.forEach(image=>posterObserver.observe(image));
 else images.forEach(queuePoster);
};
let peopleSearchTimer;
$("q").oninput=()=>{
 selectedPerson=null;selectedCredits=[];renderPeople([]);
 window.clearTimeout(peopleSearchTimer);
 const query=$("q").value.trim();
 peopleSearchTimer=window.setTimeout(()=>searchPeople(query),300);
 draw();
};
$("mg").onchange=()=>{
 if(!$("mg").value){genreFilterLoading=false;draw();return}
 loadGenreCatalog();
};
$("tl").onchange=()=>{
 draw();
 if($("tl").checked&&$("timelineOrder").value==="release")loadTimelineCatalog();
};
$("timelineOrder").onchange=()=>{
 draw();
 if($("tl").checked&&$("timelineOrder").value==="release")loadTimelineCatalog();
};
$("f").onchange=()=>{
 draw();
 if($("f").value==="Film"||$("f").value==="Serie")loadTimelineCatalog();
};
$("w").onchange=draw;
$("add").onsubmit=e=>{e.preventDefault();const t=$("t").value.trim();if(!t||!ready)return;save("c-"+Date.now(),{t,y:$("y").value,w:$("w").value,done:false});$("t").value=""};
draw();
(async()=>{
 try{
  deviceId=localStorage.getItem("tracker-device")||"";
  if(!/^[A-Za-z0-9_-]{16,80}$/.test(deviceId)){
   const bytes=crypto.getRandomValues(new Uint8Array(16));
   deviceId=Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
   localStorage.setItem("tracker-device",deviceId);
  }
  localStateKey="tracker-state:"+deviceId;
  pendingStorageKey="tracker-pending:"+deviceId;
 }catch(e){
  deviceId="";
  localStateKey="";
  pendingStorageKey="";
 }

 let cached={};
 if(pendingStorageKey){
  try{
   const parsed=JSON.parse(localStorage.getItem(pendingStorageKey)||"[]");
   if(Array.isArray(parsed))pendingWrites=parsed.filter(entry=>
    entry&&typeof entry.id==="string"&&entry.value&&typeof entry.value==="object"&&!Array.isArray(entry.value)
   );
  }catch(e){}
 }
 if(localStateKey){
  try{
   const parsed=JSON.parse(localStorage.getItem(localStateKey)||"{}");
   if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed))cached=parsed;
  }catch(e){}
 }
 Object.assign(state,cached);
 let status="Lokaler Modus: keine Serververbindung.";
 if(deviceId){
  try{
   const response=await fetch("/api/state?device="+encodeURIComponent(deviceId),{headers:{Accept:"application/json"}});
   if(!response.ok)throw new Error("Server returned "+response.status);
   const remote=await response.json();
   if(!remote||typeof remote!=="object"||Array.isArray(remote))throw new Error("Ungültige Serverantwort");
   Object.assign(state,remote);
   serverConnected=true;
   const recover=new Map(pendingWrites.map(entry=>[entry.id,entry.value]));
   for(const [id,value] of Object.entries(cached)){
    if(!Object.hasOwn(remote,id)&&!recover.has(id))recover.set(id,value);
   }
   for(const [id,value] of recover){
    state[id]=value;
    const result=await fetch("/api/state?device="+encodeURIComponent(deviceId),{
     method:"POST",
     headers:{"Content-Type":"application/json"},
     body:JSON.stringify({id,value})
    });
    if(!result.ok)throw new Error("Synchronisierung fehlgeschlagen");
   }
   pendingWrites=[];
   status="Mit Vercel synchronisiert.";
  }catch(e){
   serverConnected=false;
   status="Lokal gespeichert; Datenbank nicht erreichbar.";
  }
  if(serverConnected){
   try{
    localStorage.setItem(pendingStorageKey,JSON.stringify(pendingWrites));
    localStorage.setItem(localStateKey,JSON.stringify(state));
   }
   catch(e){status="Mit Vercel synchronisiert; lokaler Cache nicht verfügbar."}
  }
 }else{
  status="Lokal gespeichert; Browser-Speicher ist nicht verfügbar.";
 }
 ready=true;
 $("msg").textContent=status;
 draw();
})();
