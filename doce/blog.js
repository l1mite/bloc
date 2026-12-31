// El blog: entradas con fotos, estado de ánimo y la uva de la que hablan
import{$,$$,esc,nid,D,guarda,ahora,dia,numDia,fechaL,MESES,COL,I,ANIMO,cara,foto,cargaFotos,pideFotos,pleno,cab,pide,aviso,son,confeti,comparte,lienzo,renglones,cabe}from'./base.js';

const PREG=['¿Qué te haría sentir orgullo en diciembre?','¿Qué hiciste hoy por primera vez?','¿A quién le quieres dar las gracias?','¿Qué te dio miedo y aun así lo hiciste?','¿Qué canción suena en tu vida esta semana?','¿Qué aprendiste a la mala?','¿Qué momento de hoy guardarías en una foto?','¿Qué dejaste para después y por qué?','Describe tu día en tres palabras.','¿Qué le dirías a tu yo de hace un año?','¿Qué te hizo reír?','¿Qué uva te está costando más trabajo?','¿Qué cosa chiquita salió bien?','¿Con quién quieres pasar más tiempo?','¿Qué estás aplazando que toma cinco minutos?','¿Dónde te gustaría despertar mañana?','¿Qué comida te supo a gloria?','¿Qué te quitó la energía hoy?','¿Qué harías si nadie opinara?','¿Qué te gustaría que se repitiera?','¿Cómo se ve un domingo perfecto?','¿Qué cambió en ti este mes?','¿Qué te prometiste y sí cumpliste?','¿Cuál fue tu mejor plática de la semana?','¿Qué soltaste?','¿Qué te emociona de mañana?','¿Qué te enseñó alguien sin querer?','¿Qué compraste que sí valió la pena?','¿A qué le dijiste que no?','¿Qué merece un aplauso hoy?'];
const pregunta=()=>PREG[((numDia()%PREG.length)+PREG.length)%PREG.length];
let vista,filtro='todo';
const TONO=[['#ffd60a','#2a0620'],['#f5197a','#ffffff'],['#a6f01e','#2a0620'],['#ffffff','#2438f5'],['#2a0620','#ffd60a']];
const tono=p=>TONO[[...p.id].reduce((a,c)=>a+c.charCodeAt(0),0)%TONO.length];
const orden=()=>[...D.posts].sort((a,b)=>b.f.localeCompare(a.f));
const pasa=p=>filtro=='todo'||(filtro=='foto'?p.fotos?.length:p.u==filtro);

const tarjeta=p=>{const[c,t]=tono(p),corto=!p.fotos?.length&&(p.t+' '+p.c).length<=110,cu=p.u!=null&&D.uvas[p.u],pie=`<footer><time>${fechaL(p.f)}</time>${cu?`<span class="ulin">${esc(cu.t)}</span>`:''}</footer>`,ca=p.h!=null?`<span class="cr">${cara(p.h,46)}</span>`:'';
  const f=p.fotos||[];
  return`<article><button class="post ${f.length?'pf':corto?'pc':'pl'}" data-b="lee" data-id="${p.id}" style="--c:${c};--t:${t}">${ca}${f.length?`<div class="fts n${Math.min(f.length,3)}">${f.slice(0,3).map((x,i)=>`<div><img data-foto="${x}" alt="">${i==2&&f.length>3?`<i>+${f.length-3}</i>`:''}</div>`).join('')}</div>`:''}<div class="pt">${p.t?`<h3>${esc(p.t)}</h3>`:''}${p.c?`<p>${esc(p.c)}</p>`:''}${pie}</div></button></article>`};

export const refrescaBlog=()=>{const e=$('#feed');if(!e)return;const P=orden(),us=[...new Set(P.map(p=>p.u).filter(u=>u!=null&&D.uvas[u]))].sort((a,b)=>a-b),h=D.animo[dia()];
  if(filtro!='todo'&&!P.some(pasa))filtro='todo';
  $('#hoy').innerHTML=`<div class="fila"><h2>${h!=null?`Hoy: ${ANIMO[h][0].toLowerCase()}`:'¿Cómo va tu día?'}</h2></div><div class="caras">${ANIMO.map((a,i)=>`<button data-b="animo" data-n="${i}" aria-label="${a[0]}" aria-pressed="${h==i}">${cara(i,52)}</button>`).join('')}</div>`;
  let mes='';e.innerHTML=(P.length>1?`<div class="chips"><button class="ch${filtro=='todo'?' si':''}" data-b="fil" data-f="todo">Todo</button>${P.some(p=>p.fotos?.length)?`<button class="ch${filtro=='foto'?' si':''}" data-b="fil" data-f="foto">Con foto</button>`:''}${us.map(u=>`<button class="ch${filtro===u?' si':''}" data-b="fil" data-f="${u}">Uva ${u+1}</button>`).join('')}</div>`:'')+
  (P.length?P.filter(pasa).map(p=>{const d=new Date(p.f),m=`${MESES[d.getMonth()]} ${d.getFullYear()}`;const s=m!=mes?`<h2 class="mes">${mes=m}</h2>`:'';return s+tarjeta(p)}).join(''):`<div class="vacio"><h2>Aquí empieza tu historia</h2><p>${numDia()<2?'Cuenta cómo cierras el 2026, sube una foto de la cena':'Cuenta cómo va tu día, sube una foto'} o escribe una sola frase. Todo cuenta.</p></div>`);cargaFotos(e)};

