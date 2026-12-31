// Lo que usan todas las secciones: datos, fotos, pantallas, sonido, partículas e iconos.
export const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
export const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const COL={rosa:'#f5197a',amarillo:'#ffd60a',azul:'#2438f5',lima:'#a6f01e',teal:'#009e8e',rojo:'#f2381a',noche:'#2a0620',blanco:'#ffffff'};
export const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];

/* ---------- fechas: siempre con la hora del teléfono ---------- */
let corrido=0;{const q=/^(localhost|127\.)/.test(location.hostname)&&new URLSearchParams(location.search).get('ahora');if(q)corrido=new Date(q)-Date.now()}
export const ahora=()=>new Date(Date.now()+corrido);
export const INICIO=new Date(2027,0,1),FIN=new Date(2028,0,1),ABRE=new Date(2027,11,31);
export const dia=(d=ahora())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const deDia=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d)};
export const numDia=(d=ahora())=>Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-INICIO)/864e5)+1;
export const fechaL=d=>{d=new Date(d);return`${d.getDate()} de ${MESES[d.getMonth()]}`};
export const falta=(h=INICIO)=>{const s=Math.max(0,Math.ceil((h-ahora())/1000));return{s,d:Math.floor(s/86400),h:Math.floor(s/3600)%24,m:Math.floor(s/60)%60,x:s%60}};
export const dos=n=>String(n).padStart(2,'0');

/* ---------- datos: viven solo en este teléfono ---------- */
const K='doce1';
const nuevo=()=>({v:1,nombre:'',uvas:Array(12).fill(null),posts:[],animo:{},palabra:{t:'',e:0},bingo:null,lista:{entra:[],sale:[]},capsula:null,carta:'',tablero:{fondo:0,cosas:[]},quemadas:0,borrador:null,son:true});
export let D=nuevo();
try{const g=JSON.parse(localStorage.getItem(K));if(g)D={...D,...g}}catch{}
if(!Array.isArray(D.uvas)||D.uvas.length!=12)D.uvas=Array.from({length:12},(_,i)=>D.uvas?.[i]||null);
export const guarda=()=>{try{localStorage.setItem(K,JSON.stringify(D))}catch{aviso('Tu teléfono no dejó guardar. Haz un respaldo desde la sección Año.')}};
export const reemplaza=x=>{D={...nuevo(),...x};guarda()};
export const avance=u=>!u?0:u.hecha?1:u.pasos?.length?u.pasos.filter(p=>p.h).length/u.pasos.length*.85:0;

/* ---------- fotos en IndexedDB ---------- */
let bd;const abreBD=()=>bd||=new Promise((s,n)=>{const r=indexedDB.open('docefotos',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>s(r.result);r.onerror=()=>{bd=null;n(r.error)}});
const tr=async(m,f)=>{const d=await abreBD();return new Promise((s,n)=>{const t=d.transaction('f',m),r=f(t.objectStore('f'));t.oncomplete=()=>s(r.result);t.onerror=t.onabort=()=>n(t.error)})};
const urls=new Map();
export const foto={
  // achica la foto antes de guardarla para no llenar el teléfono
  async pon(archivo,max=1500){
    const u=URL.createObjectURL(archivo),im=new Image();
    try{
      await new Promise((s,n)=>{im.onload=s;im.onerror=()=>n(Error('imagen'));im.src=u});
      const e=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),k=document.createElement('canvas');
      k.width=Math.round(im.naturalWidth*e);k.height=Math.round(im.naturalHeight*e);k.getContext('2d').drawImage(im,0,0,k.width,k.height);
      const b=await new Promise(s=>k.toBlob(s,'image/jpeg',.86)),a=await b.arrayBuffer(),id=nid();
      await tr('readwrite',o=>o.put(a,id));return id;
    }finally{URL.revokeObjectURL(u)}
  },
  async url(id){
    if(urls.has(id))return urls.get(id);
    try{const a=await tr('readonly',o=>o.get(id));if(!a)return'';const u=URL.createObjectURL(new Blob([a],{type:'image/jpeg'}));urls.set(id,u);return u}catch{return''}
  },
  async img(id){const u=await foto.url(id);if(!u)return null;const i=new Image();i.src=u;try{await i.decode();return i}catch{return null}},
  crudo:id=>tr('readonly',o=>o.get(id)),
  mete:(id,a)=>{urls.delete(id);return tr('readwrite',o=>o.put(a,id))},
  async quita(id){const u=urls.get(id);if(u){URL.revokeObjectURL(u);urls.delete(id)}try{await tr('readwrite',o=>o.delete(id))}catch{}},
  todas:()=>tr('readonly',o=>o.getAllKeys()),
  async limpia(){const s=new Set([...D.posts.flatMap(p=>p.fotos||[]),...D.tablero.cosas.map(c=>c.foto).filter(Boolean),...(D.borrador?.fotos||[])]);try{for(const id of await foto.todas())if(!s.has(id))await foto.quita(id)}catch{}}
};
// llena las etiquetas <img data-foto="id"> de un elemento
export const cargaFotos=e=>$$('[data-foto]',e).forEach(async i=>{const id=i.dataset.foto;i.removeAttribute('data-foto');const u=await foto.url(id);if(u){if(i.tagName=='IMG')i.src=u;else i.setAttribute('href',u)}});
export const pideFotos=(varias=true)=>new Promise(s=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=varias;i.style.cssText='position:fixed;opacity:0;pointer-events:none;top:0';i.onchange=()=>{s([...i.files]);i.remove()};i.oncancel=()=>{s([]);i.remove()};document.body.append(i);i.click()});

