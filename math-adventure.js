/* Matematyczne Przygody 7.9: kosmetyczny ekwipunek, odznaki i misja dnia. */
(function(global){
'use strict';
const math=global.MathOperations,world=global.ClockWorlds;
if(!math||!world)throw Error('Missing mathematics modules');
const KEY='matematyczne-przygody-adventure-v1:';
const clean=s=>encodeURIComponent(String(s||'Gracz').trim().toLocaleLowerCase('pl-PL'));
function read(player){try{const d=JSON.parse(localStorage.getItem(KEY+clean(player))||'{}');return d&&typeof d==='object'&&!Array.isArray(d)?d:{};}catch(e){return {};}}
function save(player,d){try{localStorage.setItem(KEY+clean(player),JSON.stringify(d));return true;}catch(e){return false;}}
function today(date=new Date()){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);}
function equipped(player){
 const data=read(player),item=data.equipped===null||data.equipped===undefined?NaN:Number(data.equipped);
 const m=math.read(player);
 return Number.isInteger(item)&&item>=0&&item<math.items.length&&m.inventory.includes(item)?item:null;
}
function equip(player,index){
 if(index!==null&&(!Number.isInteger(index)||!math.read(player).inventory.includes(index)))return false;
 const d=read(player);d.equipped=index;return save(player,d);
}
function available(player){return math.worlds.filter((_,i)=>math.unlocked(math.read(player),i)).map(w=>w.id);}
function daily(player,day=today()){
 const d=read(player);
 return d.daily&&d.daily.day===day?d.daily:{day,finished:false,correct:0};
}
function completeDaily(player,correct,day=today()){
 const d=read(player);
 if(d.daily&&d.daily.day===day&&d.daily.finished)return {first:false,correct:d.daily.correct};
 d.daily={day,finished:true,correct:Math.max(0,Math.min(5,correct)),when:Date.now()};
 d.completedDays=Number(d.completedDays||0)+1;
 save(player,d);
 math.saveSticker(player,'🌈','Misja dnia '+day);
 return {first:true,correct};
}
function taskSet(player){
 const worlds=available(player),start=worlds.length?worlds[worlds.length-1]:0;
 const source=Math.max(0,start);
 // Wszystkie zadania z osiągniętych krain; także powtórki z dawnych tematów.
 const questions=math.plan(source,0,player).slice(0,5);
 return {world:source,questions};
}
function achievements(player){
 const m=math.read(player),c=world.read(player),cs=world.stats(c),d=read(player);
 const skills=m.skillStats||{},total=(predicate)=>Object.entries(skills).filter(([k])=>predicate(k)).reduce((n,[k,v])=>n+Number(v.first||0)+Number(v.second||0),0);
 const solved=Object.values(skills).reduce((n,v)=>n+(v.first||0)+(v.second||0),0);
 const second=Object.values(skills).reduce((n,v)=>n+(v.second||0),0);
 const detective=total(k=>k==='detect-error');
 const brackets=total(k=>k==='parentheses');
 const perfect=Math.max(0,Object.values(m.best||{}).filter(n=>n===25).length);
 const data=[
  ['🐣','Pierwsze kroki',solved>=1,'Rozwiąż 1 zadanie w Krainie Działań'],
  ['🌿','Odkrywca',cs.stages+m.sessions>=10,'Zdobądź co najmniej 10 etapów i podejść'],
  ['🦉','Mistrz Nawiasów',brackets>=25,'Rozwiąż 25 zadań z nawiasami'],
  ['🐢','Żelazna Cierpliwość',second>=10,'Rozwiąż 10 zadań za drugim podejściem'],
  ['🚀','Rakieta Matematyczna',perfect>=5,'Zdobądź 5 perfekcyjnych Wielkich Testów działań'],
  ['🕵️','Superdetektyw',detective>=20,'Rozwiąż 20 zadań wykrywania błędów'],
  ['👑','Królowa Zegarów',cs.heroes===16,'Ukończ 16 krain zegara'],
  ['🏆','Mistrzyni Matematyki',cs.heroes===16&&m.heroes.length===12,'Ukończ oba działy'],
  ['🌈','Przyjaciółka Misji',Number(d.completedDays||0)>=5,'Ukończ 5 różnych misji dnia'],
  ['🎒','Kolekcjonerka',m.inventory.length>=6,'Zdobądź 6 przedmiotów ekwipunku']
 ];
 return data.map(([icon,name,unlocked,requirement])=>({icon,name,unlocked,requirement}));
}
function elem(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function button(text,cb,cls){const b=elem('button',cls||'math-secondary',text);b.type='button';b.addEventListener('click',cb);return b;}
function renderEquipment(root,player,onEquip){
 root.replaceChildren();
 const m=math.read(player),selected=equipped(player);
 root.append(elem('h3','','🦄 Wyposaż bohatera'));
 const caption=elem('p','','Wybierz magiczny przedmiot. Ekwipunek jest ozdobą: nie podpowiada i nie ułatwia zadań.');root.append(caption);
 const grid=elem('div','math-equip-grid');
 const none=button('🙌 Bez przedmiotu',()=>{equip(player,null);onEquip();},'math-equip-card'+(selected===null?' active':''));grid.append(none);
 math.items.forEach((it,i)=>{
  const unlocked=m.inventory.includes(i);
  const b=button(unlocked?it[0]+' '+it[1]:'🔒 Przedmiot z krainy '+(i+1),()=>{if(equip(player,i))onEquip();},'math-equip-card'+(selected===i?' active':''));
  b.disabled=!unlocked;grid.append(b);
 });
 root.append(grid);
}
function renderAchievements(root,player){
 root.replaceChildren();
 const ach=achievements(player);
 root.append(elem('h3','','🏅 Odznaki odkrywcy · '+ach.filter(a=>a.unlocked).length+'/'+ach.length));
 const grid=elem('div','math-achievement-grid');
 for(const a of ach){
  const card=elem('div','math-achievement'+(a.unlocked?'':' locked'));
  card.append(elem('div','math-achievement-icon',a.unlocked?a.icon:'🔒'));
  card.append(elem('strong','',a.name));
  card.append(elem('small','',a.requirement));grid.append(card);
 }
 root.append(grid);
}
global.MathAdventure={read,save,today,equipped,equip,daily,completeDaily,taskSet,achievements,renderEquipment,renderAchievements};
})(window);