/* ---------- escribir ---------- */
export const escribe=(x={},de=null)=>{const ed=x.id?D.posts.find(p=>p.id==x.id):null;
  const usaB=!ed&&!Object.keys(x).length&&D.borrador,p=ed?structuredClone(ed):usaB?structuredClone(D.borrador):{t:'',c:'',h:null,u:null,fotos:[],...x};let listo=false;
  const borr=()=>{if(ed)return;D.borrador=p.t||p.c||p.fotos.length?structuredClone(p):null;guarda()};
  const o=pleno(`${cab(ed?'Editar':'Nueva entrada',`<button class="gr am ch2" id="ep">${ed?'Guardar':'Publicar'}</button>`)}<div class="cuerpo esc">
    ${x.preg?`<p class="preg">${esc(x.preg)}</p>`:''}
    <textarea id="et" class="gigante" rows="1" maxlength="90" placeholder="Título" aria-label="Título">${esc(p.t)}</textarea>
    <textarea id="ec" rows="4" placeholder="Escribe lo que traigas en la cabeza" aria-label="Texto">${esc(p.c)}</textarea>
    <div id="ef" class="tira"></div>
    <div class="campo"><span class="lb">¿Cómo te sientes?</span><div class="caras" id="eh">${ANIMO.map((a,i)=>`<button data-h="${i}" aria-label="${a[0]}" aria-pressed="${p.h===i}">${cara(i,48)}</button>`).join('')}</div></div>
    ${D.uvas.some(Boolean)?`<div class="campo"><span class="lb">¿De qué uva hablas?</span><div class="chips env" id="eu">${D.uvas.map((u,i)=>u?`<button class="ch${p.u===i?' si':''}" data-u="${i}">${esc(u.t)}</button>`:'').join('')}</div></div>`:''}</div>`,{color:COL.azul,de,cierra:()=>{if(!listo)borr();if(!listo&&!ed&&D.borrador)aviso('Lo guardé como borrador')}});
  const e=o.e,cr=t=>{t.style.height='auto';t.style.height=t.scrollHeight+'px'},T=$('#et',e),C=$('#ec',e);
  const fts=()=>{$('#ef',e).innerHTML=p.fotos.map((f,i)=>`<div class="mini"><img data-foto="${f}" alt="Foto ${i+1}"><button data-x="${i}" aria-label="Quitar foto">${I.x}</button></div>`).join('')+`<button class="masf" id="em">${I.foto}<span>${p.fotos.length?'Más':'Agregar fotos'}</span></button>`;cargaFotos(e)};fts();
  T.oninput=()=>{T.value=T.value.replace(/\n/g,' ');p.t=T.value;cr(T);borr()};C.oninput=()=>{p.c=C.value;cr(C);borr()};setTimeout(()=>{cr(T);cr(C);(x.preg||x.t?C:T).focus({preventScroll:true})},300);
  e.addEventListener('click',async v=>{const b=v.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.h){p.h=p.h===+d.h?null:+d.h;$$('#eh button',e).forEach((q,i)=>q.setAttribute('aria-pressed',p.h===i));borr()}
    else if(d.u){p.u=p.u===+d.u?null:+d.u;$$('#eu .ch',e).forEach(q=>q.classList.toggle('si',+q.dataset.u===p.u));borr()}
    else if(d.x){p.fotos.splice(d.x,1);fts();borr()}
    else if(b.id=='em'){for(const a of(await pideFotos()).slice(0,10)){try{p.fotos.push(await foto.pon(a));fts();borr()}catch{aviso('No pude abrir una de las fotos.')}}}
    else if(b.id=='ep'){p.t=p.t.trim()||(x.preg&&p.c.trim()?x.preg:'');p.c=p.c.trim();if(!p.t&&!p.c&&!p.fotos.length){aviso('Escribe algo o agrega una foto primero.');return}
      if(ed)Object.assign(ed,p);else{const q={id:nid(),f:ahora().toISOString(),t:p.t,c:p.c,h:p.h,u:p.u,fotos:p.fotos};D.posts.push(q);D.borrador=null}
      if(p.h!=null&&!ed)D.animo[dia()]=p.h;listo=true;guarda();filtro='todo';o.cierra();dispatchEvent(new CustomEvent('doce:va',{detail:'blog'}));refrescaBlog();if(!ed){vista.scrollTo({top:0});son.logro();confeti(innerWidth/2,innerHeight*.4,70)}}
  })};

