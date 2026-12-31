// Rituales de Año Nuevo: campanadas, quema, palabra, bingo, entra y sale, cápsula
import{$,$$,esc,D,guarda,ahora,INICIO,ABRE,falta,dos,fechaL,COL,I,pleno,cab,pide,aviso,son,confeti,jugo,brasa,cuete,comparte,lienzo,renglones,cabe,quieto}from'./base.js';
import{racimo}from'./uvas.js';
import{escribe}from'./blog.js';

/* ---------- 12 campanadas ---------- */
export const campanadas=de=>{let R,rl,vivo=true,corriendo=false,luz=null,ts=[];const antes=ahora()<INICIO;
  const o=pleno(`${cab('Las 12 campanadas')}<div class="camp"><canvas id="cr" aria-hidden="true"></canvas><div id="ci"></div></div>`,{color:COL.noche,de,clase:'cam',cierra:()=>{vivo=false;clearInterval(rl);ts.forEach(clearTimeout);R.fin();luz?.release?.().catch(()=>{})}});
  const e=o.e,ci=$('#ci',e);R=racimo($('#cr',e),{color:COL.noche,tinta:COL.rosa});R.pon(D.uvas.map(u=>({m:u?.hecha?1:0,ll:1})));R.salta();R.corre();son.abre();
  const pide_=async()=>{try{luz=await navigator.wakeLock?.request('screen')}catch{}};pide_();
  const espera=()=>{const f=falta();ci.innerHTML=`<p>${antes?'Deja esta pantalla abierta. Arranca sola a las 12.':'El 2027 ya empezó, pero puedes repetirlas cuando quieras.'}</p>${antes?`<div class="reloj" role="timer">${f.d?f.d+'d ':''}${dos(f.h)}:${dos(f.m)}:${dos(f.x)}</div>`:''}<button class="gr am" id="cq">${antes?'Ensayar ahora':'Tocar las campanadas'}</button>`;$('#cq',e).onclick=()=>toca()};
  espera();rl=setInterval(()=>{if(corriendo||!antes)return;const f=falta();if(f.s<=0)return toca(true);const r=$('.reloj',e);if(r)r.textContent=`${f.d?f.d+'d ':''}${dos(f.h)}:${dos(f.m)}:${dos(f.x)}`},200);
  const toca=(real=false)=>{if(corriendo)return;corriendo=true;let n=0;for(let i=0;i<12;i++)R.fuera(i,false);
    const da=()=>{if(!vivo)return;if(n==12)return fin(real);const i=n++,u=D.uvas[i],c=$('#cr',e).getBoundingClientRect();son.campana();R.brilla(i);
      ci.innerHTML=`<div class="golpe"><b>${n}</b><span>${u?esc(u.t):'Pide un deseo'}</span></div>`;
      ts.push(setTimeout(()=>{const p=R.truena(i);R.fuera(i,true);ts.push(setTimeout(()=>R.fuera(i,true),700));jugo(c.left+p.x,c.top+p.y,p.r);son.pop()},900));ts.push(setTimeout(da,2700))};
    ci.innerHTML='<div class="golpe"><span>Uvas en mano</span></div>';ts.push(setTimeout(da,real?0:1300))};
  const fin=real=>{if(real){D.comidas=ahora().toISOString();guarda()}ci.innerHTML=`<div class="feliz"><h1>${real||!antes?'¡Feliz 2027!':'¡Ensayo listo!'}</h1><button class="gr am" id="cb">${real||!antes?'Escribir mi primera entrada':'Volver a la cuenta'}</button></div>`;for(let i=0;i<12;i++)R.fuera(i,false);
    for(let i=0;i<(real||!antes?16:7);i++)ts.push(setTimeout(()=>{cuete();son.cuete()},i*430));confeti(innerWidth/2,innerHeight*.4,140);
    $('#cb',e).onclick=()=>{if(real||!antes){o.cierra();escribe({t:'Mi primera entrada de 2027'})}else{corriendo=false;espera()}}}};

