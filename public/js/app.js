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
function requestedGenreFilters(){
 const selectedGenre=$("mg").value;
 return selectedGenre?[selectedGenre]:[];
}
function fill(){const g=$("g").value,old=$("w").value;
 $("g").options[0].text="Alle Reihen ("+names.length+")";
 const l=names.filter(n=>{const k=$("ge").value;return !k||GE[k].split("|").includes(n)}).filter(n=>!g||(g==="par"?n in par:g==="myth"?n in myth||n==="Percy Jackson":g==="anime"?animeSet.includes(n):((more[n]||base).length>=10)===(g==="big")));
 $("w").replaceChildren(...l.map(n=>new Option(n)));
 $("w").value=l.includes(old)?old:l.includes("MCU")?"MCU":l[0]}
fill();
$("ge").replaceChildren(new Option("Reihen-Kategorie: Alle",""),...Object.keys(GE).map(n=>new Option(n)));
$("ge").onchange=()=>{$("g").value="";fill();draw();if(requestedGenreFilters().length)loadGenreCatalog()};
$("g").onchange=()=>{fill();draw();if(requestedGenreFilters().length)loadGenreCatalog()};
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
const PF=["p1-","p2-","p3-","p4-"],PK=["p1","p2","p3","p4"];
let profileInfo=PK.map((key,i)=>({key,name:["Pascal","Baby","Profil 3","Profil 4"][i],hasPin:false}));
let profileToken="",activeProfileKey="",signedInUser=null,selectedProfile=null,signingUp=false;
function api(path,{profileToken:tokenOverride,...options}={}){
 const headers=new Headers(options.headers||{});
 headers.set("Accept","application/json");
 if(options.body)headers.set("Content-Type","application/json");
 const token=tokenOverride??profileToken;
 if(token)headers.set("X-Profile-Token",token);
 return fetch(path,{...options,headers,credentials:"same-origin"}).then(async response=>{
  const data=await response.json().catch(()=>({}));
  if(response.status===401&&signedInUser){
   signedInUser=null;profileToken="";activeProfileKey="";ready=false;
   Object.keys(state).forEach(id=>delete state[id]);
   $("appMain").hidden=true;$("who").hidden=true;$("authPanel").hidden=false;
   $("authMessage").textContent="Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.";
  }
  if(response.status===403&&/Unlock this profile|Profil zuerst mit der PIN/.test(data.error||"")){
   profileChooser("Bitte Profil erneut entsperren.");
  }
  if(!response.ok)throw new Error(data.error||"Serverfehler ("+response.status+")");
  return data;
 });
}
function profiles(){
 $("pf").replaceChildren(...profileInfo.map((profile,i)=>new Option(profile.name,PF[i])));
 $("pf").value=pr;
 $("faces").replaceChildren(...profileInfo.map((profile,i)=>{
  const b=document.createElement("button"),c=document.createElement("b"),s=document.createElement("span");
  b.type="button";c.textContent=profile.name.slice(0,1).toUpperCase();c.style?.setProperty("--h",[200,330,30,140][i]);s.textContent=profile.name;
  b.append(c,s);b.onclick=()=>selectProfile(profile);return b
 }));
}
function showPin(profile){
 profileToken="";activeProfileKey="";pr="";ready=false;serverConnected=false;
 $("appMain").hidden=true;
 selectedProfile=profile;
 $("faces").hidden=true;
 $("pinChangeForm").hidden=true;
 $("pinForm").hidden=false;
 $("pinMessage").textContent="";
 $("profilePin").value="";
 $("profilePinConfirm").value="";
 $("profilePinConfirm").hidden=profile.hasPin;
 $("pinLabel").textContent=profile.hasPin
  ?profile.name+"-PIN eingeben."
  :profile.name+": Lege eine 4- bis 12-stellige PIN fest.";
 $("pinSubmit").textContent=profile.hasPin?"Entsperren":"PIN festlegen";
 $("profilePin").focus();
}
function profileChooser(message="Wer schaut gerade?"){
 profileToken="";activeProfileKey="";pr="";
 $("activeProfile").textContent="";
 $("pinForm").hidden=true;$("pinChangeForm").hidden=true;$("faces").hidden=false;
 $("who").querySelector("h2").textContent=message;
 $("who").hidden=false;$("appMain").hidden=true;
 profiles();
}
async function selectProfile(profile){
 if(!signedInUser)return;
 await queue;
 showPin(profile);
}
async function unlockSelectedProfile(){
 if(!selectedProfile)return;
 const pin=$("profilePin").value;
 if(!/^\d{4,12}$/.test(pin)){ $("pinMessage").textContent="Die PIN muss aus 4 bis 12 Ziffern bestehen.";return }
 try{
  let result;
  if(selectedProfile.hasPin){
   result=await api("/api/profiles",{method:"POST",body:JSON.stringify({action:"unlock",profileKey:selectedProfile.key,pin})});
  }else{
   if(pin!==$("profilePinConfirm").value){$("pinMessage").textContent="Die PIN-Eingaben stimmen nicht überein.";return}
   result=await api("/api/profiles",{method:"POST",body:JSON.stringify({action:"setPin",profileKey:selectedProfile.key,pin})});
  }
  profileToken=result.profileToken;activeProfileKey=selectedProfile.key;pr=PF[PK.indexOf(activeProfileKey)];
  profileInfo[PK.indexOf(activeProfileKey)]=result.profile;
  $("activeProfile").textContent=selectedProfile.name;
  $("who").hidden=true;$("appMain").hidden=false;
  await loadProfileState();
 }catch(error){$("pinMessage").textContent=error.message}
}
async function loadProfileState(){
 ready=false;serverConnected=false;
 Object.keys(state).forEach(id=>delete state[id]);
 draw();
 try{
  localStateKey=`tracker-state:${signedInUser.id}:${activeProfileKey}`;
  pendingStorageKey=`tracker-pending:${signedInUser.id}:${activeProfileKey}`;
  try{
   const queued=JSON.parse(localStorage.getItem(pendingStorageKey)||"[]");
   pendingWrites=Array.isArray(queued)?queued.filter(entry=>entry&&typeof entry.id==="string"&&entry.value&&typeof entry.value==="object"):[];
  }catch{pendingWrites=[]}
  const remote=await api("/api/state?profile="+encodeURIComponent(activeProfileKey));
  Object.keys(state).forEach(id=>delete state[id]);
  Object.assign(state,remote);
  pendingWrites.forEach(entry=>{state[entry.id]=entry.value});
  profileInfo=profileInfo.map((profile,i)=>({...profile,name:remote.profiles?.n?.[i]||profile.name}));
  ready=true;serverConnected=true;
  persistCache();$("msg").textContent="Mit Supabase synchronisiert.";
  draw();await flushPending();await migrateLegacyData();
 }catch(error){
  $("msg").textContent="Supabase-Synchronisierung fehlgeschlagen: "+error.message;
  draw();
 }
}
function actors(){const r={"Jackie Chan":["Jackie Chan","Jackie Chan – Nebenrollen, Cameos & Stimme"],"Bruce Lee":["Bruce Lee"],"Bud Spencer":["Bud Spencer & Terence Hill","Bud Spencer (Solo)"],"Terence Hill":["Bud Spencer & Terence Hill","Terence Hill (Solo)"]};
 return Object.fromEntries(Object.entries(r).map(([n,w])=>[n,w.flatMap(x=>items(x).map(i=>i.id))]))}
