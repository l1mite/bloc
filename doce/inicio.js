// Portada: el racimo, la cuenta regresiva y las 12 metas
import{$,$$,esc,D,guarda,avance,ahora,INICIO,FIN,falta,dos,numDia,fechaL,MESES,COL,I,pleno,cab,pide,aviso,son,confeti,jugo,comparte,lienzo,renglones,quieto}from'./base.js';
import{racimo}from'./uvas.js';
import{escribe}from'./blog.js';
import{campanadas}from'./rituales.js';

const IDEAS={
  'Cuerpo':['Correr mis primeros 5 km','Dormir 7 horas entre semana','Entrenar 3 veces por semana','Hacerme un chequeo médico completo','Aprender a cocinar 12 platillos'],
  'Dinero':['Ahorrar 10% de lo que gane','Juntar mi fondo de emergencia','Terminar de pagar una deuda','Hacer mi primera inversión','Registrar mis gastos todo el año'],
  'Escuela y trabajo':['Titularme','Conseguir un mejor puesto','Terminar un curso y usarlo','Publicar un proyecto propio','Hablar en público sin leer'],
  'Mi gente':['Ver a mis abuelos cada mes','Una noche al mes sin celular con mi familia','Recuperar una amistad','Planear una sorpresa para alguien'],
  'Mundo':['Conocer una ciudad nueva','Subir un cerro para ver el amanecer','Hacer un viaje por carretera','Tramitar mi pasaporte'],
  'Yo':['Leer 12 libros','Aprender una canción completa','Hablar inglés con confianza','Escribir en mi blog cada semana','Ir a un concierto que me muera por ver']
};
let R,vista,reloj,dl;
const estado=()=>D.uvas.map(u=>({m:u?avance(u):0,ll:u?1:0}));
export const refresca=()=>{R?.pon(estado());lista();cuenta()};

const cuenta=()=>{const e=$('#cta');if(!e)return;const a=ahora();let h;
  if(a<INICIO){const f=falta();h=f.d?`<b>${f.d}</b><i>${f.d==1?'día':'días'}</i><b>${dos(f.h)}</b><i>h</i><b>${dos(f.m)}</b><i>min</i>`:`<b>${dos(f.h)}</b><i>h</i><b>${dos(f.m)}</b><i>min</i><b>${dos(f.x)}</b><i>s</i>`;h=`<p>Para comerte las uvas faltan</p><div>${h}</div>`}
  else if(a<FIN){const n=numDia();h=`<p>Hoy es el día</p><div><b>${n}</b><i>de 365</i></div><progress max="365" value="${n}" aria-label="Avance del año"></progress>`}
  else h=`<p>Tu 2027 ya quedó escrito</p><div><b>${D.uvas.filter(u=>u?.hecha).length}</b><i>uvas maduras</i></div>`;
  if(e.innerHTML!=h)e.innerHTML=h};

const lista=()=>{const e=$('#metas');if(!e)return;const n=D.uvas.filter(Boolean).length,h=D.uvas.filter(u=>u?.hecha).length,cerca=ahora()<new Date(2027,0,2)&&falta().s<864e2;
  e.innerHTML=`${cerca?`<button class="gr am ancho" data-i="camp">Entrar a las 12 campanadas ${I.sigue}</button>`:''}
  <div class="fila"><h2>${n?(h?`${h} de ${n} maduras`:'Tus 12 uvas'):'Una uva, una meta'}</h2>${n?`<button class="bt" data-i="cartel" aria-label="Compartir mis metas">${I.comparte}</button>`:''}</div>
  ${n?'':'<p class="intro">Elige 12 metas para tu 2027. Toca una uva y escribe la primera. Conforme avances, la uva se pone dorada.</p>'}
  <ol class="metas">${D.uvas.map((u,i)=>u?`<li><button data-i="uva" data-n="${i}" class="${u.hecha?'lista':''}"><span class="bola" style="--p:${Math.round(avance(u)*100)}%">${u.hecha?I.ok:i+1}</span><span class="mt"><b>${esc(u.t)}</b>${u.hecha?`<small>Madura desde el ${fechaL(u.hecha)}</small>`:u.paso||u.mes?`<small>${[u.paso&&'Primer paso: '+esc(u.paso),u.mes&&'para '+MESES[u.mes-1]].filter(Boolean).join(' · ')}</small>`:''}</span></button></li>`:'').join('')}</ol>
  ${n<12?`<button class="hueco" data-i="uva" data-n="${D.uvas.findIndex(u=>!u)}">${I.mas}<span>${n?`Te ${12-n==1?'falta 1 uva':`faltan ${12-n} uvas`}`:'Escribir mi primera uva'}</span></button>`:''}`};