/* ---------- quemar lo viejo ---------- */
const quema=de=>{const o=pleno(`${cab('Quema tu 2026')}<div class="quema"><div class="papel" id="qp"><textarea id="qt" maxlength="260" placeholder="Lo que ya no me llevo al 2027…" aria-label="Lo que quieres dejar atrás"></textarea><canvas id="qc" hidden></canvas></div><p id="qx">Escríbelo y préndele fuego. No se guarda en ningún lado.</p><button class="gr am ancho" id="qq">Prender fuego</button></div>`,{color:COL.rojo,de}),e=o.e,t=$('#qt',e);setTimeout(()=>t.focus({preventScroll:true}),350);
  $('#qq',e).onclick=()=>{const b=$('#qq',e);if(b.dataset.otra){b.dataset.otra='';b.textContent='Prender fuego';$('#qc',e).hidden=true;t.hidden=false;t.value='';t.focus();$('#qx',e).textContent='Escríbelo y préndele fuego. No se guarda en ningún lado.';return}
    if(!t.value.trim()){aviso('Escribe primero lo que quieres soltar.');return}
    const W=300,H=Math.round(300*t.offsetHeight/t.offsetWidth),c=$('#qc',e),x=(c.width=W,c.height=H,c.getContext('2d',{willReadFrequently:true}));t.blur();
    x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle=COL.noche;const m=cabe(x,t.value,W-44,H-44,{max:30,min:9,f:'Caveat',le:1.15});m.L.forEach((l,i)=>x.fillText(l,22,22+(i+.85)*m.s*1.15));
    const im=x.getImageData(0,0,W,H),or=new Uint8ClampedArray(im.data),N=new Float32Array(W*H),g=[];for(let k=0;k<3;k++){const w=9<<k;g.push({w,v:Float32Array.from({length:(w+2)*(w*2+2)},Math.random)})}
    for(let y=0;y<H;y++)for(let q=0;q<W;q++){let s=0,a=.5;for(const{w,v}of g){const fx=q/W*w,fy=y/W*w,i=fx|0,j=fy|0,u=fx-i,z=fy-j,p=j*(w+2)+i,su=u*u*(3-2*u),sz=z*z*(3-2*z);s+=a*((v[p]*(1-su)+v[p+1]*su)*(1-sz)+(v[p+w+2]*(1-su)+v[p+w+3]*su)*sz);a/=2}N[y*W+q]=s*.42+(1-y/H)*.62}
    t.hidden=true;c.hidden=false;b.disabled=true;son.fuego();const t0=performance.now(),dur=quieto?600:3600;
    const f=n=>{if(o.cerrado)return;const k=(n-t0)/dur*1.12,d=im.data,r=c.getBoundingClientRect();
      for(let i=0,j=0;i<N.length;i++,j+=4){const z=N[i]-k;if(z<0){d[j+3]=0;continue}d[j+3]=255;if(z<.018){d[j]=255;d[j+1]=230;d[j+2]=120}else if(z<.045){d[j]=255;d[j+1]=120-(z-.018)*2600;d[j+2]=10}else if(z<.13){const q=(z-.045)/.085;d[j]=40+(or[j]-40)*q*q;d[j+1]=18+(or[j+1]-18)*q*q;d[j+2]=12+(or[j+2]-12)*q*q}else{d[j]=or[j];d[j+1]=or[j+1];d[j+2]=or[j+2]}}
      x.putImageData(im,0,0);for(let i=0;i<4;i++)brasa(r.left+Math.random()*r.width,r.top+r.height*(1-Math.min(1,k*1.15))+Math.random()*30);
      if(k<1.1)requestAnimationFrame(f);else{t.value='';c.width=1;D.quemadas++;guarda();b.disabled=false;b.dataset.otra=1;b.textContent='Quemar otra cosa';$('#qx',e).textContent=D.quemadas==1?'Listo. Eso se quedó en 2026.':`Listo. Llevas ${D.quemadas} cosas que ya no cargas.`;pintaR()}};requestAnimationFrame(f)}};

