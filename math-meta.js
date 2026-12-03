/* Matematyczne Przygody 7.1: wspólne trofea, ranking, powtórki i kontrola nauki. */
(function(global){
'use strict';
const world=global.ClockWorlds,clock=global.ClockCollection,math=global.MathOperations;
if(!world||!clock||!math)throw Error('Missing modules');
const DAY=86400000;
const CLOCK_GEAR=[['⏰','Złoty Budzik'],['⌚','Kompas Minut'],['❄️','Śnieżny Zegarek'],['🌿','Zielona Klepsydra'],['🔑','Klucz do Zamku'],['🌌','Gwiezdny Chronometr'],['🔥','Smoczy Stoper'],['✨','Tęczowa Tarcza'],['🍬','Słodki Minutnik'],['🐬','Oceaniczny Zegar'],['🎪','Cyrkowy Zegar'],['🦕','Dino-Klepsydra'],['🏴‍☠️','Piracki Chronometr'],['🌙','Księżycowy Stoper'],['🪄','Różdżka Pór Dnia'],['👑','Korona Czasu']];
const normalized=s=>String(s||'Gracz').trim().toLocaleLowerCase('pl-PL');
const el=(tag,cls,t)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(t!==undefined)n.textContent=t;return n;};
const btn=(text,action,cls)=>{const b=el('button',cls||'math-secondary',text);b.type='button';b.addEventListener('click',action);return b;};
const clockResults=()=>{try{const d=JSON.parse(localStorage.getItem('zegarowe-przygody-v4-results')||'[]');return Array.isArray(d)?d:[];}catch(e){return [];}};
const clockPlayer=()=>{try{return localStorage.getItem('zegarowe-przygody-v4-player')||'Gracz';}catch(e){return 'Gracz';}};
const stat=(player)=>{
 const c=world.stats(world.read(player)),m=math.stats(math.read(player)),stickers=clock.read(player),extra=math.read(player);
 return {player,heroes:c.heroes+m.heroes,stages:c.stages+m.stages,stars:c.stars,items:m.items+c.heroes,stickers:stickers.mini.length+stickers.big.length+(extra.stickers||[]).length,clock:c,math:m};
};
function playerNames(current){
 const names=new Map([[normalized(current),current]]);
 try{const saved=JSON.parse(localStorage.getItem('matematyczne-przygody-profiles-v1')||'[]');if(Array.isArray(saved))for(const name of saved)if(typeof name==='string'&&name.trim())names.set(normalized(name),name.trim());}catch(e){}
 const extra=clockResults();
 for(const r of extra)if(typeof r.player==='string'&&r.player.trim())names.set(normalized(r.player),r.player.trim());
 // Dotychczasowe imiona z danych mogą też pochodzić z dwóch nowych działów.
 const keys=[];try{for(let i=0;i<localStorage.length;i++)keys.push(localStorage.key(i));}catch(e){}
 for(const key of keys){
  if(typeof key!=='string')continue;
  for(const prefix of ['zegarowe-przygody-worlds-v1:','matematyczne-przygody-order-v1:']){
   if(!key.startsWith(prefix))continue;
   try{const name=decodeURIComponent(key.slice(prefix.length));if(name&&!names.has(normalized(name)))names.set(normalized(name),name);}catch(e){}
  }
 }
 return [...names.values()];
}
function rankings(current){
 return playerNames(current).map(stat).sort((a,b)=>b.heroes-a.heroes||b.stages-a.stages||b.stars-a.stars||b.stickers-a.stickers||a.player.localeCompare(b.player,'pl'));
}
function renderRank(root,player,back){
 root.replaceChildren();
 const h=el('div','math-header');h.append(el('h2','', '🏆 Wielki ranking matematyczny'),el('p','','Uratowani bohaterowie z obu wypraw, zaliczone etapy i gwiazdki. Każdy profil ma osobny wynik.'));h.append(btn('🏠 Centrum matematyki',back));root.append(h);
 const table=el('div','leaderboard-list');
 rankings(player).forEach((p,i)=>{
  const row=el('div','leaderboard-row'+(normalized(player)===normalized(p.player)?' myself':''));
  row.append(el('div','leaderboard-place',i===0?'🥇':i===1?'🥈':i===2?'🥉':String(i+1)+'.'));
  const name=el('div','leaderboard-player');name.append(el('strong','',p.player),el('small','',p.stages+'/112 etapów · 🕒 '+p.clock.heroes+'/16 · 🧮 '+p.math.heroes+'/12 · ⭐ '+p.stars));
  row.append(name,el('div','leaderboard-score','🦸 '+p.heroes+'/28'));table.append(row);
 });root.append(table);
 root.append(el('p','leaderboard-foot','Ranking lokalny: dane zapisane tylko w tej przeglądarce. Nie synchronizuje postępów pomiędzy urządzeniami.'));
}
function renderAlbum(root,player,back,big,mini){
 root.replaceChildren();
 const cs=clock.read(player),ms=math.read(player),cw=world.read(player);
 const h=el('div','math-header');h.append(el('h2','','📖 Wielka księga matematycznych skarbów'),el('p','','Twoja wspólna kolekcja ze wszystkich przygód. Tu znajdziesz uratowanych bohaterów, naklejki i ekwipunek.'));h.append(btn('🏠 Centrum matematyki',back));root.append(h);
 const tabs=el('div','album-tabs'),content=el('div','album-page');root.append(tabs,content);
 const groups=[
 {key:'heroes',name:'🦸 Bohaterowie',items:[...world.worlds.map((w,i)=>({emoji:w.hero.split(' ')[0],name:w.hero,found:world.passed(cw,i,3),where:'🕒 Zegar, kraina '+(i+1)})),...math.worlds.map((w,i)=>({emoji:w.hero.split(' ')[0],name:w.hero,found:ms.heroes.includes(i),where:'🧮 Działania, kraina '+(i+1)}))]},
 {key:'items',name:'🎒 Ekwipunek',items:[
    ...CLOCK_GEAR.map((it,i)=>({emoji:it[0],name:it[1],found:world.passed(cw,i,3),where:'🕒 Zegar, kraina '+(i+1)})),
    ...math.items.map((it,i)=>({emoji:it[0],name:it[1],found:ms.inventory.includes(i),where:'🧮 Działania, kraina '+(i+1)}))
   ]},
 {key:'big',name:'🌟 Wielkie naklejki',items:big.map((it,i)=>({emoji:it.emoji,name:it.name,found:cs.big.includes(i),where:'🕒 Naklejka za wynik'}))},
 {key:'mini',name:'😄 Zabawne naklejki',items:mini.map((it,i)=>({emoji:it[0],name:it[1],found:cs.mini.includes(i),where:'🕒 Za zadanie'})).concat((ms.stickers||[]).map(it=>({emoji:it.emoji,name:it.text,found:true,where:'🧮 Za zadanie'})))}
 ];
 let active=0,page=0;
 function draw(){
  tabs.replaceChildren();content.replaceChildren();
  groups.forEach((g,i)=>{const b=btn(g.name,()=>{active=i;page=0;draw();},'album-tab');b.setAttribute('aria-pressed',String(i===active));tabs.append(b);});
  const group=groups[active],pages=Math.max(1,Math.ceil(group.items.length/20));
  page=Math.max(0,Math.min(pages-1,page));
  const found=group.items.filter(it=>it.found).length;
  content.append(el('h3','',group.name+' · '+found+'/'+group.items.length+' zdobytych'));
  const grid=el('div','album-grid');
  for(const it of group.items.slice(page*20,(page+1)*20)){
   const tile=el('div','album-sticker '+(it.found?'unlocked':'locked'));
   tile.append(el('div','album-sticker-emoji',it.found?it.emoji:'❔'));
   tile.append(el('div','album-sticker-name',it.found?it.name:'Do odkrycia'));
   tile.append(el('small','',it.where));grid.append(tile);
  }
  content.append(grid);
  const pager=el('div','album-pages');const left=btn('←',()=>{page--;draw();},'album-pager-btn'),right=btn('→',()=>{page++;draw();},'album-pager-btn');
  left.disabled=page===0;right.disabled=page===pages-1;pager.append(left,el('span','', 'Strona '+(page+1)+'/'+pages),right);content.append(pager);
 }
 draw();
 root.append(el('p','album-footer','Zachowujemy istniejące postępy zegara oraz działań. Starszych naklejek, których aplikacja wcześniej nie rejestrowała indywidualnie, nie da się automatycznie rozpoznać.'));
}
function analysis(player){
 const c=world.read(player),m=math.read(player);
 const skills=[
  ...(()=>{const aggregate={};
   if(!global.ClockExtras)return [];
   for(let level=1;level<=3;level++){
    const data=global.ClockExtras.readProgress(player,level);
    for(const [key,val] of Object.entries(data)){
     const stat=aggregate[key]||(aggregate[key]={first:0,second:0,failed:0});
     for(const kind of ['first','second','failed'])stat[kind]+=Number(val[kind])||0;
    }
   }
   const labels={
    read:'Odczytywanie zegara',set:'Ustawianie wskazówek',calc:'Obliczenia czasu',words:'Określenia słowne',
    life:'Zadania tekstowe',detective:'Detektyw czasu',rescue:'Misje ratunkowe',schedule:'Plan dnia',
    duel:'Porównywanie zegarów',ontime:'Czy zdążysz?',midnight:'Przejście przez północ',
    repair:'Naprawianie zegara',mystery:'Tajemnicza godzina'
   };
   return Object.entries(aggregate).map(([key,v])=>({name:'🕒 '+(labels[key]||key),...v}));
  })(),
  ...Object.entries(m.skillStats||{}).map(([k,v])=>({name:'🧮 '+({
   'left-right':'Równe priorytety od lewej','multiplication':'Mnożenie przed dodawaniem',
   'division':'Dzielenie przed odejmowaniem','parentheses':'Nawiasy',
   'detect-error':'Wykrywanie błędów','mixed':'Działania mieszane'
  }[k]||k),first:v.first||0,second:v.second||0,failed:v.failed||0}))
 ];
 return skills.map(s=>({...s,attempts:s.first+s.second+s.failed,score:(s.failed*3+s.second)/(s.first+s.second+s.failed+4)})).sort((a,b)=>b.score-a.score);
}
function renderParent(root,player,back){
 root.replaceChildren();const h=el('div','math-header');h.append(el('h2','','📊 Centrum postępów — '+player),el('p','','Podsumowanie umiejętności pomaga zdecydować, co warto poćwiczyć. Błędy służą doborowi dodatkowych zadań, nie są karą.'));h.append(btn('🏠 Centrum matematyki',back));root.append(h);
 const summary=stat(player),metrics=el('div','math-parent-metrics','🦸 '+summary.heroes+'/28 bohaterów · 🏁 '+summary.stages+'/112 etapów · ⭐ '+summary.stars+' gwiazdek');root.append(metrics);
 const title=el('h3','','📌 Umiejętności do utrwalenia');root.append(title);
 const skills=analysis(player);if(!skills.length)root.append(el('p','','Jeszcze nie ma wyników. Ukończ kilka zadań, a tutaj pojawi się analiza.'));
 for(const s of skills.slice(0,20)){
  const row=el('div','math-skill-card');
  row.append(el('strong','',s.name));
  row.append(el('small','','✅ Za 1. próbą: '+s.first+' · 🔁 Za 2.: '+s.second+' · ❌ Niezaliczone: '+s.failed));
  const tip=s.attempts<5?'Za mało danych — potrzebujemy kilku zadań.':s.score>.55?'Warto wrócić do tej umiejętności.':s.score>.25?'Przyda się dodatkowa powtórka.':'Dobra forma — utrwalaj co jakiś czas.';
  row.append(el('p','',tip));root.append(row);
 }
 const note=el('p','math-parent-note','Przegląd dotyczy danych z tej przeglądarki. Aplikacja nie wysyła wyników do zewnętrznego serwera.');root.append(note);
}
global.MathMeta={stat,playerNames,rankings,analysis,renderRank,renderAlbum,renderParent};
})(window);