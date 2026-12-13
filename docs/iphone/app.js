'use strict';
(() => {
const $=id=>document.getElementById(id);
if (self!==top || !isSecureContext || !crypto.subtle) {
 document.querySelectorAll('form button').forEach(e=>e.disabled=true);
 $('message').textContent='Apri direttamente questa pagina in Safari su HTTPS.';
 return;
}
const slot='apptecnico-iphone-vault-v1', fmt='apptecnico-iphone-v1', tag=new TextEncoder().encode(fmt);
const iter=600000, max=2000000;
let key=null, vault=null, salt=null, cid=null, vid=null, busy=false, idle, expected=null;
const msg=s=>$('message').textContent=s;
const own=o=>o && typeof o==='object' && !Array.isArray(o);
const b64=b=>{let s=''; for(let i=0;i<b.length;i+=16000) s+=String.fromCharCode(...b.subarray(i,i+16000));return btoa(s);};
const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
const safeGet=()=>{try{return localStorage.getItem(slot);}catch{throw Error('Spazio di Safari non disponibile.');}};
const saved=()=>{try{return safeGet()!==null;}catch(e){msg(e.message);return true;}};
async function derive(phrase,s){
 if(typeof phrase!=='string'||phrase.length<12||phrase.length>160)throw Error('Usa almeno 12 caratteri.');
 const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(phrase),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt:s,iterations:iter,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
function envelope(s){
 if(typeof s!=='string'||s.length>max)throw Error('Backup troppo grande o non valido.');
 let e;try{e=JSON.parse(s);}catch{throw Error('Questo file non è un backup web AppTecnico.');}
 if(!own(e)||e.format!==fmt||e.iterations!==iter||!['salt','iv','cipher'].every(k=>typeof e[k]==='string'&&/^[A-Za-z0-9+/]+={0,2}$/.test(e[k])))throw Error('Questo file non è un backup web AppTecnico.');
 try{
  const a=bytes(e.salt),i=bytes(e.iv),c=bytes(e.cipher);
  if(a.length!==16||i.length!==12||c.length<20)throw Error();
  return {a,i,c};
 }catch{throw Error('Backup non valido.');}
}
function validDate(s){
 if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s)||!/^[12]/.test(s))return false;
 const d=new Date(s+'T00:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===s;
}
const idOk=s=>typeof s==='string'&&/^[a-f0-9-]{36}$/.test(s);
const field=(s,n)=>typeof s==='string'&&s.length<=n;
function validate(d){
 if(!own(d)||!Array.isArray(d.clients)||!Array.isArray(d.visits)||d.clients.length>5000||d.visits.length>10000)throw Error('Archivio incompatibile.');
 const out={clients:[],visits:[]}, ids=new Set(), visits=new Set();
 for(const x of d.clients){
  if(!own(x)||!idOk(x.id)||ids.has(x.id)||!field(x.name,120)||!x.name.trim()||!field(x.address,180)||!field(x.phone,35)||!field(x.model,120)||!field(x.serial,100))throw Error('Scheda non valida.');
  ids.add(x.id);const {id,name,address,phone,model,serial}=x;out.clients.push({id,name,address,phone,model,serial});
 }
 for(const x of d.visits){
  if(!own(x)||!idOk(x.id)||visits.has(x.id)||!ids.has(x.client)||!validDate(x.date)||!field(x.time,5)||(x.time&&!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(x.time))||!field(x.notes,700))throw Error('Intervento non valido.');
  visits.add(x.id);const {id,client,date,time,notes}=x;out.visits.push({id,client,date,time,notes});
 }
 return out;
}
async function inspect(raw,phrase){
 const {a,i,c}=envelope(raw),k=await derive(phrase,a);
 let p;try{p=await crypto.subtle.decrypt({name:'AES-GCM',iv:i,additionalData:tag},k,c);}catch{throw Error('Frase segreta errata oppure backup danneggiato.');}
 return {s:a,k,d:validate(JSON.parse(new TextDecoder().decode(p)))};
}
async function persist(d,k=key,s=salt,baseline=expected){
 const valid=validate(d);
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const cipher=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:tag},k,new TextEncoder().encode(JSON.stringify(valid))));
 const raw=JSON.stringify({format:fmt,iterations:iter,salt:b64(s),iv:b64(iv),cipher:b64(cipher)});
 if(raw.length>max)throw Error('Archivio pieno. Esporta prima un backup.');
 if(safeGet()!==baseline)throw Error('L’archivio è cambiato in un’altra finestra: blocca e sblocca.');
 try{localStorage.setItem(slot,raw);expected=raw;}catch{throw Error('Spazio insufficiente: nessuna modifica salvata.');}
 return valid;
}
function resetIdle(){clearTimeout(idle);if(key)idle=setTimeout(lock,300000);}
function gate(){
 const exists=saved();$('gate').hidden=false;$('workspace').hidden=true;$('lock').hidden=true;
 $('unlock-label').textContent=exists?'Sblocca archivio':'Crea archivio';$('replace-line').hidden=!exists;
}
function open(d,k,s){
 vault=d;key=k;salt=s;expected=safeGet();$('gate').hidden=true;$('workspace').hidden=false;$('lock').hidden=false;
 render();resetIdle();
}
function lock(){
 if(!key||busy){resetIdle();return;}
 key=null;vault=null;salt=null;cid=null;vid=null;expected=null;clearTimeout(idle);$('client-list').replaceChildren();$('visit-list').replaceChildren();$('visit-form').elements.client.replaceChildren();
 $('search').value='';resetClient();resetVisit();gate();msg('Archivio bloccato.');
}
for(const ev of ['pointerdown','keydown','input']) document.addEventListener(ev,resetIdle,{passive:true});
$('lock').onclick=lock;
window.addEventListener('storage',e=>{if(e.key===slot&&key){if(busy){setTimeout(lock,350);return;}lock();msg('Archivio aggiornato in un’altra finestra: sbloccalo di nuovo.');}});
function submit(id,action){
 $(id).addEventListener('submit',async e=>{
  e.preventDefault();if(busy)return;busy=true;const b=$(id).querySelector('button[type=submit]');b.disabled=true;msg('');
  try{await action();}catch(err){msg(err instanceof Error?err.message:'Operazione non riuscita.');}
  finally{busy=false;b.disabled=false;resetIdle();}
 });
}
submit('unlock',async()=>{
 const phrase=$('phrase').value;$('phrase').value='';
 const raw=safeGet();
 if(raw!==null){const x=await inspect(raw,phrase);open(x.d,x.k,x.s);return;}
 const s=crypto.getRandomValues(new Uint8Array(16)),k=await derive(phrase,s),d={clients:[],visits:[]};
 await persist(d,k,s);open(d,k,s);msg('Archivio cifrato creato.');
});
submit('restore',async()=>{
 if(saved()&&!$('replace').checked)throw Error('Per sostituire l’archivio seleziona la conferma, dopo aver esportato un backup.');
 const baseline=safeGet();
 const f=$('backup').files[0],p=$('backup-phrase').value;$('backup-phrase').value='';
 if(!f||f.size>max)throw Error('Seleziona un backup web valido.');
 const x=await inspect(await f.text(),p);
 const d=await persist(x.d,x.k,x.s,baseline);$('restore').reset();open(d,x.k,x.s);msg('Backup ripristinato.');
});
$('export').onclick=()=>{
 if(!key||busy)return;
 try{
  const raw=safeGet();envelope(raw);
  const a=document.createElement('a'),u=URL.createObjectURL(new Blob([raw],{type:'application/json'}));
  a.href=u;a.download='AppTecnico-web-backup.json';a.rel='noopener';document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(u),3000);msg('Backup cifrato pronto. Conserva anche la frase segreta.');
 }catch{msg('Non è stato possibile esportare il backup.');}
};
function el(tag,text){const n=document.createElement(tag);if(text)n.textContent=text;return n;}
function edit(text,fn){const b=el('button',text);b.type='button';b.className='secondary';b.onclick=fn;return b;}
function normalize(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();}
function render(){
 if(!vault)return;
 const q=normalize($('search').value).split(/\s+/).filter(Boolean);
 const cs=[...vault.clients].sort((a,b)=>a.name.localeCompare(b.name,'it'));
 const list=$('client-list');list.replaceChildren();
 for(const c of cs){
  const words=normalize([c.name,c.address,c.model,c.serial,c.phone].join(' '));
  if(!q.every(t=>words.includes(t)))continue;
  const li=el('li');li.append(el('strong',c.name));
  for(const s of [c.address,c.phone,c.model&&'Modello: '+c.model,c.serial&&'Matricola: '+c.serial])if(s)li.append(el('span',s));
  li.append(edit('Modifica scheda',()=>clientEdit(c)),edit('Elimina scheda',()=>removeClient(c.id)));list.append(li);
 }
 if(!list.children.length)list.append(el('li',q.length?'Nessun cliente corrisponde alla ricerca.':'Nessun cliente: aggiungi la prima scheda.'));
 const sel=$('visit-form').elements.client, prior=sel.value, empty=el('option','Seleziona un cliente');empty.value='';
 sel.replaceChildren(empty);
 for(const c of cs){const op=el('option',c.name+(c.address?' · '+c.address:''));op.value=c.id;sel.append(op);}
 if(cs.some(c=>c.id===prior))sel.value=prior;
 const visits=$('visit-list');visits.replaceChildren();
 for(const v of [...vault.visits].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))){
  const c=cs.find(x=>x.id===v.client),li=el('li');
  li.append(el('strong',v.date.split('-').reverse().join('/')+(v.time?' · '+v.time:'')),el('span',c.name));
  if(v.notes)li.append(el('span',v.notes));li.append(edit('Modifica intervento',()=>visitEdit(v)),edit('Elimina intervento',()=>removeVisit(v.id)));visits.append(li);
 }
 if(!visits.children.length)visits.append(el('li','Nessun intervento in agenda.'));
}
async function removeClient(id){
 if(!key||busy||!confirm('Eliminare questa scheda e i suoi interventi? Non si può annullare.'))return;
 busy=true;try{vault=await persist({clients:vault.clients.filter(c=>c.id!==id),visits:vault.visits.filter(v=>v.client!==id)});resetClient();resetVisit();render();msg('Scheda eliminata.');}catch(e){msg(e.message);}finally{busy=false;resetIdle();}
}
async function removeVisit(id){
 if(!key||busy||!confirm('Eliminare questo intervento? Non si può annullare.'))return;
 busy=true;try{vault=await persist({clients:vault.clients,visits:vault.visits.filter(v=>v.id!==id)});resetVisit();render();msg('Intervento eliminato.');}catch(e){msg(e.message);}finally{busy=false;resetIdle();}
}
$('search').oninput=render;
function clientEdit(c){
 const f=$('client-form');cid=c.id;for(const k of ['name','address','phone','model','serial'])f.elements[k].value=c[k];$('client-title').textContent='Modifica cliente';$('client-edit').open=true;f.elements.name.focus();
}
function resetClient(){$('client-form').reset();cid=null;$('client-title').textContent='Nuovo cliente';$('client-edit').open=false;}
$('client-cancel').onclick=resetClient;
submit('client-form',async()=>{
 if(!key)return;
 const f=new FormData($('client-form')),c={id:cid||crypto.randomUUID()};
 for(const n of ['name','address','phone','model','serial'])c[n]=String(f.get(n)||'').trim();
 if(!c.name)throw Error('Scrivi nome e cognome.');
 const d={clients:[...vault.clients.filter(x=>x.id!==c.id),c],visits:vault.visits};vault=await persist(d);resetClient();render();msg('Scheda salvata sul dispositivo.');
});
function visitEdit(v){
 const f=$('visit-form');vid=v.id;for(const k of ['client','date','time','notes'])f.elements[k].value=v[k];$('visit-title').textContent='Modifica intervento';$('visit-edit').open=true;f.elements.client.focus();
}
function resetVisit(){$('visit-form').reset();vid=null;$('visit-title').textContent='Nuovo intervento';$('visit-edit').open=false;}
$('visit-cancel').onclick=resetVisit;
submit('visit-form',async()=>{
 if(!key)return;
 const f=new FormData($('visit-form')),v={id:vid||crypto.randomUUID()};
 for(const k of ['client','date','time','notes'])v[k]=String(f.get(k)||'').trim();
 if(!v.client||!validDate(v.date))throw Error('Scegli un cliente e una data valida.');
 const d={clients:vault.clients,visits:[...vault.visits.filter(x=>x.id!==v.id),v]};vault=await persist(d);resetVisit();render();msg('Intervento salvato sul dispositivo.');
});
function tab(agenda){$('clients').hidden=agenda;$('agenda').hidden=!agenda;$('clients-tab').setAttribute('aria-pressed',String(!agenda));$('agenda-tab').setAttribute('aria-pressed',String(agenda));}
$('clients-tab').onclick=()=>tab(false);$('agenda-tab').onclick=()=>tab(true);
gate();
if('serviceWorker' in navigator){
 const line=$('offline'), ready=()=>line.textContent='App pronta anche senza rete.';
 navigator.serviceWorker.register('./sw.js').then(reg=>{
  if(reg.active)ready();
  else line.textContent='Preparazione uso offline…';
  const watch=w=>w?.addEventListener('statechange',()=>{if(w.state==='activated')ready();if(w.state==='redundant'&&!reg.active)line.textContent='Offline non pronto. Riapri quando sei online.';});
  watch(reg.installing);reg.addEventListener('updatefound',()=>watch(reg.installing));
  return navigator.serviceWorker.ready;
 }).then(ready).catch(()=>line.textContent='Offline non pronto. Riapri quando sei online.');
}
})();