/* ---------- palabra del año ---------- */
const PAL=['Libre','Constancia','Valentía','Calma','Crecer','Enfoque','Disfrutar','Confianza','Soltar','Raíces','Aventura','Presente','Disciplina','Brillar','Sencillo','Empezar','Fuerza','Equilibrio','Atreverme','Paciencia','Abundancia','Curiosidad','Descanso','Terminar','Conectar','Ligereza','Hogar','Foco','Gratitud','Volar'];
const PC=[['#ffd60a','#f5197a','#2a0620'],['#f5197a','#ffd60a','#ffffff'],['#2438f5','#a6f01e','#ffffff'],['#a6f01e','#2438f5','#2a0620'],['#2a0620','#f5197a','#ffd60a']];
export const cartelPalabra=(t=D.palabra.t||'Libre',e=D.palabra.e)=>{const[k,x]=lienzo(),[a,b,c]=PC[e%5],m=e%3;x.fillStyle=a;x.fillRect(0,0,1080,1920);t=t.toLowerCase();t=t[0].toUpperCase()+t.slice(1);x.font='100px Bagel';const an=x.measureText(t).width,s=Math.min(100*980/an,620);
  if(m==0){const q=s*.8,n=Math.ceil(1920/q)+1,z=Math.floor(n/2)-1;x.font=`${s}px Bagel`;x.textAlign='center';for(let i=0;i<n;i++){x.fillStyle=i==z?c:b;x.globalAlpha=1;x.fillText(t,540,(i+.72)*q)}}
  else if(m==1){const L=[...t],col=L.length>6?2:1,fi=Math.ceil(L.length/col),al=1560/fi,f=Math.min(al*1.18,col==2?620:980);x.font=`${f}px Bagel`;x.textAlign='center';L.forEach((l,i)=>{const q=Math.floor(i/col),r=i%col;x.save();x.translate(col==2?310+r*460:540,150+al*(q+.5));x.rotate(((i*37)%5-2)*.045);x.fillStyle=i%2?c:b;x.fillText(l,0,f*.34);x.restore()})}
  else{const[k2,y]=lienzo(1080,Math.ceil(s*1.1));y.font=`${s}px Bagel`;y.textAlign='center';const q=s*.86,n=Math.ceil(1920/q)+2;for(let i=-1;i<n;i++){y.clearRect(0,0,1080,k2.height);y.fillStyle=i==Math.floor(n/2)-1?c:b;y.fillText(t,540,s*.82);for(let j=0;j<1080;j+=4)x.drawImage(k2,j,0,4,k2.height,j,i*q+Math.sin(j/1080*6.283+i*.35)*70,4.5,k2.height)}}
  x.font='600 36px Onest';const w=x.measureText('Mi palabra de 2027').width+64;x.fillStyle=COL.noche;x.beginPath();x.roundRect(540-w/2,1770,w,76,38);x.fill();x.fillStyle='#fff';x.textAlign='center';x.fillText('Mi palabra de 2027',540,1820);return k};
const palabra=de=>{const o=pleno(`${cab('Tu palabra',`<button class="bt" id="wc" aria-label="Compartir">${I.comparte}</button>`)}<div class="pala"><div id="wp" role="img" aria-label="Cartel con tu palabra"></div><form id="wf"><input id="wi" maxlength="14" value="${esc(D.palabra.t)}" placeholder="Escribe tu palabra" aria-label="Tu palabra de 2027" autocomplete="off" enterkeyhint="done"></form><div class="dosb"><button class="gr cl" id="wd">${I.dado} Sorpréndeme</button><button class="gr am" id="we">Otro estilo</button></div></div>`,{color:COL.noche,de,cierra:()=>{guarda();pintaR()}}),e=o.e;
  const p=()=>{const k=cartelPalabra(D.palabra.t||'Libre');$('#wp',e).replaceChildren(k)};p();let g=0;
  $('#wi',e).oninput=v=>{D.palabra.t=v.target.value.trim();p()};$('#wf',e).onsubmit=v=>{v.preventDefault();$('#wi',e).blur();guarda();confeti()};$('#we',e).onclick=()=>{D.palabra.e=(D.palabra.e+1)%15;son.tic();guarda();p()};
  $('#wd',e).onclick=()=>{if(g)return;let n=0;const s=()=>{D.palabra.t=PAL[Math.floor(Math.random()*PAL.length)];$('#wi',e).value=D.palabra.t;p();son.tic();if(++n<(quieto?1:14))g=setTimeout(s,50+n*n*1.7);else{g=0;son.pop();guarda();confeti(innerWidth/2,innerHeight*.4,60)}};s()};
  $('#wc',e).onclick=v=>comparte(cartelPalabra(),'mi-palabra-2027',v.currentTarget)};