/* ---------- iconos ---------- */
const ic=(p,x='')=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${x}>${p}</svg>`;
export const I={
  uvas:ic('<g fill="currentColor" stroke="none"><circle cx="6.5" cy="10" r="3"/><circle cx="12.5" cy="9.5" r="3"/><circle cx="18" cy="10.6" r="2.7"/><circle cx="9.3" cy="15" r="2.9"/><circle cx="15.2" cy="15.1" r="2.9"/><circle cx="12.2" cy="20" r="2.7"/></g><path d="M12.6 6.5c.2-1.8 1-3.200 2.700-4.200"/>'),
  blog:ic('<path d="M4 20l1.200-4.800L16 4.400a2 2 0 0 1 2.900 0l.8.8a2 2 0 0 1 0 2.800L8.800 18.800z"/><path d="M14 6.500l3.600 3.600"/>'),
  tablero:ic('<rect x="3.500" y="3.500" width="9" height="11" rx="2.500" transform="rotate(-7 8 9)"/><circle cx="17" cy="16" r="4.500" fill="currentColor"/><path d="M17 3l1.200 2.500L21 6l-2 2 .4 2.800L17 9.500"/>'),
  rituales:ic('<path d="M12 2.500c.8 3.600 5.800 5.800 5.800 11.200a5.800 5.800 0 0 1-11.600 0c0-2.600 1.300-4 2.300-5.200.4 1.500 1.200 2.200 2 2.400C11.300 8 10.600 5.300 12 2.500z"/><path d="M8 21.500h8"/>'),
  anio:ic('<circle cx="12" cy="12" r="2.200" fill="currentColor"/><path d="M12 3v3.500M12 17.500V21M3 12h3.500M17.500 12H21M5.600 5.600l2.500 2.500M15.900 15.900l2.500 2.500M5.600 18.400l2.500-2.500M15.900 8.100l2.500-2.500"/>'),
  x:ic('<path d="M6 6l12 12M18 6L6 18"/>'),mas:ic('<path d="M12 5v14M5 12h14"/>'),ok:ic('<path d="M5 12.500l4.700 4.700L19.500 7"/>'),
  comparte:ic('<path d="M12 15V3.500M7.500 7.500L12 3l4.500 4.500M6 11.500H5V20h14v-8.500h-1"/>'),foto:ic('<rect x="3" y="6.500" width="18" height="13.500" rx="3"/><circle cx="12" cy="13" r="3.600"/><path d="M8.500 6.500L10 4h4l1.500 2.500"/>'),
  basura:ic('<path d="M4.500 7h15M9.500 7V4.500h5V7M6.500 7l1 13h9l1-13"/>'),editar:ic('<path d="M4 20l1.200-4.800L16 4.400l3.600 3.600L8.800 18.800z"/>'),dado:ic('<rect x="4" y="4" width="16" height="16" rx="4"/><g fill="currentColor" stroke="none"><circle cx="8.700" cy="8.700" r="1.500"/><circle cx="15.300" cy="15.300" r="1.500"/><circle cx="12" cy="12" r="1.500"/></g>'),
  ajustes:ic('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.600"/><circle cx="8" cy="17" r="2.600"/>'),sigue:ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),texto:ic('<path d="M5 7V5h14v2M12 5v14M9 19h6"/>'),sticker:ic('<path d="M20 12.500V8a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h4.500z"/><path d="M12.500 20c0-5 2.500-7.500 7.500-7.500"/>'),
  fondo:ic('<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17a8.500 8.500 0 0 0 0-17z" fill="currentColor"/>'),arriba:ic('<path d="M12 19V6M6 11.500L12 5.500l6 6"/>'),copia:ic('<rect x="8.500" y="8.500" width="11.500" height="11.500" rx="3"/><path d="M15.500 5.500a2 2 0 0 0-2-1.500H7a3 3 0 0 0-3 3v6.500a2 2 0 0 0 1.500 2"/>'),forma:ic('<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/>'),son:ic('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9a4.500 4.500 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>')
};
// caritas del estado de ánimo
export const ANIMO=[['Increíble','#ffd60a','M8 13.500a4.200 4.200 0 0 0 8 0z'],['Bien','#a6f01e','M8 14c1.500 2.600 6.500 2.600 8 0'],['Normal','#5cc8ff','M8.500 15h7'],['Pesado','#ff8a1f','M8.500 15.800c1.200-1.600 2.300-1.600 3.500-.4s2.300 1.200 3.500-.4'],['Difícil','#ff5fa8','M8 16.500c1.500-2.600 6.500-2.600 8 0']];
export const cara=(i,t=44)=>{const a=ANIMO[i];return`<svg viewBox="0 0 24 24" width="${t}" height="${t}" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="${a[1]}"/><g fill="#2a0620"><ellipse cx="8.600" cy="9.600" rx="1.350" ry="1.900"/><ellipse cx="15.400" cy="9.600" rx="1.350" ry="1.900"/></g><path d="${a[2]}" fill="${i?'none':'#2a0620'}" stroke="#2a0620" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>`};

/* ---------- pantallas encima de la app ---------- */
const pila=[];
export const pleno=(html,{color=COL.noche,tinta='#fff',de=null,cierra=null,clase=''}={})=>{
  const e=document.createElement('section');e.className='pleno '+clase;e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.style.cssText=`--c:${color};--t:${tinta}`;e.innerHTML=html;
  const antes=document.activeElement,o={e,cerrado:false,cierra(){if(o.cerrado)return;o.cerrado=true;const k=pila.indexOf(o);if(k>=0)pila.splice(k,1);document.body.classList.toggle('tapado',!!pila.length);e.classList.add('sale');setTimeout(()=>e.remove(),quieto?0:260);cierra?.();antes?.focus?.({preventScroll:true});if(!pila.length)dispatchEvent(new Event('doce:vuelve'))}};
  const r=de?.getBoundingClientRect?.();if(r){e.style.setProperty('--x',r.left+r.width/2+'px');e.style.setProperty('--y',r.top+r.height/2+'px')}
  pila.push(o);document.body.append(e);document.body.classList.add('tapado');cargaFotos(e);
  e.addEventListener('click',v=>{if(v.target.closest('[data-cierra]'))o.cierra()});e.tabIndex=-1;e.focus({preventScroll:true});return o};
export const hayPleno=()=>pila.length>0;
addEventListener('keydown',e=>{if(e.key=='Escape')pila.at(-1)?.cierra()});
export const cab=(izq,der='')=>`<header class="cab"><button class="bt" data-cierra aria-label="Cerrar">${I.x}</button><span>${izq}</span><div>${der}</div></header>`;
// pregunta corta: texto, opciones o sí/no
export const pide=({t,p='',valor=null,ph='',max=80,si='Guardar',no='Cancelar',largo=false,ops=null})=>new Promise(s=>{
  let r=null;const o=pleno(`<form class="caja"><h2>${esc(t)}</h2>${p?`<p>${esc(p)}</p>`:''}${valor!=null?(largo?`<textarea id="pdv" rows="4" maxlength="${max}" placeholder="${esc(ph)}" aria-label="${esc(t)}">${esc(valor)}</textarea>`:`<input id="pdv" maxlength="${max}" value="${esc(valor)}" placeholder="${esc(ph)}" aria-label="${esc(t)}" autocomplete="off" enterkeyhint="done">`):''}${ops?`<div class="ops">${ops.map((x,i)=>`<button type="button" class="gr cl" data-o="${i}">${esc(x)}</button>`).join('')}</div>`:''}<div class="dosb"><button type="button" class="gr no" data-cierra>${esc(no)}</button>${ops?'':`<button class="gr">${esc(si)}</button>`}</div></form>`,{clase:'velo',cierra:()=>s(r)});
  o.e.addEventListener('pointerdown',v=>{if(v.target==o.e)o.cierra()});$('form',o.e).onsubmit=v=>{v.preventDefault();r=valor!=null?$('#pdv',o.e).value.trim():true;o.cierra()};$$('[data-o]',o.e).forEach(b=>b.onclick=()=>{r=+b.dataset.o;o.cierra()});$('#pdv',o.e)?.focus()});
let tav;export const aviso=(t,acc,f)=>{const e=$('#aviso');clearTimeout(tav);e.innerHTML=`<span>${esc(t)}</span>${acc?`<button>${esc(acc)}</button>`:''}`;e.className='ve';if(acc)$('button',e).onclick=()=>{e.className='';f()};tav=setTimeout(()=>e.className='',acc?6000:3200)};

/* ---------- sonido hecho en el momento, sin archivos ---------- */
let ac;const ctx=()=>{if(!D.son)return null;try{ac||=new(window.AudioContext||webkitAudioContext)();if(ac.state!='running')ac.resume();return ac}catch{return null}};
const nota=(f,v,dur,tipo='sine',t=0,f2=0)=>{const a=ctx();if(!a)return;const o=a.createOscillator(),g=a.createGain(),i=a.currentTime+t;o.type=tipo;o.frequency.setValueAtTime(f,i);if(f2)o.frequency.exponentialRampToValueAtTime(f2,i+dur);g.gain.setValueAtTime(.0001,i);g.gain.exponentialRampToValueAtTime(v,i+.008);g.gain.exponentialRampToValueAtTime(.0001,i+dur);o.connect(g).connect(a.destination);o.start(i);o.stop(i+dur+.05)};
const ruido=(v,dur,f0,q=1,t=0)=>{const a=ctx();if(!a)return;const n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2;const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=f0;f.Q.value=q;g.gain.value=v;s.connect(f).connect(g).connect(a.destination);s.start(a.currentTime+t)};
export const son={
  abre:ctx,tic:()=>nota(900,.05,.05,'triangle'),pop:()=>{nota(260,.35,.16,'sine',0,900);ruido(.35,.12,1800)},
  campana(){[[1,.5,4],[2,.28,3],[2.4,.22,2.6],[3,.16,2],[4.2,.1,1.4],[5.4,.06,.9]].forEach(([k,v,d])=>nota(196*k,v,d));ruido(.2,.05,2500)},
  logro:()=>[523,659,784,1047,1319].forEach((f,i)=>nota(f,.18,.5,'triangle',i*.085)),
  fuego:()=>{for(let i=0;i<26;i++)ruido(.1+Math.random()*.3,.04+Math.random()*.1,600+Math.random()*2600,2,Math.random()*3)},
  cuete:()=>{nota(300,.06,.5,'sine',0,1500);ruido(.5,.7,500,.6,.5)},sello:()=>{nota(110,.6,.25,'sine',0,55);ruido(.3,.1,400)}
};

/* ---------- confeti, jugo, brasas y cuetes ---------- */
const parts=[];let cc,cx,andaP=false;
const anda=()=>{if(andaP)return;andaP=true;cc=$('#polvo');cc.width=innerWidth*2;cc.height=innerHeight*2;cc.style.display='block';cx=cc.getContext('2d');let u=performance.now();
  const f=t=>{const d=Math.min((t-u)/1000,.04);u=t;cx.setTransform(2,0,0,2,0,0);cx.clearRect(0,0,innerWidth,innerHeight);
    for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.v-=d;if(p.v<=0||p.y>innerHeight+40){parts.splice(i,1);continue}
      p.vy+=p.g*d;const r=1-p.f*d;p.vx*=r;p.vy*=r;p.x+=p.vx*d;p.y+=p.vy*d;p.a+=p.w*d;cx.globalAlpha=Math.min(1,p.v/p.d);cx.fillStyle=p.c;
      if(p.k=='o'){cx.beginPath();cx.arc(p.x,p.y,p.s*(p.enc?Math.min(1,p.v/p.d):1),0,7);cx.fill()}else{cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.scale(1,Math.cos(p.a*2.3));if(p.k=='r')cx.fillRect(-p.s,-p.s*.6,p.s*2,p.s*1.2);else{cx.beginPath();cx.moveTo(0,-p.s);cx.lineTo(p.s,p.s);cx.lineTo(-p.s,p.s);cx.fill()}cx.restore()}}
    cx.globalAlpha=1;if(parts.length)requestAnimationFrame(f);else{andaP=false;cc.style.display='none'}};requestAnimationFrame(f)};
const FIESTA=[COL.amarillo,COL.rosa,COL.lima,COL.blanco,'#5cc8ff','#ff8a1f'],az=(a,b)=>a+Math.random()*(b-a);
export const confeti=(x=innerWidth/2,y=innerHeight/2,n=90,cs=FIESTA)=>{if(quieto)n=12;for(let i=0;i<n;i++){const a=az(0,6.28),v=az(120,780);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-260,g:900,f:1.7,a:az(0,6),w:az(-9,9),s:az(3,7),c:cs[i%cs.length],k:'rrt'[i%3],v:az(1.4,2.8),d:.5})}anda()};
export const jugo=(x,y,r=40,cs=['#a6f01e','#d6ff6b','#ffffff'])=>{const n=quieto?6:42;for(let i=0;i<n;i++){const a=az(0,6.28),v=az(60,560);parts.push({x:x+Math.cos(a)*r*.6,y:y+Math.sin(a)*r*.6,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,g:1100,f:1.4,a:0,w:0,s:az(1.5,r*.17),c:cs[i%cs.length],k:'o',enc:1,v:az(.5,1.1),d:.6})}anda()};
export const brasa=(x,y)=>{if(quieto)return;parts.push({x,y,vx:az(-40,40),vy:az(-190,-60),g:-60,f:.6,a:0,w:0,s:az(1,3.4),c:Math.random()<.5?'#ffd60a':'#ff8a1f',k:'o',enc:1,v:az(.6,1.8),d:.8});anda()};
export const cuete=(x=az(.15,.85)*innerWidth,y=az(.12,.45)*innerHeight)=>{const cs=[FIESTA[Math.floor(Math.random()*6)],'#fff'],n=quieto?10:70,v0=az(210,330);for(let i=0;i<n;i++){const a=i/n*6.28,v=v0*(i%3?1:.55);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:120,f:1.5,a:0,w:0,s:az(1.8,3.6),c:cs[i%2],k:'o',enc:1,v:az(1,1.9),d:1.1})}anda()};

/* ---------- carteles para compartir ---------- */
export const renglones=(x,t,an,max=99)=>{const L=[];for(const parr of String(t).split('\n')){let l='';for(let w of parr.split(/\s+/)){while(x.measureText(w).width>an){let k=w.length;while(k>1&&x.measureText(w.slice(0,k)).width>an)k--;if(l){L.push(l);l=''}L.push(w.slice(0,k));w=w.slice(k)}const c=l?l+' '+w:w;if(x.measureText(c).width>an){L.push(l);l=w}else l=c}L.push(l)}if(L.length>max){L.length=max;L[max-1]=L[max-1].replace(/.{0,2}$/,'…')}return L};
// texto que se ajusta solo al ancho y alto que le des
export const cabe=(x,t,an,al,{max=300,min=24,f='Bagel',le=.98,peso=''}={})=>{let s=max,L;for(;;){x.font=`${peso} ${s}px ${f}`;L=renglones(x,t,an);if(s<=min||(L.length*s*le<=al&&!t.split(/\s+/).some(w=>x.measureText(w).width>an)))break;s=Math.max(min,s*.93)}return{s,L,h:L.length*s*le,le}};
export const lienzo=(w=1080,h=1920)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return[k,k.getContext('2d')]};
export const comparte=async(k,nombre='doce',de=null)=>{
  const b=await new Promise(s=>k.toBlob(s,'image/png')),u=URL.createObjectURL(b),arch=new File([b],nombre+'.png',{type:'image/png'}),puede=navigator.canShare?.({files:[arch]});
  const o=pleno(`${cab('Tu imagen')}<div class="muestra"><img src="${u}" alt="Vista previa de la imagen"></div><div class="pie"><button class="gr" id="cmp">${puede?'Compartir o guardar':'Guardar imagen'}</button></div>`,{color:COL.noche,de,cierra:()=>setTimeout(()=>URL.revokeObjectURL(u),2e4)});
  $('#cmp',o.e).onclick=async()=>{if(puede){try{await navigator.share({files:[arch]})}catch{}}else{const a=document.createElement('a');a.href=u;a.download=nombre+'.png';a.click()}}};
