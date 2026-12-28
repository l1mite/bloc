// Arranque de la app instalable: abre los apuntes cifrados, prepara el modo sin internet y guía la instalación.
window.BLOC=1;
try{const t=JSON.parse(localStorage.getItem('bloc1'))?.e?.tema?.v;if(t&&t!='auto')document.documentElement.dataset.tema=t}catch{}
(async()=>{const $=s=>document.querySelector(s),LS=k=>{try{return localStorage.getItem(k)}catch{return null}};
// se actualiza sola: busca versión nueva al abrir y al volver, y recarga cuando no estás escribiendo
if('serviceWorker' in navigator){const sw=navigator.serviceWorker,habia=!!sw.controller;let nueva=false,ya=false;
const recarga=()=>{const f=document.activeElement;if(nueva&&!ya&&!(f&&/INPUT|TEXTAREA/.test(f.tagName))){ya=true;location.reload()}};
sw.addEventListener('controllerchange',()=>{if(habia){nueva=true;recarga()}});document.addEventListener('focusout',()=>setTimeout(recarga,400));
sw.register('sw.js',{updateViaCache:'none'}).then(r=>{const b=()=>r.update().catch(()=>{});b();document.addEventListener('visibilitychange',()=>{if(!document.hidden){b();recarga()}})}).catch(()=>{})}
navigator.storage?.persist?.().catch(()=>{});
const inst=navigator.standalone||matchMedia('(display-mode:standalone)').matches;
const b64=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const abre=async k=>{const r=new Uint8Array(await (await fetch('datos.bin')).arrayBuffer()),q=await crypto.subtle.importKey('raw',b64(k),'AES-GCM',false,['decrypt']);return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:r.slice(0,12)},q,r.slice(12)))};
window.BLOC_DERIVA=async info=>{const e=new TextEncoder();return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:new Uint8Array(32),info:e.encode(info)},await crypto.subtle.importKey('raw',b64(k),'HKDF',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt'])};
window.BLOC_ABRE=async b=>{const r=new Uint8Array(b),q=await crypto.subtle.importKey('raw',b64(k),'AES-GCM',false,['decrypt']);return crypto.subtle.decrypt({name:'AES-GCM',iv:r.slice(0,12)},q,r.slice(12))};
const limpia=t=>(t.match(/[\w-]{22}(?![\w-])/)||[''])[0];
let k=limpia(location.hash)||LS('clave')||'',t=null;
const intenta=async()=>{if(!k)return;try{t=await abre(k);try{localStorage.setItem('clave',k)}catch{}}catch{t=null}};await intenta();
if(!t)await new Promise(ok=>{document.getElementById('arr')?.remove();const d=document.createElement('div');d.className='puerta';d.innerHTML='<form class="pt"><img src="icono-192.png" width="96" height="96" alt=""><h1>Tu bloc</h1><p id="pm">Pega tu clave. Solo se pide esta vez.</p><input id="pk" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Clave del bloc"><button class="gran">Abrir</button></form>';document.body.append(d);d.querySelector('form').onsubmit=async e=>{e.preventDefault();k=limpia($('#pk').value);await intenta();if(t){d.remove();ok()}else $('#pm').textContent='Esa clave no abre este bloc. Cópiala completa, sin espacios.'}});
const s=document.createElement('script');s.textContent=t;document.head.append(s);
for(const f of['figuras.js','nube.js','app.js'])await new Promise((ok,no)=>{const x=document.createElement('script');x.src=f;x.onload=ok;x.onerror=no;document.body.append(x)});
window.NUBE.arranca();
{const r=document.getElementById('arr');if(r){r.className='ya';setTimeout(()=>r.remove(),400)}}
// guía de instalación, solo en el navegador
if(!inst&&!sessionStorage.getItem('luego')){const d=document.createElement('div');d.className='puerta';document.body.append(d);
const pinta=u=>{d.innerHTML=`<div class="pt"><img src="${u||'icono-192.png'}" width="120" height="120" alt="Así se verá el icono"><h1>Ponla en tu iPhone</h1><ol class="pas"><li><b>Elige tu foto</b><span>Será el icono de la app. No sale de tu teléfono.</span></li><li><b>Toca Compartir en Safari</b><span>El cuadrito con la flecha hacia arriba.</span></li><li><b>Agregar a inicio</b><span>Ábrela desde ahí una vez con internet. Después ya no lo necesita.</span></li></ol><input type="file" id="if" accept="image/*" hidden><button class="gran" id="ib">${u?'Cambiar foto':'Elegir mi foto'}</button><button class="gran no" id="ik">Copiar mi clave, por si la pide</button><button class="liga" id="il">Seguir en el navegador</button></div>`;
$('#ib').onclick=()=>$('#if').click();$('#if').onchange=async e=>{if(!e.target.files[0])return;await blocFoto.pon(e.target.files[0]);if(blocFoto.hay())icono()};$('#ik').onclick=async e=>{try{await navigator.clipboard.writeText(k);e.target.textContent='Clave copiada'}catch{e.target.textContent=k}};$('#il').onclick=()=>{try{sessionStorage.setItem('luego','1')}catch{}d.remove()}};
const icono=async()=>{const u=(await blocFoto.dibuja(180)).toDataURL('image/png');document.querySelectorAll('link[rel=apple-touch-icon]').forEach(l=>l.remove());const l=document.createElement('link');l.rel='apple-touch-icon';l.href=u;document.head.append(l);pinta(u)};
blocFoto.hay()?await icono():pinta()}
})();