/* ---------- bingo ---------- */
const BI=['Ver un amanecer','Decir que no sin culpa','Viaje improvisado','Leer un libro completo','Un día sin redes','Cocinar algo difícil','Bailar en público','Hacer un amigo nuevo','Ahorrar 3 meses seguidos','Correr 5 km','Ir a un concierto','Pedir ayuda','Aprender un truco','Escribir una carta','Conocer otra ciudad','Terminar un pendiente viejo','Tomar foto a mis papás','Dormir temprano 7 días','Regalar algo sin motivo','Plantar algo','Probar comida nueva','Ganar una apuesta','Nadar en el mar','Hablar con un desconocido','Ordenar mi cuarto a fondo','Llorar de risa','Aprender una receta de la abuela','Ver una peli clásica','Ir al cine sin compañía','Subir un cerro','Donar ropa','Cantar en karaoke'];
const LIN=[...Array(5).keys()].flatMap(i=>[[0,1,2,3,4].map(j=>i*5+j),[0,1,2,3,4].map(j=>j*5+i)]).concat([[0,6,12,18,24],[4,8,12,16,20]]);
export const lineas=()=>D.bingo?LIN.filter(l=>l.every(i=>D.bingo[i].h)):[];
const mezcla=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cartelBingo=()=>{const[k,x]=lienzo();x.fillStyle=COL.lima;x.fillRect(0,0,1080,1920);x.fillStyle=COL.noche;x.textAlign='center';const m=cabe(x,'Bingo 2027',980,300,{max:260});x.fillText('Bingo 2027',540,360);const s=192,x0=60,y0=500;D.bingo.forEach((c,i)=>{const a=x0+(i%5)*s,b=y0+Math.floor(i/5)*s;x.fillStyle=c.h?COL.rosa:'#fff';x.beginPath();x.roundRect(a+6,b+6,s-12,s-12,26);x.fill();x.fillStyle=c.h?'#fff':COL.noche;const q=cabe(x,c.t,s-36,s-36,{max:34,min:18,f:'Onest',peso:'700',le:1.12});q.L.forEach((l,n)=>x.fillText(l,a+s/2,b+s/2-q.h/2+(n+.8)*q.s*1.12))});x.fillStyle=COL.noche;x.font='600 48px Onest';const h=D.bingo.filter(c=>c.h).length;x.fillText(`${h} de 25 casillas · ${lineas().length} ${lineas().length==1?'línea':'líneas'}`,540,1620);return k};
const bingo=de=>{if(!D.bingo){const m=mezcla(BI);D.bingo=Array.from({length:25},(_,i)=>i==12?{t:'Sobreviví al 2026',h:1,m:1}:{t:m[i],h:0});guarda()}let ed=false;
  const o=pleno(`${cab('Bingo',`<button class="bt" id="bc" aria-label="Compartir">${I.comparte}</button>`)}<div class="cuerpo bin"><h1 id="bh"></h1><div id="bg"></div><p id="bp"></p><div class="dosb"><button class="gr cl" id="br">${I.dado} Revolver</button><button class="gr" id="be"></button></div></div>`,{color:COL.lima,tinta:COL.noche,de,cierra:()=>pintaR()}),e=o.e;
  const p=()=>{const l=lineas(),en=new Set(l.flat());$('#bg',e).innerHTML=D.bingo.map((c,i)=>`<button data-n="${i}" class="${c.h?'h':''}${en.has(i)?' ln':''}" aria-pressed="${!!c.h}">${esc(c.t)}</button>`).join('');$('#bg',e).className=ed?'ed':'';$('#bh',e).textContent=l.length?(l.length==1?'¡Línea!':`${l.length} líneas`):'Cinco en línea';$('#be',e).textContent=ed?'Listo':'Editar casillas';$('#bp',e).textContent=ed?'Toca una casilla para cambiarle el texto.':'Toca una casilla cuando te pase.'};p();
  $('#bg',e).onclick=async v=>{const b=v.target.closest('[data-n]');if(!b)return;const c=D.bingo[b.dataset.n];if(ed){const t=await pide({t:'Cambiar casilla',valor:c.t,max:32});if(t){c.t=t;c.m=1;guarda();p()}return}
    const a=lineas().length,r=b.getBoundingClientRect();c.h=c.h?0:1;guarda();p();if(c.h){jugo(r.left+r.width/2,r.top+r.height/2,30,[COL.rosa,'#fff',COL.amarillo]);son.pop();if(lineas().length>a){son.logro();confeti(innerWidth/2,innerHeight*.45,150)}}else son.tic()};
  $('#be',e).onclick=()=>{ed=!ed;p()};$('#br',e).onclick=()=>{const us=new Set(D.bingo.filter(c=>c.h||c.m).map(c=>c.t)),L=mezcla(BI.filter(t=>!us.has(t)));D.bingo.forEach(c=>{if(!c.h&&!c.m)c.t=L.pop()||c.t});guarda();son.pop();p();aviso('Cambié solo las casillas que no has marcado ni editado.')};
  $('#bc',e).onclick=v=>comparte(cartelBingo(),'mi-bingo-2027',v.currentTarget)};

