/* Matematyczne Przygody 7.5: profile rodzinne, avatar i kopia zapasowa danych */
(function(global){
'use strict';
const AVATAR_KEY='matematyczne-przygody-avatars-v1';
const REGISTRY_KEY='matematyczne-przygody-profiles-v1';
const PREFIXES=['zegarowe-przygody-','zegar-v4-','matematyczne-przygody-'];
const AVATARS=['🦄','🐱','🐰','🦊','🐼','🦋','🐉','🦸‍♀️','👩‍🚀','🧙‍♀️','🐯','🐸'];
function normalize(name){return String(name||'Gracz').trim().slice(0,18);}
function ids(){try{return JSON.parse(localStorage.getItem(AVATAR_KEY)||'{}')||{};}catch(e){return {};}}
function avatar(name){const data=ids();return data[normalize(name).toLocaleLowerCase('pl-PL')]||'🦄';}
function setAvatar(name,value){if(!AVATARS.includes(value))return false;const data=ids();data[normalize(name).toLocaleLowerCase('pl-PL')]=value;try{localStorage.setItem(AVATAR_KEY,JSON.stringify(data));return true;}catch(e){return false;}}
function knownProfiles(){
 try{
  const a=JSON.parse(localStorage.getItem(REGISTRY_KEY)||'[]');
  return Array.isArray(a)?a.filter(x=>typeof x==='string'&&x.trim()).map(normalize):[];
 }catch(e){return [];}
}
function ensureProfile(name){
 const target=normalize(name),existing=knownProfiles();
 if(!existing.some(n=>n.toLocaleLowerCase('pl-PL')===target.toLocaleLowerCase('pl-PL')))existing.push(target);
 try{localStorage.setItem(REGISTRY_KEY,JSON.stringify(existing));return true;}catch(e){return false;}
}
function validKey(key){return typeof key==='string'&&PREFIXES.some(p=>key.startsWith(p));}
function snapshot(){
 const records={};for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(validKey(key)){const value=localStorage.getItem(key);if(value!==null)records[key]=value;}}
 return {app:'Matematyczne Przygody',schema:1,created:new Date().toISOString(),data:records};
}
function importObject(obj){
 if(!obj||obj.app!=='Matematyczne Przygody'||obj.schema!==1||!obj.data||typeof obj.data!=='object'||Array.isArray(obj.data))throw Error('To nie jest prawidłowa kopia Matematycznych Przygód.');
 const entries=Object.entries(obj.data);
 if(entries.length>1500)throw Error('Za dużo danych w pliku.');
 let total=0;
 for(const [key,value]of entries){
  if(!validKey(key)||typeof value!=='string')throw Error('Plik zawiera nieoczekiwane dane.');
  total+=key.length+value.length;if(total>4*1024*1024)throw Error('Plik jest zbyt duży.');
 }
 // Bezpieczne przywrócenie: po walidacji zapisujemy dane ze wskazanego pliku.
 // Poprzedni stan można zachować, eksportując go przed importem.
 const previous=new Map();
 for(const [key] of entries)previous.set(key,localStorage.getItem(key));
 try{for(const [key,value] of entries)localStorage.setItem(key,value);}
 catch(e){for(const [key,value] of previous){try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);}catch(_){}}throw Error('Nie udało się zapisać danych. Sprawdź dostępne miejsce w przeglądarce.');}
 return entries.length;
}
function download(){
 const data=JSON.stringify(snapshot(),null,2),blob=new Blob([data],{type:'application/json'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download='matematyczne-przygody-kopia-'+new Date().toISOString().slice(0,10)+'.json';
 document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),2000);
 return data.length;
}
function node(tag,cls,content){const item=document.createElement(tag);if(cls)item.className=cls;if(content!==undefined)item.textContent=content;return item;}
function renderPicker(root,players,current,select){
 root.replaceChildren();
 const label=node('h3','','👧 Wybierz swojego odkrywcę');root.append(label);
 const choices=node('div','math-profile-list');
 const unique=[...new Set(players.map(normalize))];
 if(!unique.some(p=>p.toLocaleLowerCase('pl-PL')===normalize(current).toLocaleLowerCase('pl-PL')))unique.unshift(normalize(current));
 for(const name of unique){
  const button=node('button','math-profile-card'+(name.toLocaleLowerCase('pl-PL')===normalize(current).toLocaleLowerCase('pl-PL')?' active':''),'');
  button.type='button';button.append(node('span','math-profile-avatar',avatar(name)),node('span','math-profile-name',name));
  button.setAttribute('aria-pressed',String(name.toLocaleLowerCase('pl-PL')===normalize(current).toLocaleLowerCase('pl-PL')));
  button.addEventListener('click',()=>select(name));choices.append(button);
 }
 root.append(choices);
}
global.MathProfiles={avatars:AVATARS,avatar,setAvatar,knownProfiles,ensureProfile,snapshot,importObject,download,renderPicker,validKey};
})(window);