/* ---------- editar una uva ---------- */
export const uva=(i,de)=>{const nueva=!D.uvas[i],u=D.uvas[i]?structuredClone(D.uvas[i]):{t:'',porque:'',paso:'',mes:0,pasos:[],hecha:null};let ida=false;
  const guardaU=()=>{if(ida)return;u.t=u.t.trim();if(u.t){D.uvas[i]=u;guarda();refresca();if(nueva){R?.brilla(i);son.pop()}}else if(!nueva&&!u.t)aviso('La meta quedó vacía, así que dejé la anterior.')};
  const o=pleno(`${cab('Uva '+(i+1),nueva?'':`<button class="bt" id="ub" aria-label="Quitar esta uva">${I.basura}</button>`)}<div class="cuerpo uvae">
    <textarea id="ut" class="gigante" rows="1" maxlength="90" placeholder="En 2027 voy a…" aria-label="Tu meta">${esc(u.t)}</textarea>
    <div id="uid" ${u.t?'hidden':''}><div class="chips" role="tablist">${Object.keys(IDEAS).map((k,n)=>`<button class="ch${n?'':' si'}" data-k="${esc(k)}">${esc(k)}</button>`).join('')}</div><div id="uil"></div></div>
    <div class="campo"><label for="up">Por qué la quiero</label><textarea id="up" rows="2" maxlength="300" placeholder="Para acordarme cuando me dé flojera">${esc(u.porque)}</textarea></div>
    <div class="campo"><label for="upp">El primer paso, chiquito</label><input id="upp" maxlength="80" value="${esc(u.paso)}" placeholder="Algo que pueda hacer esta semana" autocomplete="off"></div>
    <div class="campo"><span class="lb" id="lm">Para cuándo</span><div class="meses" role="group" aria-labelledby="lm">${MESES.map((m,n)=>`<button data-m="${n+1}" aria-label="${m}" aria-pressed="${u.mes==n+1}">${m.slice(0,3)}</button>`).join('')}</div></div>
    <div class="campo"><span class="lb">Pasos para que madure</span><ul id="pasos"></ul><form id="pf"><input id="pn" maxlength="80" placeholder="Agregar un paso" aria-label="Agregar un paso" autocomplete="off" enterkeyhint="done"><button class="bt" aria-label="Agregar">${I.mas}</button></form></div>
    <button class="gr am ancho alto" id="uok"></button><button class="gr cl ancho" id="ue">Escribir en el blog sobre esto</button></div>`,{color:COL.lima,tinta:COL.noche,de,cierra:guardaU});
  const e=o.e,ta=$('#ut',e),crece=()=>{ta.style.height='auto';ta.style.height=ta.scrollHeight+'px'};
  const pasos=()=>{$('#pasos',e).innerHTML=u.pasos.map((p,n)=>`<li class="${p.h?'h':''}"><button data-p="${n}" aria-pressed="${!!p.h}"><i>${p.h?I.ok:''}</i><span>${esc(p.t)}</span></button><button class="qt" data-q="${n}" aria-label="Quitar paso">${I.x}</button></li>`).join('')};
  const boton=()=>{$('#uok',e).innerHTML=u.hecha?'Todavía no, regresarla a verde':`¡La cumplí! ${I.ok}`;$('#uok',e).classList.toggle('no',!!u.hecha);const v=!u.t.trim();$('#uok',e).hidden=v;$('#ue',e).hidden=v};
  const ideas=k=>{$('#uil',e).innerHTML=IDEAS[k].map(t=>`<button class="idea" data-t="${esc(t)}">${esc(t)}</button>`).join('');$$('.ch',e).forEach(b=>b.classList.toggle('si',b.dataset.k==k))};
  ideas('Cuerpo');pasos();boton();crece();document.fonts.ready.then(crece);if(nueva&&!quieto)setTimeout(()=>ta.focus({preventScroll:true}),350);
  ta.oninput=()=>{ta.value=ta.value.replace(/\n/g,' ');u.t=ta.value;crece();boton();$('#uid',e).hidden=!!u.t};
  $('#up',e).oninput=v=>u.porque=v.target.value;$('#upp',e).oninput=v=>u.paso=v.target.value;
  $('#pf',e).onsubmit=v=>{v.preventDefault();const n=$('#pn',e),t=n.value.trim();if(!t)return;u.pasos.push({t,h:0});n.value='';son.tic();pasos()};
  e.addEventListener('click',async v=>{const b=v.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.k)ideas(d.k);else if(d.t){ta.value=u.t=d.t;ta.oninput();son.pop()}
    else if(d.m){u.mes=u.mes==d.m?0:+d.m;$$('.meses button',e).forEach(x=>x.setAttribute('aria-pressed',x.dataset.m==u.mes))}
    else if(d.p!=null&&b.dataset.p){const p=u.pasos[d.p];p.h=p.h?0:1;p.h?son.pop():son.tic();pasos()}
    else if(d.q){u.pasos.splice(d.q,1);pasos()}
    else if(b.id=='uok'){if(u.hecha){u.hecha=null;boton()}else{u.hecha=ahora().toISOString();o.cierra();logro(i)}}
    else if(b.id=='ue'){o.cierra();escribe({u:i})}
    else if(b.id=='ub'){if(await pide({t:'¿Quitar esta uva?',p:'La meta se borra del racimo. Lo que escribiste en el blog se queda.',si:'Quitar'})){const v=D.uvas[i];ida=true;D.uvas[i]=null;guarda();o.cierra();refresca();aviso('Uva quitada','Deshacer',()=>{D.uvas[i]=v;guarda();refresca()})}}
  })};