/* ---------- entra y sale ---------- */
const cartelLista=()=>{const[k,x]=lienzo();[['entra','Entra',COL.azul,'#fff',COL.lima],['sale','Sale',COL.noche,'#fff',COL.rosa]].forEach(([q,t,c,a,b],n)=>{const y=n*960;x.fillStyle=c;x.fillRect(0,y,1080,960);x.fillStyle=b;x.font='210px Bagel';x.fillText(t,70,y+(n?230:270));const L=D.lista[q].slice(0,9),s=Math.min(56,560/Math.max(L.length,1)*.7);x.fillStyle=a;x.font=`600 ${s}px Onest`;L.forEach((l,i)=>x.fillText(renglones(x,l,930,1)[0],76,y+(n?330:370)+i*Math.min(92,560/L.length)+20))});return k};
const entraSale=de=>{const o=pleno(`${cab('Entra y sale',`<button class="bt" id="lc" aria-label="Compartir">${I.comparte}</button>`)}<div class="es">${[['entra','Entra','Lo que sí va en 2027'],['sale','Sale','Lo que ya no']].map(([k,t,p])=>`<section class="${k}"><h1>${t}</h1><ul id="l${k}"></ul><form data-l="${k}"><input maxlength="50" placeholder="${p}" aria-label="${p}" autocomplete="off" enterkeyhint="done"><button class="bt" aria-label="Agregar">${I.mas}</button></form></section>`).join('')}</div>`,{color:COL.azul,de,clase:'raso',cierra:()=>pintaR()}),e=o.e;
  const p=()=>['entra','sale'].forEach(k=>$('#l'+k,e).innerHTML=D.lista[k].map((t,i)=>`<li><span>${esc(t)}</span><button class="qt" data-k="${k}" data-n="${i}" aria-label="Quitar">${I.x}</button></li>`).join(''));p();
  $$('form',e).forEach(f=>f.onsubmit=v=>{v.preventDefault();const i=$('input',f),t=i.value.trim();if(!t)return;D.lista[f.dataset.l].push(t);i.value='';guarda();son[f.dataset.l=='entra'?'pop':'tic']();p()});
  e.addEventListener('click',v=>{const b=v.target.closest('[data-n]');if(b){D.lista[b.dataset.k].splice(b.dataset.n,1);guarda();p()}});
  $('#lc',e).onclick=v=>{if(!D.lista.entra.length&&!D.lista.sale.length)return aviso('Agrega algo primero.');comparte(cartelLista(),'entra-y-sale-2027',v.currentTarget)}};