/* ---------- leer ---------- */
const lee=(id,de)=>{const p=D.posts.find(x=>x.id==id);if(!p)return;const[c,t]=tono(p),u=p.u!=null&&D.uvas[p.u];
  const o=pleno(`${cab('',`<button class="bt" data-l="comp" aria-label="Compartir">${I.comparte}</button><button class="bt" data-l="ed" aria-label="Editar">${I.editar}</button><button class="bt" data-l="bo" aria-label="Borrar">${I.basura}</button>`)}<div class="cuerpo lee"><p class="fec">${fechaL(p.f)} de ${new Date(p.f).getFullYear()}</p>${p.t?`<h1>${esc(p.t)}</h1>`:''}${p.h!=null?`<p class="hu">${cara(p.h,40)}<span>${ANIMO[p.h][0]}</span></p>`:''}${p.c?`<div class="tx">${esc(p.c)}</div>`:''}${(p.fotos||[]).map(f=>`<img class="gde" data-foto="${f}" alt="">`).join('')}${u?`<p class="deu">Sobre la uva ${p.u+1}: ${esc(u.t)}</p>`:''}</div>`,{color:c,tinta:t,de});
  o.e.addEventListener('click',async v=>{const b=v.target.closest('[data-l]');if(!b)return;const a=b.dataset.l;
    if(a=='ed'){o.cierra();escribe({id})}
    else if(a=='comp')comparte(await cartelPost(p),'mi-2027',b);
    else if(a=='bo'&&await pide({t:'¿Borrar esta entrada?',si:'Borrar'})){D.posts=D.posts.filter(x=>x.id!=id);guarda();o.cierra();refrescaBlog();aviso('Entrada borrada','Deshacer',()=>{D.posts.push(p);guarda();refrescaBlog()})}})};

const cartelPost=async p=>{const[k,x]=lienzo(),[c,t]=tono(p);x.fillStyle=c;x.fillRect(0,0,1080,1920);let y=170;const f=p.fotos?.[0]&&await foto.img(p.fotos[0]);
  if(f){const h=1060,e=Math.max(1080/f.naturalWidth,h/f.naturalHeight);x.save();x.beginPath();x.rect(0,0,1080,h);x.clip();x.drawImage(f,(1080-f.naturalWidth*e)/2,(h-f.naturalHeight*e)/2,f.naturalWidth*e,f.naturalHeight*e);x.restore();y=h+50}
  x.fillStyle=t;const tt=p.t||(p.c.length<140?p.c:''),cc=p.t||!tt?p.c:'';
  if(tt){const m=cabe(x,tt,920,cc?(f?300:640):(f?600:1400),{max:f?170:240});m.L.forEach((l,i)=>x.fillText(l,80,y+(i+.85)*m.s*m.le));y+=m.h+50}
  if(cc){x.font='500 46px Onest';const n=Math.floor((1760-y)/66);if(n>0)renglones(x,cc,920,n).forEach((l,i)=>x.fillText(l,80,y+46+i*66))}
  x.font='600 38px Onest';x.fillText(`${fechaL(p.f)} de ${new Date(p.f).getFullYear()}`,80,1840);if(p.h!=null){const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(cara(p.h,150).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'));try{await i.decode();x.drawImage(i,860,1740,150,150)}catch{}}return k};

export default{id:'blog',nombre:'Blog',color:COL.azul,
  monta(e){vista=e;e.innerHTML=`<div class="cont arr"><h1 class="tit">Mi blog</h1><button class="preguntita" data-b="preg"><span>Pregunta de hoy</span><b id="pq"></b></button><section id="hoy"></section><div id="feed"></div></div><button class="lapiz" data-b="nuevo" aria-label="Escribir una entrada">${I.editar}</button>`;
    e.addEventListener('click',v=>{const b=v.target.closest('[data-b]');if(!b)return;const d=b.dataset;
      if(d.b=='nuevo')escribe({},b);else if(d.b=='preg')escribe({preg:pregunta()},b);else if(d.b=='lee')lee(d.id,b);
      else if(d.b=='fil'){filtro=isNaN(d.f)?d.f:+d.f;refrescaBlog()}
      else if(d.b=='animo'){const n=+d.n,k=dia();if(D.animo[k]===n)delete D.animo[k];else{D.animo[k]=n;son.pop()}guarda();refrescaBlog()}})},
  entra(){$('#pq').textContent=pregunta();refrescaBlog()},sale(){}
};