const logro=i=>{vista.scrollTo({top:0,behavior:quieto?'auto':'smooth'});setTimeout(()=>{const c=$('#rac').getBoundingClientRect(),p=R.truena(i);jugo(c.left+p.x,c.top+p.y,p.r);son.pop();son.logro();confeti(c.left+p.x,c.top+p.y,120);
  setTimeout(()=>{const o=pleno(`${cab('')}<div class="logro"><p>Uva ${i+1}, madura</p><h1>${esc(D.uvas[i].t)}</h1><button class="gr am" id="lb">Contar cómo lo logré</button><button class="gr cl" id="lc">Compartir</button></div>`,{color:COL.rosa});confeti(innerWidth/2,innerHeight*.35,140);
    $('#lb',o.e).onclick=()=>{o.cierra();escribe({u:i,t:'¡Lo logré!',h:0})};$('#lc',o.e).onclick=v=>comparte(cartelLogro(i),'uva-madura',v.currentTarget)},1300)},quieto?0:450)};

const cartelLogro=i=>{const[k,x]=lienzo();x.fillStyle=COL.rosa;x.fillRect(0,0,1080,1920);const f=R.foto(),h=1080*f.height/f.width;x.drawImage(f,0,0,1080,h);x.fillStyle=COL.noche;x.fillRect(0,1290,1080,630);x.fillStyle=COL.amarillo;x.font='600 40px Onest';x.fillText('Uva madura en 2027',80,1390);x.fillStyle='#fff';let s=130,L;do{x.font=`${s}px Bagel`;L=renglones(x,D.uvas[i].t,920);s-=6}while(L.length*s>400&&s>40);L.forEach((l,n)=>x.fillText(l,80,1400+(n+1)*s));return k};
export const cartelMetas=()=>{const[k,x]=lienzo();x.fillStyle=COL.rosa;x.fillRect(0,0,1080,1920);const f=R.foto(),h=1080*f.height/f.width;x.drawImage(f,0,-40,1080,h);const L=D.uvas.map((u,i)=>u&&[i+1,u.t,u.hecha]).filter(Boolean);
  const y0=Math.min(h-60,1230);x.fillStyle=COL.noche;x.beginPath();x.moveTo(0,y0);x.lineTo(1080,y0);x.lineTo(1080,1920);x.lineTo(0,1920);x.fill();const al=(1880-y0-60)/Math.max(L.length,6),s=Math.min(58,al*.72);
  L.forEach(([n,t,ok],i)=>{const y=y0+60+al*(i+.5);x.fillStyle=ok?COL.amarillo:COL.lima;x.beginPath();x.arc(96,y,s*.62,0,7);x.fill();x.fillStyle=COL.noche;x.textAlign='center';x.font=`${s*.72}px Bagel`;x.fillText(n,96,y+s*.26);x.textAlign='left';x.fillStyle='#fff';x.font=`600 ${s}px Onest`;x.fillText(renglones(x,t,860,1)[0],165,y+s*.35)});return k};