/* ---------- cápsula del tiempo ---------- */
const capsula=de=>{const c=D.capsula,abre=ahora()>=ABRE;
  if(!c){const o=pleno(`${cab('Cápsula del tiempo')}<div class="cap"><div class="carta"><p>Para mí, el 31 de diciembre de 2027:</p><textarea id="kt" maxlength="6000" placeholder="Hoy termina el 2026 y me siento…" aria-label="Tu carta">${esc(D.carta||'')}</textarea></div><button class="sello" id="ks"><i></i><span>Mantén presionado para sellar</span></button></div>`,{color:COL.teal,de}),e=o.e,t=$('#kt',e),b=$('#ks',e);t.oninput=()=>{D.carta=t.value;guarda()};let r=0,p=0,u;
    const f=n=>{if(!r)return;p+=(n-u)/1400;u=n;b.style.setProperty('--p',Math.min(1,p));if(p>=1){r=0;D.capsula={t:t.value.trim(),f:ahora().toISOString()};D.carta='';guarda();son.sello();o.cierra();capsula();confeti(innerWidth/2,innerHeight*.5,90,[COL.rojo,COL.amarillo,'#fff']);pintaR();return}requestAnimationFrame(f)};
    const ini=()=>{if(r)return;if(!t.value.trim())return aviso('La carta está vacía.');r=1;u=performance.now();requestAnimationFrame(f)},sue=()=>{r=0;p=0;b.style.setProperty('--p',0)};
    b.onpointerdown=v=>{v.preventDefault();t.blur();ini()};b.onpointerup=b.onpointerleave=b.onpointercancel=sue;b.onkeydown=v=>{if((v.key=='Enter'||v.key==' ')&&!v.repeat){v.preventDefault();ini()}};b.onkeyup=sue;b.oncontextmenu=v=>v.preventDefault();return}
  if(abre){pleno(`${cab('Tu carta')}<div class="cap"><div class="carta ab"><p>La escribiste el ${fechaL(c.f)} de ${new Date(c.f).getFullYear()}:</p><div>${esc(c.t)}</div></div></div>`,{color:COL.teal,de});confeti();return}
  const f=falta(ABRE),o=pleno(`${cab('Cápsula del tiempo')}<div class="cap cerrada"><div class="sobre" role="img" aria-label="Sobre sellado"><i></i><b>12</b></div><h1>Faltan ${f.d+(f.h||f.m?1:0)} días</h1><p>La sellaste el ${fechaL(c.f)}. Se abre el 31 de diciembre de 2027, y ni tú puedes asomarte antes.</p><button class="gr cl" id="kr">Romper la carta</button></div>`,{color:COL.teal,de});
  $('#kr',o.e).onclick=async()=>{if(await pide({t:'¿Romper la carta?',p:'Se borra para siempre y no la vas a poder leer.',si:'Romper'})){D.capsula=null;guarda();o.cierra();pintaR()}}};

