/* Matematyczne Przygody 7.0 — kolejność wykonywania działań, 12 krain i plecak */
(function(global){
'use strict';
const ROOT='matematyczne-przygody-order-v1:';
const WORLDS=[
['🌼','Polana Liczb','🐝 Pszczółka Bzykuś','dodawanie i odejmowanie'],
['🐸','Żabia Przeprawa','🐸 Żabka Kleks','mnożenie przed dodawaniem'],
['🌊','Zatoka Dzielenia','🐬 Delfinek Plusk','dzielenie przed odejmowaniem'],
['🏰','Zamek Nawiasów','🦄 Jednorożec Pusia','nawiasy'],
['🌴','Dżungla Rachunków','🐒 Małpka Fikuś','dodawanie i mnożenie'],
['🚀','Kosmiczne Działania','🤖 Robocik Cyferek','mieszane działania'],
['🦉','Wieża Od Lewej','🦉 Sowa Profesor','działania równorzędne'],
['🌋','Wulkan Pomyłek','🐉 Smok Iskierka','odnajdywanie błędów'],
['🧩','Labirynt Liczb','🦊 Lisek Spryciarz','wstawianie nawiasów'],
['❄️','Śnieżny Zamek','🐧 Pingwin Fikołek','rozbudowane nawiasy'],
['🎪','Cyrk Rachunków','🦁 Lew Leon','trudne mieszane działania'],
['👑','Pałac Mistrzyni Działań','🧚 Wróżka Matematyka','finał wszystkich zasad']
].map(([icon,name,hero,skill],id)=>({id,icon,name,hero,skill}));
const STAGES=['Rozgrzewka','Przygoda','Wyzwanie','Wielki Test'];
const JOKES=[
'🐢 Żółw policzył szybciej niż rakieta. Rakieta domaga się rewanżu!',
'🦄 Jednorożec zgubił kalkulator, ale znalazł brokat.',
'🐧 Pingwin tańczy zwycięskie tango na lodzie!',
'🐒 Małpka krzyczy: „BANANowo doskonale!”',
'🦊 Lisek próbuje policzyć własne ogony. Ma tylko jeden!',
'🦖 Dinozaur twierdzi, że matematyka jest starsza od niego.',
'🐙 Ośmiornica podnosi osiem łapek na znak zwycięstwa!',
'🐸 Żaba zrobiła tak wielki skok, że przeskoczyła przecinek!',
'🍕 Pizza właśnie zamówiła... jeszcze jedną pizzę!',
'🧀 Ser został królem liczb, ale zjadły go myszy.',
'🚀 Rakieta startuje na planetę poprawnych wyników!',
'🦦 Wydra przybija piątkę, używając ogona!',
'🐱 Kot ogłosił przerwę na mruczenie. Przerwa trwa 0 sekund!',
'🦉 Sowa wykrzyczała „HUUUURRA!” przez 3 minuty!',
'🦩 Flaming stoi na jednej nodze i mnoży przez dwa.',
'🐲 Smok wypuścił bańkę zamiast ognia. Zaliczone!',
'🍩 Pączek twierdzi, że jego dziurka to zero.',
'🦋 Motylek robi salto i liczy do tysiąca!',
'🐼 Panda dostała medal z bambusa.',
'🧙 Czarodziej zamienił 7 w naleśnik, ale wynik dalej się zgadza!',
'🐿️ Wiewiórka schowała wynik do dziupli.',
'🦀 Krab liczył bokiem. Wynik wyszedł prosto!',
'🦓 Zebra doliczyła się miliona pasków. Chyba przesadza!',
'🤖 Robot włączył tryb: SUPERDUMNY!',
'🪿 Gęś krzyczy „GĘĘĘĘŚ-NA-5!”',
'🥔 Ziemniak prosi o dyplom z matematyki!',
'🐝 Pszczoła ogłasza: „To było miodzio!”',
'🦖 T-rex ma krótkie łapki, ale wielkie osiągnięcia!',
'🍉 Arbuz próbował policzyć pestki. Zasnął.',
'🐈 Kot stanął na klawiaturze i napisał: MIAU!',
'🐊 Krokodyl chciał zjeść przecinek, ale był za ostry!',
'🦕 Dino Dyzio zgubił linijkę. Była większa od niego!',
'🐘 Słoń liczy na trąbie. To jego ulubiony kalkulator!',
'🐰 Królik Kiki ogłasza: marchewkowa matematyka rządzi!',
'🦀 Krab zaczął liczyć od prawej. Zaskoczył wszystkich!',
'🐼 Panda wyłączyła budzik. Matematyka i tak ją znalazła!',
'🍌 Banan wygrał konkurs na najkrzywszą linijkę!',
'🐢 Żółw ma turbo plecak. Nadal nie chce się spieszyć!',
'🦄 Jednorożec sprawdził wynik magicznym kopytkiem!',
'🐈 Kot policzył dziewięć żyć i zażądał dziesiątego!',
'🐧 Pingwin założył okulary, żeby lepiej widzieć nawiasy!',
'🦉 Sowa otrzymała doktorat z mądrego kiwania głową!',
'🐒 Małpka znalazła znak mnożenia pod bananem!',
'🦩 Flaming tańczy walca z wielkim nawiasem!',
'🪼 Meduza doliczyła się stu macek. Nikt jej nie wierzy!',
'🥨 Precel jest podejrzanie podobny do znaku nieskończoności!',
'🐸 Żaba ogłosiła skok o trzy nawiasy w przyszłość!',
'🐲 Smoczek kichnął brokatem prosto w tabliczkę mnożenia!',
'🐿️ Wiewiórka schowała plusy na zimę!',
'🦎 Jaszczurka położyła ogon na znaku równości!',
'🥞 Naleśnik zawinął się w nawias i tak już został!',
'🐙 Ośmiornica ma cztery pary skarpet i ani jednej butów!',
'🦦 Wydra wyliczyła, ile razy można zrobić plusk!',
'🦅 Orzeł z góry widzi wszystkie błędne minusy!',
'🍦 Lód stopił się z emocji przy dobrym wyniku!',
'🐝 Pszczółka przekonuje, że dwa razy dwa to miodzio!',
'🎈 Balon urósł o pięć centymetrów z dumy!',
'🐊 Krokodyl po raz pierwszy sam uporządkował działania!',
'🦖 T-rex nauczył się liczyć na palcach. Ma ich niewiele!',
'🧙 Magik schował błędny wynik do kapelusza!',
'🚂 Pociąg zabrał nawiasy na wycieczkę!',
'🐳 Wieloryb zaklaskał płetwami aż zadudniło morze!',
'🥝 Kiwi policzyło pestki i ogłosiło remanent!',
'🪁 Latawiec wzniósł wynik wysoko pod chmury!',
'🐻 Niedźwiedź obudził się z zimowego snu dla tej odpowiedzi!',
'🍍 Ananas w koronie został królem dzielenia!',
'🐹 Chomik zakręcił kołowrotkiem matematyki!',
'🧤 Rękawiczka zgubiła parę i teraz szuka drugiej!',
'🐞 Biedronka prosi o dodatkową kropkę do kolekcji!',
'🧁 Babeczka świętuje: zero pomyłek i sto posypek!'
];
const ITEMS=[
['🧭','Kompas Odkrywcy'],['🎒','Plecak Nieustraszonych'],['🪄','Różdżka Liczb'],['🛡️','Tarcza Nawiasów'],
['🔍','Lupa Detektywa'],['🚀','Silnik Rakiety'],['⌛','Złoty Piasek Czasu'],['💎','Kryształ Sprytu'],
['🗺️','Mapa Skarbów'],['❄️','Lodowe Berło'],['🎩','Kapelusz Czarodzieja'],['👑','Korona Mistrzyni']
];
const normalize=n=>encodeURIComponent(String(n||'Gracz').trim().toLocaleLowerCase('pl-PL'));
function empty(){return {cleared:{},best:{},skillStats:{},lastSeen:{},sessions:0,jokes:[],inventory:[],heroes:[],stickers:[]};}
function read(player){try{const obj=JSON.parse(localStorage.getItem(ROOT+normalize(player))||'{}');return obj&&typeof obj==='object'&&!Array.isArray(obj)?Object.assign(empty(),obj):empty();}catch(e){return empty();}}
function save(player,d){try{localStorage.setItem(ROOT+normalize(player),JSON.stringify(d));return true;}catch(e){return false;}}
function passed(d,w,s){return !!(d.cleared[w]||[])[s];}
function unlocked(d,w){return w===0||passed(d,w-1,3);}
function next(d){for(let w=0;w<WORLDS.length;w++)if(unlocked(d,w)&&!passed(d,w,3)){for(let s=0;s<4;s++)if(!passed(d,w,s))return {world:w,stage:s,all:false};}return {world:11,stage:3,all:true};}
const rnd=n=>Math.floor(Math.random()*n),choice=a=>a[rnd(a.length)];
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=rnd(i+1);[b[i],b[j]]=[b[j],b[i]];}return b;}
function calc(a,op,b){return op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:a/b;}
function binary(a,op,b){return String(a)+' '+op+' '+String(b);}
function sample(world){
 const w=Math.min(world,11),variant=rnd(5),one=1+rnd(9),two=1+rnd(9),three=1+rnd(7),four=1+rnd(6);
 let expr,result,first,category;
 if(w===0){
   const a=10+rnd(20),b=1+rnd(9),c=1+rnd(7);
   expr=a+' + '+b+' − '+c;result=a+b-c;first=a+' + '+b;category='left-right';
 }else if(w===1){
   const a=2+rnd(13),b=2+rnd(6),c=2+rnd(5);
   expr=a+' + '+b+' × '+c;result=a+b*c;first=b+' × '+c;category='multiplication';
 }else if(w===2){
   const divisor=2+rnd(6),quotient=2+rnd(7),a=15+rnd(30);
   expr=a+' − '+(divisor*quotient)+' : '+divisor;result=a-quotient;first=(divisor*quotient)+' : '+divisor;category='division';
 }else if(w===3){
   const a=2+rnd(9),b=2+rnd(6),c=2+rnd(5);
   expr='('+a+' + '+b+') × '+c;result=(a+b)*c;first=a+' + '+b;category='parentheses';
 }else if(w===4){
   const a=10+rnd(15),b=2+rnd(7),c=2+rnd(5),d=2+rnd(8);
   expr=a+' − '+b+' × '+c+' + '+d;result=a-b*c+d;first=b+' × '+c;category='multiplication';
 }else if(w===5){
   const d=2+rnd(6),q=2+rnd(7),a=2+rnd(10),b=2+rnd(8);
   expr=a+' + '+(d*q)+' : '+d+' × '+b;result=a+q*b;first=(d*q)+' : '+d;category='division';
 }else if(w===6){
   const a=2+rnd(7),b=2+rnd(7),c=2+rnd(5);
   expr=(a*b)+' : '+a+' × '+c;result=b*c;first=(a*b)+' : '+a;category='left-right';
 }else if(w===7){
   const a=3+rnd(12),b=2+rnd(8),c=2+rnd(7);
   expr=a+' + '+b+' × '+c;result=a+b*c;first=b+' × '+c;category='detect-error';
 }else if(w===8){
   const a=2+rnd(6),b=2+rnd(7),c=2+rnd(6);
   expr='('+a+' + '+b+') × '+c;result=(a+b)*c;first=a+' + '+b;category='parentheses';
 }else if(w===9){
   const a=2+rnd(7),b=3+rnd(6),c=2+rnd(5);
   expr='('+a+' + '+b+') × '+c+' − '+a;result=(a+b)*c-a;first=a+' + '+b;category='parentheses';
 }else if(w===10){
   const a=2+rnd(7),b=2+rnd(7),c=2+rnd(5),d=2+rnd(6);
   expr=(a*b)+' : '+a+' × '+c+' + '+d;result=b*c+d;first=(a*b)+' : '+a;category='left-right';
 }else{
   const a=3+rnd(9),b=2+rnd(7),c=2+rnd(6),d=2+rnd(6);
   expr='('+a+' + '+b+') × '+c+' − '+d;result=(a+b)*c-d;first=a+' + '+b;category='mixed';
 }
 return {expr,result,first,category};
}
// Pytania celowo mieszają wyniki, pierwszy ruch, poprawianie błędu i nawiasy.
// Rzeczywisty pierwszy krok: najpierw nawiasy, potem mnożenie/dzielenie, potem +/−.
function firstReduction(expr){
 const bracket=expr.match(/\((\d+)\s*([+−×:])\s*(\d+)\)/);
 if(bracket){
  const n=calc(+bracket[1],bracket[2],+bracket[3]);
  return {next:expr.replace(bracket[0],String(n)),first:bracket[1]+' '+bracket[2]+' '+bracket[3],value:n};
 }
 const token=/(?=(\d+)\s*([+−×:])\s*(\d+))/g;
 const matches=[...expr.matchAll(token)];
 const mul=matches.find(m=>m[2]==='×'||m[2]===':');
 const target=mul||matches[0];
 if(!target)return null;
 const n=calc(+target[1],target[2],+target[3]);
 const actual=target[1]+' '+target[2]+' '+target[3];
 const at=expr.indexOf(actual,target.index);
 return {next:expr.slice(0,at)+String(n)+expr.slice(at+actual.length),first:actual,value:n};
}
function workStep(expr){
 const step=firstReduction(expr);if(!step)return null;
 const correct=step.next,distractors=new Set();
 const value=step.value;
 for(const delta of [-5,-3,-2,2,3,5,7]){
  let altered=expr.includes('('+step.first+')')
   ?expr.replace('('+step.first+')',String(value+delta))
   :expr.replace(step.first,String(value+delta));
  if(altered===expr&&correct.includes(String(value)))altered=correct.replace(String(value),String(value+delta));
  if(altered!==expr&&altered!==correct)distractors.add(altered);
 }
 if(distractors.size<3)for(const d of [2,3,5,7])distractors.add(correct.replace(String(value),String(value+d)));
 return {answer:correct,options:shuffle([correct,...[...distractors].filter(x=>x!==correct).slice(0,3)])};
}
function question(world,stage,d,forceType){
 const s=sample(world),types=['result','first','detect','step','brackets'];
 const stats=d.skillStats[s.category]||{first:0,second:0,failed:0};
 const errorRate=(stats.failed*3+stats.second)/(4+stats.first+stats.second+stats.failed);
 const type=forceType||((rnd(10)<Math.min(7,Math.round(errorRate*12)))?'first':types[rnd(world>=8?5:world>=3?4:2)]);
 let prompt,answer,options,kind=type;
 if(type==='first'){
   prompt='🧩 Które działanie należy wykonać jako PIERWSZE?\n'+s.expr;
   answer=s.first;
   const tokens=s.expr.match(/\d+\s*[+−×:]\s*\d+/g)||[];
   const choices=[s.first,...tokens,'1 + 1','2 × 3','4 : 2','9 − 3'];
   options=shuffle([...new Set(choices)].slice(0,4));
 }else if(type==='detect'){
   const wrong=s.result+(rnd(2)?1:-1)*choice([2,3,5,7]);
   const claim=rnd(2)?s.result:wrong;
   prompt='🕵️ Małpka obliczyła:\n'+s.expr+' = '+claim+'\nJaki jest PRAWIDŁOWY wynik?';
   answer=String(s.result);
   options=shuffle([...new Set([String(s.result),String(claim),String(s.result+3),String(s.result-3),String(s.result+5)])].slice(0,4));
 }else if(type==='brackets'&&world>=8){
   // Różne położenia nawiasów muszą dawać różne wyniki.
   const x=2+rnd(7),y=2+rnd(7),z=2+rnd(6),exprs=[
     '('+x+' + '+y+') × '+z,
     x+' + '+y+' × '+z,
     x+' × ('+y+' + '+z+')',
     '('+x+' × '+y+') + '+z
   ];
   const values=[(x+y)*z,x+y*z,x*(y+z),x*y+z];
   const distinct=values.map((v,i)=>i).filter(i=>values.indexOf(values[i])===i);
   if(distinct.length>=3&&values.indexOf(values[0])===values.lastIndexOf(values[0])){
     const target=values[0];
     prompt='🧙 Które nawiasy dadzą wynik '+target+'?\nZwróć uwagę na kolejność działań.';
     answer=exprs[0];options=shuffle(exprs);kind='brackets';
   }else return question(world,stage,d,'step');
 }else if(type==='step'){
   const step=workStep(s.expr);
   if(!step)return question(world,stage,d,'result');
   prompt='🛠️ Oblicz tylko PIERWSZY krok:\n'+s.expr+'\nJak będzie wyglądało całe działanie po tym kroku?';
   answer=step.answer;options=step.options;
 }else{
   prompt='🧮 Oblicz zgodnie z kolejnością wykonywania działań:\n'+s.expr;
   answer=String(s.result);options=null;kind='result';
 }
 if(options){
   options=[...new Set(options)];
   // Odpowiedź jest zawsze jedną z możliwości; nie ma błędnych duplikatów.
   if(!options.includes(String(answer)))options=[String(answer),...options.slice(0,3)];
   options=shuffle(options);
 }
 return {prompt,answer:String(answer),options,category:s.category,kind,formula:s.expr};
}
function practiceWeight(category,data,now){
 const v=data.skillStats[category]||{},first=Number(v.first)||0,second=Number(v.second)||0,failed=Number(v.failed)||0;
 const total=first+second+failed;
 const weakness=(failed*3+second)/(total+5);
 const last=data.lastSeen&&Number(data.lastSeen[category]);
 const days=last?Math.max(0,(now-last)/86400000):0;
 return Math.min(9,1+Math.round(weakness*9)+((total>0&&days>=3)?2:0));
}
function plan(w,s,player,now=Date.now()){
 const d=read(player),count=s===3?25:15,questions=[],seen=new Set();
 const types=s===0?['result','first']:s===1?['first','result','step']:['result','first','step','detect',...(w>=8?['brackets']:[])];
 // Każda seria ma obowiązkowe rodzaje pytań; pozostałe ćwiczą trudniejsze umiejętności.
 const mandatory=types.map((type)=>question(w,s,d,type));
 // Co czwarta kraina: wielki boss sprawdza poprzednie umiejętności.
 if(s===3&&w%4===3){
   for(let j=Math.max(0,w-3);j<w;j++)mandatory.push(question(j,s,d,'result'));
   mandatory.push(question(w,s,d,'first'));
 }
 for(const q of mandatory){questions.push(q);seen.add(q.prompt);}
 let attempts=0;
 while(questions.length<count&&attempts++<2000){
   // Część pytań wraca do dawnych krain, zwłaszcza gdy utrwalenie jest potrzebne.
   let sourceWorld=w;
   if(w>0&&questions.length%5===0){
     const possibilities=Array.from({length:w},(_,j)=>j),weighted=[];
     const skills=['left-right','multiplication','division','parentheses','multiplication','division','left-right','detect-error','parentheses','parentheses','left-right','mixed'];
     for(const i of possibilities)for(let k=0;k<practiceWeight(skills[i],d,now);k++)weighted.push(i);
     sourceWorld=weighted[rnd(weighted.length)];
   }
   const q=question(sourceWorld,s,d,types[rnd(types.length)]);
   if(seen.has(q.prompt))continue;
   seen.add(q.prompt);questions.push(q);
 }
 // Próbki trudniejszych kategorii są dobierane częściej, a stare wracają po trzech dniach.
 if(w>=3){
  for(let i=mandatory.length;i<questions.length;i++){
    const current=questions[i],candidate=question(w,s,d,types[rnd(types.length)]);
    const oldWeight=practiceWeight(current.category,d,now),newWeight=practiceWeight(candidate.category,d,now);
    if(newWeight>oldWeight&&!seen.has(candidate.prompt)){
      seen.delete(current.prompt);seen.add(candidate.prompt);questions[i]=candidate;
    }
  }
 }
 return shuffle(questions);
}
function note(player,category,outcome){
 if(!['first','second','failed'].includes(outcome))return;
 const d=read(player),v=d.skillStats[category]||{first:0,second:0,failed:0};
 v[outcome]=(v[outcome]||0)+1;d.skillStats[category]=v;
 if(!d.lastSeen)d.lastSeen={};d.lastSeen[category]=Date.now();
 save(player,d);
}
function complete(player,w,s,solved,points){
 const d=read(player),threshold=s===3?23:12,good=solved>=threshold,was=passed(d,w,s);
 const key=w+':'+s;d.best[key]=Math.max(d.best[key]||0,solved);d.sessions++;
 let newHero=false,newItem=false;
 if(good&&!was){
  if(!d.cleared[w])d.cleared[w]=[false,false,false,false];
  d.cleared[w][s]=true;
  if(s===3){d.heroes.push(w);d.inventory.push(w);newHero=true;newItem=true;}
 }
 save(player,d);
 return {good,firstTime:good&&!was,newHero,newItem,threshold,reward:newHero?(w===11?60:10):s===3?(solved===25?5:solved>=23?2:0):0,final:newHero&&w===11};
}
function saveSticker(player,emoji,text){
 const d=read(player),signature=emoji+'|'+text;
 if(!d.stickers.some(s=>s.id===signature)){d.stickers.push({id:signature,emoji,text});save(player,d);}
}
function stats(d){return {heroes:d.heroes.length,items:d.inventory.length,stages:WORLDS.reduce((n,w)=>n+STAGES.filter((_,s)=>passed(d,w.id,s)).length,0)};}
function elem(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;}
function btn(text,fn,cls){const b=elem('button',cls||'',text);b.type='button';b.addEventListener('click',fn);return b;}
function renderMap(container,player,start,showHub){
 const d=read(player),t=next(d),total=stats(d);container.replaceChildren();
 const header=elem('div','math-header');header.append(elem('h2','', '🧮 Kraina Działań — 12 krain'));
 header.append(elem('p','', 'Trzy wyzwania i Wielki Test w każdej krainie. Ratuj bohaterów, zbieraj przedmioty i ćwicz działania w odpowiedniej kolejności.'));
 header.append(elem('strong','', '🏆 '+total.heroes+'/12 bohaterów · 🎒 '+total.items+'/12 przedmiotów · 🌟 '+total.stages+'/48 etapów'));
 header.append(btn('🏠 Centrum matematyki',showHub,'math-secondary'));
 container.append(header);
 const road=elem('div','math-road math-board');
 // Wężowa trasa planszy: 2 pola w rzędzie, na zmianę w prawo i w lewo.
 const positions=WORLDS.map((_,i)=>{
   const row=Math.floor(i/2),column=i%2,visual=row%2?1-column:column;
   return {x:visual?75:25,y:(row+.5)/6*100};
 });
 function svg(tag,attrs){
   const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
   for(const [key,value]of Object.entries(attrs))el.setAttribute(key,String(value));
   return el;
 }
 const route=svg('svg',{viewBox:'0 0 1000 1850',preserveAspectRatio:'none','aria-hidden':'true',class:'math-board-path'});
 const points=positions.map((p,i)=>(i?'L':'M')+(p.x*10)+' '+(p.y*18.5).toFixed(0)).join(' ');
 route.append(svg('path',{d:points,class:'math-board-route'}));
 const clearedCount=WORLDS.filter((_,i)=>passed(d,i,3)).length;
 const known=positions.slice(0,Math.min(WORLDS.length,clearedCount+1));
 if(known.length>1)route.append(svg('path',{d:known.map((p,i)=>(i?'L':'M')+(p.x*10)+' '+(p.y*18.5).toFixed(0)).join(' '),class:'math-board-progress'}));
 road.append(route);
 const routeMobile=svg('svg',{viewBox:'0 0 100 1200',preserveAspectRatio:'none','aria-hidden':'true',class:'math-board-mobile-path'});
 routeMobile.append(svg('path',{d:'M50 50 L50 1150',class:'math-board-route'}));
 if(clearedCount>0)routeMobile.append(svg('path',{d:'M50 50 L50 '+(50+1100*Math.min(11,clearedCount)/11),class:'math-board-progress'}));
 road.append(routeMobile);
 WORLDS.forEach((world,i)=>{
  const available=unlocked(d,i),done=passed(d,i,3);
  const card=elem('div','math-land'+(!available?' locked':'')+(done?' completed':''));
  card.style.setProperty('--board-x',positions[i].x+'%');card.style.setProperty('--board-y',positions[i].y+'%');
  card.style.setProperty('--board-mobile-y',((i+.5)/WORLDS.length*100)+'%');
  card.append(elem('span','math-land-number','KRAINA '+(i+1)+'/12'+(i%4===3?' · 👑 BOSS':'')));
  card.append(elem('div','math-land-icon',available?world.icon:'🔒'));
  card.append(elem('h3','',world.name));
  card.append(elem('p','',done?'🏆 Uratowano '+world.hero:available?'🆘 Uratuj '+world.hero:'🔒 Najpierw ukończ poprzednią krainę'));
  card.append(elem('small','',world.skill));
  const buttons=elem('div','math-stages');
  STAGES.forEach((stage,s)=>{
   const open=available&&(s===0||passed(d,i,s-1)),cleared=passed(d,i,s);
   const b=btn((cleared?'✅ ':open?'▶️ ':'🔒 ')+(s===3&&i%4===3?'👑 Wielki Boss':s===3?'Wielki Test':'Etap '+(s+1)),()=>start(i,s),'math-stage');
   b.disabled=!open;buttons.append(b);
  });
  card.append(buttons);
  road.append(card);
 });
 container.append(road);
}
function renderBag(container,player,back){
 const d=read(player);container.replaceChildren();
 const top=elem('div','math-header');top.append(elem('h2','','🎒 Plecak odkrywcy'));top.append(elem('p','','Wszystkie przedmioty i postacie zdobyte podczas matematycznych wypraw. Nie ma losowych zakupów ani mikrotransakcji.'));top.append(btn('← Powrót',back,'math-secondary'));container.append(top);
 const grid=elem('div','math-inventory');
 ITEMS.forEach(([icon,name],i)=>{
  const open=d.inventory.includes(i),card=elem('div','math-inventory-item'+(open?'':' locked'));
  card.append(elem('div','math-land-icon',open?icon:'❔'));
  card.append(elem('strong','',open?name:'Tajemniczy przedmiot'));
  card.append(elem('span','',open?'⭐ Zdobyto':'🔒 Kraina '+(i+1)));
  grid.append(card);
 });container.append(grid);
 const heroes=elem('h3','', '🦸 Uratowani bohaterowie: '+d.heroes.length+'/12');container.append(heroes);
 const heroGrid=elem('div','math-inventory');WORLDS.forEach((w,i)=>{
  const open=d.heroes.includes(i),c=elem('div','math-inventory-item'+(open?'':' locked'));c.append(elem('div','math-land-icon',open?w.hero.split(' ')[0]:'❔'));c.append(elem('strong','',open?w.hero:'Nieodkryty bohater'));heroGrid.append(c);
 });container.append(heroGrid);
 const stickers=elem('h3','', '😄 Naklejki za zadania: '+d.stickers.length);container.append(stickers);
 const stickerGrid=elem('div','math-inventory');d.stickers.forEach(st=>{
  const c=elem('div','math-inventory-item');c.append(elem('div','math-land-icon',st.emoji),elem('span','',st.text));stickerGrid.append(c);
 });container.append(stickerGrid);
}
global.MathOperations={worlds:WORLDS,stages:STAGES,jokes:JOKES,items:ITEMS,read,save,passed,unlocked,next,plan,question,note,complete,saveSticker,stats,renderMap,renderBag};
})(window);