/* ---------- la sección ---------- */
export default{id:'uvas',nombre:'Uvas',color:COL.rosa,
  monta(e){vista=e;e.innerHTML=`<div class="rac"><canvas id="rac" aria-hidden="true"></canvas><div id="nums"></div></div><h1 class="oc">Doce: tus metas de 2027</h1><div id="cta" class="cta" role="timer"></div><div id="metas" class="cont"></div>`;
    const cv=$('#rac',e);R=racimo(cv);$('#nums',e).innerHTML=D.uvas.map((_,i)=>`<button data-i="uva" data-n="${i}"><b>${i+1}</b></button>`).join('');
    const bs=$$('#nums button',e);if(!R.vivo)e.classList.add('plano');
    bs.forEach((b,i)=>b.setAttribute('aria-label',`Uva ${i+1}`));
    // el dibujo recibe el dedo: arrastrar mueve el racimo, tocar abre la uva
    let p0;const rac=$('.rac',e);rac.addEventListener('pointerdown',v=>{p0=[v.clientX,v.clientY];son.abre()});
    rac.addEventListener('click',v=>{if(!p0||Math.hypot(v.clientX-p0[0],v.clientY-p0[1])>9)return;if(v.target.closest('[data-i]'))return;const r=cv.getBoundingClientRect(),i=R.cual(v.clientX-r.left,v.clientY-r.top);if(i>=0){R.brilla(i);son.tic();uva(i,bs[i])}});
    e.addEventListener('click',v=>{const b=v.target.closest('[data-i]');if(!b)return;const a=b.dataset.i;if(a=='uva')uva(+b.dataset.n,b);else if(a=='camp')campanadas(b);else if(a=='cartel')comparte(cartelMetas(),'mis-12-uvas-2027',b)});
    dl=P=>P.forEach((p,i)=>{const b=bs[i];b.style.transform=`translate(${p.x-p.r}px,${p.y-p.r}px)`;b.style.width=b.style.height=p.r*2+'px';b.firstChild.style.opacity=p.r>8?1:0});
    refresca();R.pon(estado());R.salta();addEventListener('resize',()=>{if(!e.hidden)R.mide()})},
  entra(){refresca();R.corre(dl);clearInterval(reloj);reloj=setInterval(cuenta,1000)},
  sale(){R.para();clearInterval(reloj)},
  pausa(){R.para()},sigue(){R.corre(dl)},inclina(x,y){R.inclina(x,y)}
};