/* ---------- la sección ---------- */
const DIB={
  camp:`<svg viewBox="0 0 200 200"><path d="M100 18a12 12 0 0 1 12 12c28 8 38 32 40 62 2 26 6 38 22 50H26c16-12 20-24 22-50 2-30 12-54 40-62a12 12 0 0 1 12-12z" fill="#ffd60a"/><path d="M112 30c28 8 38 32 40 62 2 26 6 38 22 50h-46c12-34 8-86-16-112z" fill="#ff9d0a"/><path d="M66 60c4-8 9-12 16-14" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="18" y="138" width="164" height="18" rx="9" fill="#fff"/><circle cx="100" cy="168" r="16" fill="#f5197a"/></svg>`,
  quema:`<svg viewBox="0 0 200 200"><path d="M104 8c8 40 62 62 62 118a66 66 0 0 1-132 0c0-30 16-46 26-60 4 18 12 26 22 28C96 70 88 38 104 8z" fill="#ffd60a"/><path d="M104 84c4 24 32 34 32 64a36 36 0 0 1-72 0c0-18 10-26 16-34 2 10 6 14 12 14 8-12 6-28 12-44z" fill="#fff"/></svg>`,
  capsula:`<svg viewBox="0 0 200 200"><rect x="16" y="48" width="168" height="116" rx="14" fill="#fff"/><path d="M16 62l84 62 84-62V56a8 8 0 0 0-8-8H24a8 8 0 0 0-8 8z" fill="#c9f3ec"/><path d="M100 88l9 8 12-2 3 12 11 5-5 11 5 11-11 5-3 12-12-2-9 8-9-8-12 2-3-12-11-5 5-11-5-11 11-5 3-12 12 2z" fill="#f2381a"/><circle cx="100" cy="122" r="17" fill="none" stroke="#a81d07" stroke-width="5"/></svg>`
};
const pintaR=()=>{const e=$('#rits');if(!e)return;const w=D.palabra.t,l=lineas().length,b=D.bingo?.filter(c=>c.h).length||0,L=D.lista;
  e.innerHTML=[
    ['camp',COL.noche,'#fff','Las 12 campanadas',ahora()<INICIO?'Una uva por campanada, con tus metas en pantalla':'Vuelve a tocarlas cuando quieras',DIB.camp],
    ['quema','#ff8a1f',COL.noche,'Quema tu 2026',D.quemadas?`${D.quemadas} ${D.quemadas==1?'cosa que ya no cargas':'cosas que ya no cargas'}`:'Escribe lo que sueltas y préndele fuego',DIB.quema],
    ['palabra',COL.amarillo,COL.rosa,w?w:'Tu palabra',w?'Tu palabra de 2027':'Una sola, para todo el año',`<div class="rep">${'<i>'+esc(w||'Libre')+'</i>'}${('<i>'+esc(w||'Libre')+'</i>').repeat(4)}</div>`],
    ['bingo',COL.lima,COL.noche,'Bingo 2027',b>1||l?`${b} de 25 casillas${l?`, ${l} ${l==1?'línea':'líneas'}`:''}`:'25 cosas que te pueden pasar este año',`<div class="bi">${Array.from({length:25},(_,i)=>`<i class="${D.bingo?(D.bingo[i].h?'h':''):[2,6,12,13,18,20].includes(i)?'h':''}"></i>`).join('')}</div>`],
    ['lista',COL.azul,'#fff','Entra y sale',L.entra.length+L.sale.length?`${L.entra.length} entran, ${L.sale.length} salen`:'Lo que sí y lo que ya no',`<div class="fl"><i>${I.arriba}</i><i>${I.arriba}</i></div>`],
    ['capsula',COL.teal,'#fff','Cápsula del tiempo',D.capsula?(ahora()>=ABRE?'Ya la puedes abrir':'Sellada hasta el 31 de diciembre de 2027'):'Una carta para tu yo de diciembre',DIB.capsula]
  ].map(([k,c,t,h,p,d],i)=>`<button class="rit" data-r="${k}" style="--c:${c};--t:${t};--i:${i}"><span><b>${esc(h)}</b><small>${esc(p)}</small></span><em aria-hidden="true">${d}</em></button>`).join('')};
const ABRIR={camp:campanadas,quema,palabra,bingo,lista:entraSale,capsula};
export default{id:'rituales',nombre:'Rituales',color:COL.rojo,
  monta(e){e.innerHTML=`<div class="picado" aria-hidden="true"></div><div class="cont"><h1 class="tit">Rituales</h1><div id="rits"></div></div>`;e.addEventListener('click',v=>{const b=v.target.closest('[data-r]');if(b)ABRIR[b.dataset.r](b)})},
  entra(){pintaR()},sale(){}
};