const mediaCache=new Map(),mediaRequests=new Map(),posterQueue=[];
const mediaGenres=new Map();
let posterUnavailable=false,posterRequestsActive=0;
let selectedPerson=null,selectedCredits=[],personSearchSequence=0,genreFilterLoading=false,genreLoadSequence=0;
function posterStatus(message){$("posterStatus").textContent=message}
function updateMediaGenreOptions(){
 const select=$("mg"),current=select.value;
 const options=new Map(Array.from(select.options).slice(1).map(option=>[option.value,option.textContent]));
 for(const name of mediaGenres.values())options.set(name,name);
 select.replaceChildren(new Option("Titelgenre: Alle",""),...Array.from(options,([value,label])=>new Option(label,value)).sort((a,b)=>a.text.localeCompare(b.text,"de")));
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
const mediaRetryAt=new Map();
async function findMedia(item,{retryUnmatched=false}={}){
 const initialKind=item.y===S?"tv":"movie";
 const key=mediaKey(item);
 if(mediaCache.has(key)){
  const cached=mediaCache.get(key);
  if(cached!==null||!retryUnmatched||Date.now()-(mediaRetryAt.get(key)||0)<60_000)return cached;
  mediaRetryAt.set(key,Date.now());
 }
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
 const sequence=++genreLoadSequence,work=catalog.filter(item=>!mediaCache.get(mediaKey(item))?.genreNames);
 genreFilterLoading=work.length>0;
 if(!genreFilterLoading){draw();posterStatus("Genres aktualisiert.");return}
 posterStatus("Film- und Seriengenres werden geladen …");
 draw();
 await Promise.all(Array.from({length:3},async()=>{
  while(work.length){
   const item=work.shift();
   if(item)await findMedia(item,{retryUnmatched:true});
  }
 }));
 if(sequence!==genreLoadSequence)return;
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
 const genreFilters=requestedGenreFilters();
 const filtered=a.filter(item=>{
  if(!genreFilters.length||genreFilterLoading)return true;
  const cached=mediaCache.get(mediaKey(item));
  return Boolean(cached)&&genreFilters.every(name=>cached.genreNames.includes(name));
 });
 const tl=!q&&!selectedPerson&&$("tl").checked,f=$("f").value,n=filtered.filter(i=>state[pr+i.id]?.done).length;
 $("timelineOrder").hidden=!tl;
 $("timelineNote").hidden=!tl;
 $("stat").textContent=genreFilterLoading?"Genres werden geladen …":n+" von "+filtered.length+" gesehen";$("pr").value=n;$("pr").max=filtered.length;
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
 if(genreFilters.length&&!genreFilterLoading&&!filtered.length){
  const empty=document.createElement("p");empty.className="hint";
  empty.textContent="Keine passenden Titel gefunden. Prüfe die TMDb-Genre-Daten oder wähle ein anderes Genre.";
  list.append(empty);
 }
 list.querySelectorAll("img.poster").forEach(image=>{
  if(posterObserver)posterObserver.observe(image);
  else queuePoster(image);
 });
}
let queue=Promise.resolve(),ready=false,serverConnected=false,pendingWrites=[];
let localStateKey="",pendingStorageKey="";
function persistCache(){
 try{
  localStorage.setItem(localStateKey,JSON.stringify(state));
  localStorage.setItem(pendingStorageKey,JSON.stringify(pendingWrites));
 }catch{}
}
function save(id,v){
 if(!ready||!activeProfileKey)return;
 state[id]=v;draw();
 pendingWrites=pendingWrites.filter(entry=>entry.id!==id);
 pendingWrites.push({id,value:v});
 persistCache();
 queue=queue.then(async()=>{
  try{
   await api("/api/state",{method:"POST",body:JSON.stringify({id,value:v})});
   pendingWrites=pendingWrites.filter(entry=>entry.id!==id);
   persistCache();serverConnected=true;
   $("msg").textContent="Mit Supabase gespeichert.";
  }catch(error){
   serverConnected=false;
   $("msg").textContent="Lokal vorgemerkt; Supabase-Speicherung fehlgeschlagen: "+error.message;
  }
 });
}
async function flushPending(){
 for(const entry of [...pendingWrites]){
  try{
   await api("/api/state",{method:"POST",body:JSON.stringify(entry)});
   pendingWrites=pendingWrites.filter(item=>item.id!==entry.id);
  }catch(error){
   $("msg").textContent="Lokale Änderungen noch nicht synchronisiert: "+error.message;
   persistCache();return;
  }
 }
 persistCache();
}
async function migrateLegacyData(){
 const marker="tracker-migrated:"+signedInUser.id;
 try{if(localStorage.getItem(marker))return}catch{return}
 let entries=[];
 try{
  const deviceId=localStorage.getItem("tracker-device")||"";
  if(/^[A-Za-z0-9_-]{16,80}$/.test(deviceId)){
   const cached=JSON.parse(localStorage.getItem("tracker-state:"+deviceId)||"{}");
   if(cached&&typeof cached==="object"&&!Array.isArray(cached)){
    entries=Object.entries(cached).map(([id,value])=>({id,value}));
   }
   const queued=JSON.parse(localStorage.getItem("tracker-pending:"+deviceId)||"[]");
   if(Array.isArray(queued))entries.push(...queued);
    const profileEntry=entries.find(entry=>entry?.id==="profiles"&&Array.isArray(entry.value?.n));
    if(profileEntry)await api("/api/profiles",{method:"POST",body:JSON.stringify({action:"importLegacyNames",names:profileEntry.value.n})});
  }
  if(entries.length){
   await api("/api/state",{method:"POST",body:JSON.stringify({action:"importLegacy",entries})});
   const remote=await api("/api/state?profile="+encodeURIComponent(activeProfileKey));
   Object.keys(state).forEach(id=>delete state[id]);Object.assign(state,remote);
   profileInfo=await api("/api/profiles");
   draw();
  }
  localStorage.setItem(marker,"1");
 }catch(error){$("msg").textContent="Alte lokale Daten konnten nicht vollständig importiert werden: "+error.message}
}
$("pf").onchange=()=>selectProfile(profileInfo[PF.indexOf($("pf").value)]);
$("switchProfile").onclick=async()=>{
 try{await fetch("/api/profiles",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"lock"})})}
 catch(error){$("msg").textContent="Profilwechsel konnte nicht gespeichert werden: "+error.message;return}
 profileChooser();
};
$("pb").onclick=async()=>{
 const name=$("pn").value.trim();if(!name||!ready||!activeProfileKey)return;
 try{
  const result=await api("/api/profiles",{method:"POST",body:JSON.stringify({action:"rename",profileKey:activeProfileKey,name})});
  const index=PK.indexOf(activeProfileKey);profileInfo[index]=result.profile;
  $("activeProfile").textContent=result.profile.name;$("pn").value="";profiles();draw();
 }catch(error){$("msg").textContent="Profilname konnte nicht gespeichert werden: "+error.message}
};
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
 peopleSearchTimer=window.setTimeout(()=>{
  searchPeople(query);
  if(requestedGenreFilters().length)loadGenreCatalog();
 },300);
 draw();
};
$("mg").onchange=()=>{
 if(requestedGenreFilters().length)loadGenreCatalog();
 else{genreLoadSequence++;genreFilterLoading=false;draw()}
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
$("w").onchange=()=>{draw();if(requestedGenreFilters().length)loadGenreCatalog()};
$("add").onsubmit=e=>{e.preventDefault();const t=$("t").value.trim();if(!t||!ready)return;save("c-"+Date.now(),{t,y:$("y").value,w:$("w").value,done:false});$("t").value=""};
$("pinForm").onsubmit=async e=>{e.preventDefault();await unlockSelectedProfile()};
$("pinCancel").onclick=()=>{$("pinForm").hidden=true;$("faces").hidden=false;$("pinMessage").textContent=""};
$("pinChange").onclick=()=>{
 if(!activeProfileKey)return;
 $("who").hidden=false;$("faces").hidden=true;$("pinForm").hidden=true;
 $("pinChangeMessage").textContent="";$("pinChangeForm").hidden=false;$("oldProfilePin").focus();
};
$("pinChangeCancel").onclick=()=>{$("pinChangeForm").hidden=true;$("faces").hidden=false};
$("pinChangeForm").onsubmit=async e=>{
 e.preventDefault();
 const oldPin=$("oldProfilePin").value,pin=$("newProfilePin").value;
 if(pin!==$("newProfilePinConfirm").value){$("pinChangeMessage").textContent="Die neuen PIN-Eingaben stimmen nicht überein.";return}
 try{
  const result=await api("/api/profiles",{method:"POST",body:JSON.stringify({action:"setPin",profileKey:activeProfileKey,oldPin,pin})});
  profileToken=result.profileToken;$("pinChangeForm").hidden=true;$("who").hidden=true;
  $("oldProfilePin").value="";$("newProfilePin").value="";$("newProfilePinConfirm").value="";
  $("msg").textContent="Profil-PIN geändert.";
 }catch(error){$("pinChangeMessage").textContent=error.message}
};
$("authMode").onclick=()=>{
 signingUp=!signingUp;
 $("authTitle").textContent=signingUp?"Konto erstellen":"Anmelden";
 $("authSubmit").textContent=signingUp?"Registrieren":"Anmelden";
 $("authMode").textContent=signingUp?"Zur Anmeldung":"Neues Konto erstellen";
 $("authPassword").autocomplete=signingUp?"new-password":"current-password";
};
$("authForm").onsubmit=async e=>{
 e.preventDefault();
 const action=signingUp?"signUp":"signIn";
 $("authMessage").textContent="Anfrage wird verarbeitet …";
 try{
  const result=await fetch("/api/auth",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action,email:$("authEmail").value,password:$("authPassword").value})});
  const data=await result.json().catch(()=>({}));
  if(!result.ok)throw new Error(data.error||"Anmeldung fehlgeschlagen");
  if(data.confirmationRequired){$("authMessage").textContent="Bitte bestätige zuerst deine E-Mail-Adresse und melde dich danach an.";return}
  const session=await fetch("/api/auth",{credentials:"same-origin",headers:{Accept:"application/json"}});
  const sessionData=await session.json().catch(()=>({}));
  if(!session.ok)throw new Error(sessionData.error||"Angemeldet, Sitzung konnte aber nicht geladen werden.");
  signedInUser=sessionData.user;
  profileInfo=await api("/api/profiles");
  $("authPanel").hidden=true;
  if(sessionData.activeProfile&&profileInfo.some(profile=>profile.key===sessionData.activeProfile&&profile.hasPin)){
   activeProfileKey=sessionData.activeProfile;pr=PF[PK.indexOf(activeProfileKey)];
   profileInfo.forEach(profile=>{if(profile.key===activeProfileKey)$("activeProfile").textContent=profile.name});
   $("appMain").hidden=false;$("who").hidden=true;
   await loadProfileState();
  }else profileChooser();
 }catch(error){$("authMessage").textContent=error.message}
};
$("signOut").onclick=async()=>{
 try{await fetch("/api/auth",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"logout"})})}catch{}
 signedInUser=null;profileToken="";activeProfileKey="";ready=false;serverConnected=false;
 Object.keys(state).forEach(id=>delete state[id]);
 $("appMain").hidden=true;$("who").hidden=true;$("authPanel").hidden=false;
 $("authMessage").textContent="Du wurdest abgemeldet.";
};
draw();
(async()=>{
 try{
  const result=await fetch("/api/auth",{credentials:"same-origin",headers:{Accept:"application/json"}});
  const data=await result.json().catch(()=>({}));
  if(!result.ok)throw new Error(data.error||"Bitte melde dich an.");
  signedInUser=data.user;
  profileInfo=await api("/api/profiles");
  $("authPanel").hidden=true;
  if(data.activeProfile&&profileInfo.some(profile=>profile.key===data.activeProfile&&profile.hasPin)){
   activeProfileKey=data.activeProfile;pr=PF[PK.indexOf(activeProfileKey)];
   profileInfo.forEach(profile=>{if(profile.key===activeProfileKey)$("activeProfile").textContent=profile.name});
   $("appMain").hidden=false;$("who").hidden=true;
   await loadProfileState();
  }else profileChooser();
 }catch(error){
  $("authPanel").hidden=false;
  $("authMessage").textContent=error.message==="Sign in required"?"Bitte melde dich an.":error.message;
 }
 draw();
})();
