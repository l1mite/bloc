// Tablero de visión: fotos recortadas, palabras y stickers que se mueven, giran y crecen con los dedos
import{$,$$,esc,nid,D,guarda,COL,I,foto,cargaFotos,pideFotos,pleno,cab,pide,aviso,son,comparte,renglones,hayPleno}from'./base.js';
const AN=1000,AL=2080;
const FONDOS=[['#ffd60a','#f5197a','puntos'],['#f5197a','#ffd60a','rayos'],['#2438f5','#5cc8ff','ondas'],['#a6f01e','#009e8e','cuadros'],['#2a0620','#f5197a','puntos'],['#ffffff','#a6f01e','ondas'],['#f2381a','#ffd60a','rayos'],['#ffb3d4','#f2381a','cuadros']];
const FORMAS={cuadro:'M8 0H92Q100 0 100 8V92Q100 100 92 100H8Q0 100 0 92V8Q0 0 8 0Z',circulo:'M50 0A50 50 0 1 1 50 100A50 50 0 1 1 50 0Z',arco:'M0 100V50A50 50 0 0 1 100 50V100Z',corazon:'M50 97C18 72 0 52 0 29C0 11 13 2 27 2C38 2 46 8 50 17C54 8 62 2 73 2C87 2 100 11 100 29C100 52 82 72 50 97Z',
  flor:'M50 12C56-3 82-1 83 18C101 18 106 42 91 50C106 58 101 82 83 82C82 101 56 103 50 88C44 103 18 101 17 82C-1 82-6 58 9 50C-6 42-1 18 17 18C18-1 44-3 50 12Z',
  estallido:(()=>{let s='';for(let i=0;i<24;i++){const a=i/24*6.2832-1.5708,r=i%2?40:51;s+=(i?'L':'M')+(50+Math.cos(a)*r).toFixed(1)+' '+(50+Math.sin(a)*r).toFixed(1)}return s+'Z'})()};
const n='#2a0620';
export const STICK={
  uvas:['Uvas',`<path d="M50 24C50 14 56 7 66 5" stroke="#4d7a12" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50 21C36 22 26 15 25 6C38 3 48 9 50 21Z" fill="#4d9a12"/><g fill="#a6f01e"><circle cx="30" cy="36" r="13"/><circle cx="52" cy="34" r="13"/><circle cx="73" cy="38" r="12"/><circle cx="41" cy="56" r="13"/><circle cx="63" cy="57" r="13"/><circle cx="52" cy="77" r="13"/></g><g fill="#fff"><ellipse cx="26" cy="31" rx="3" ry="4"/><ellipse cx="48" cy="29" rx="3" ry="4"/><ellipse cx="69" cy="33" rx="3" ry="4"/><ellipse cx="37" cy="51" rx="3" ry="4"/><ellipse cx="59" cy="52" rx="3" ry="4"/><ellipse cx="48" cy="72" rx="3" ry="4"/></g>`],
  sol:['Sol',`<path d="${FORMAS.estallido}" fill="#ff8a1f"/><circle cx="50" cy="50" r="29" fill="#ffd60a"/><g fill="${n}"><ellipse cx="41" cy="45" rx="3" ry="4.500"/><ellipse cx="59" cy="45" rx="3" ry="4.500"/></g><path d="M40 55a10 10 0 0 0 20 0z" fill="${n}"/>`],
  corazon:['Corazón',`<path d="M50 90C22 68 8 52 8 33C8 17 19 9 31 9C40 9 47 14 50 22C53 14 60 9 69 9C81 9 92 17 92 33C92 52 78 68 50 90Z" fill="#f5197a"/><path d="M20 34C20 25 25 20 32 20" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`],
  avion:['Avión',`<path d="M88 12C82 6 73 9 67 15L54 28L17 18L9 26L39 43L25 58L13 56L7 62L24 73L36 90L42 84L40 72L55 58L73 88L81 80L70 43L84 30C90 24 94 18 88 12Z" fill="#fff"/><path d="M54 28L17 18L9 26L39 43ZM55 58L73 88L81 80L70 43Z" fill="#2438f5"/>`],
  maleta:['Maleta',`<path d="M37 26V14Q37 8 43 8H57Q63 8 63 14V26" fill="none" stroke="${n}" stroke-width="6"/><rect x="12" y="24" width="76" height="62" rx="11" fill="#f2381a"/><path d="M29 24V86M71 24V86" stroke="#ffd60a" stroke-width="7"/><circle cx="50" cy="55" r="12" fill="#5cc8ff"/><path d="M50 47l2.400 5 5.500.7-4 3.800 1 5.400-4.900-2.600-4.900 2.600 1-5.400-4-3.800 5.500-.7z" fill="#fff"/>`],
  birrete:['Birrete',`<path d="M25 47V68C25 78 75 78 75 68V47Z" fill="#1a2ac4"/><path d="M50 18L97 41L50 64L3 41Z" fill="#2438f5"/><path d="M50 41L85 48V70" stroke="#ffd60a" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M80 68H90L92 86H78Z" fill="#ffd60a"/>`],
  pesa:['Pesa',`<rect x="22" y="43" width="56" height="14" fill="#8a93a6"/><rect x="14" y="22" width="16" height="56" rx="6" fill="${n}"/><rect x="70" y="22" width="16" height="56" rx="6" fill="${n}"/><rect x="4" y="32" width="12" height="36" rx="5" fill="#f5197a"/><rect x="84" y="32" width="12" height="36" rx="5" fill="#f5197a"/>`],
  dinero:['Dinero',`<ellipse cx="50" cy="78" rx="36" ry="13" fill="#d99a00"/><ellipse cx="50" cy="71" rx="36" ry="13" fill="#ffd60a"/><ellipse cx="50" cy="60" rx="36" ry="13" fill="#d99a00"/><ellipse cx="50" cy="53" rx="36" ry="13" fill="#ffd60a"/><circle cx="50" cy="30" r="24" fill="#ffd60a"/><circle cx="50" cy="30" r="18" fill="none" stroke="#d99a00" stroke-width="3"/><path d="M57 23C54 19 44 19 44 25C44 31 57 29 57 35C57 42 45 41 42 37M50 16V44" stroke="${n}" stroke-width="4" fill="none" stroke-linecap="round"/>`],
  casa:['Casa',`<path d="M18 46H82V90H18Z" fill="#ffd60a"/><path d="M50 8L94 48H6Z" fill="#f2381a"/><path d="M42 90V68A8 8 0 0 1 58 68V90Z" fill="${n}"/><rect x="24" y="56" width="13" height="13" rx="2" fill="#5cc8ff"/><rect x="63" y="56" width="13" height="13" rx="2" fill="#5cc8ff"/>`],
  libro:['Libro',`<path d="M50 24C38 14 20 13 6 17V80C20 76 38 77 50 87C62 77 80 76 94 80V17C80 13 62 14 50 24Z" fill="#009e8e"/><path d="M50 27C40 19 26 18 14 20V71C26 69 40 70 50 77C60 70 74 69 86 71V20C74 18 60 19 50 27Z" fill="#fff"/><path d="M50 27V77M22 33C29 32 36 34 41 37M22 46C29 45 36 47 41 50M59 37C64 34 71 32 78 33M59 50C64 47 71 45 78 46" stroke="#009e8e" stroke-width="4" fill="none" stroke-linecap="round"/>`],
  camara:['Cámara',`<path d="M34 26L40 14H60L66 26H84Q93 26 93 35V76Q93 85 84 85H16Q7 85 7 76V35Q7 26 16 26Z" fill="${n}"/><rect x="7" y="40" width="86" height="12" fill="#f5197a"/><circle cx="50" cy="55" r="22" fill="#fff"/><circle cx="50" cy="55" r="16" fill="#5cc8ff"/><circle cx="50" cy="55" r="8" fill="${n}"/><circle cx="45" cy="49" r="4" fill="#fff"/><rect x="72" y="31" width="13" height="6" rx="3" fill="#ffd60a"/>`],
  cohete:['Cuete',`<path d="M50 74L38 96L50 90L62 96Z" fill="#ffd60a"/><path d="M50 4C66 18 70 38 66 74H34C30 38 34 18 50 4Z" fill="#fff"/><path d="M50 4C58 11 63 20 65 30H35C37 20 42 11 50 4Z" fill="#f2381a"/><path d="M34 50L18 68V82L35 74ZM66 50L82 68V82L65 74Z" fill="#f2381a"/><circle cx="50" cy="46" r="9" fill="#2438f5"/>`],
  flor:['Cempasúchil',`<path d="${FORMAS.flor}" fill="#ff8a1f"/><path d="${FORMAS.flor}" fill="#ffb31a" transform="translate(16 16) scale(.68) rotate(22 50 50)"/><circle cx="50" cy="50" r="13" fill="#f2381a"/>`],
  musica:['Música',`<path d="M36 72V20L84 10V62" fill="none" stroke="${n}" stroke-width="9" stroke-linejoin="round"/><path d="M36 20L84 10V26L36 36Z" fill="${n}"/><ellipse cx="25" cy="74" rx="16" ry="12" fill="#f5197a"/><ellipse cx="73" cy="64" rx="16" ry="12" fill="#f5197a"/>`],
  llave:['Llave',`<circle cx="30" cy="34" r="25" fill="#ffd60a"/><circle cx="25" cy="29" r="9" fill="${n}"/><path d="M46 49L86 89L95 80L89 74L82 78L76 70L80 64L55 40Z" fill="#ffd60a"/>`],
  estrella:['Estrella',`<path d="M50 5L63 35L96 38L71 60L79 93L50 75L21 93L29 60L4 38L37 35Z" fill="#a6f01e"/><g fill="${n}"><ellipse cx="42" cy="48" rx="3" ry="4.500"/><ellipse cx="58" cy="48" rx="3" ry="4.500"/></g><path d="M43 57q7 7 14 0" stroke="${n}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`]
};
export const stickSVG=(k,t=100)=>{const b=(STICK[k]||STICK.uvas)[1];return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7 -7 114 114" width="${t}" height="${t}"><g class="bo" stroke="#fff" stroke-width="13" stroke-linejoin="round" stroke-linecap="round">${b.replace(/ stroke="[^"]*"/g,'').replace(/ stroke-width="[^"]*"/g,m=>` stroke-width="${+m.match(/[\d.]+/)[0]+11}"`)}</g>${b}</svg>`};
const COLT=['#ffffff','#2a0620','#ffd60a','#f5197a','#2438f5','#a6f01e','#f2381a','#009e8e'];
let vista,tab,esc1=.3,sel=null,atras=[];
const T=()=>D.tablero,cosa=id=>T().cosas.find(c=>c.id==id);
const memoria=()=>{atras.push(JSON.stringify(T()));if(atras.length>30)atras.shift()};
const trazaFondo=(x,[a,b,k])=>{x.fillStyle=a;x.fillRect(0,0,AN,AL);x.fillStyle=x.strokeStyle=b;if(k=='puntos')for(let j=0;j<22;j++)for(let i=0;i<11;i++){x.beginPath();x.arc(i*100+(j%2?50:0),j*100+30,20,0,7);x.fill()}
  else if(k=='rayos')for(let i=0;i<24;i+=2){const w=6.2832/24;x.beginPath();x.moveTo(500,1040);x.arc(500,1040,1400,i*w,(i+1)*w);x.fill()}
  else if(k=='ondas'){x.lineWidth=46;for(let j=-1;j<16;j++){x.beginPath();for(let i=0;i<=1000;i+=20)x.lineTo(i,j*145+Math.sin(i/1000*12.566)*38);x.stroke()}}
  else for(let j=0;j<21;j++)for(let i=0;i<10;i++)if((i+j)%2)x.fillRect(i*100,j*100,100,100)};
const cosaHTML=c=>{let q='';if(c.k=='f')q=`<svg viewBox="-5 -5 110 110"><defs><clipPath id="r${c.id}"><path d="${FORMAS[c.forma]}"/></clipPath></defs><path d="${FORMAS[c.forma]}" fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><image data-foto="${c.foto}" width="104" height="104" x="-2" y="-2" preserveAspectRatio="xMidYMid slice" clip-path="url(#r${c.id})"/></svg>`;
  else if(c.k=='s')q=stickSVG(c.s);else q=`<span style="color:${c.col};font-size:${c.w*.2}px">${esc(c.t)}</span>`;
  return`<div class="cosa k${c.k}${sel==c.id?' sel':''}" data-c="${c.id}" style="${pos(c)}">${q}</div>`};
const pos=c=>`width:${c.w}px;transform:translate(${c.x}px,${c.y}px) translate(-50%,-50%) rotate(${c.r}rad)`;
const pinta=()=>{if(!tab)return;const k=document.createElement('canvas');k.width=AN/2;k.height=AL/2;const x=k.getContext('2d');x.scale(.5,.5);trazaFondo(x,FONDOS[T().fondo]||FONDOS[0]);const f=$('#tf');f.width=k.width;f.height=k.height;f.getContext('2d').drawImage(k,0,0);
  $('#tc').innerHTML=T().cosas.map(cosaHTML).join('');cargaFotos($('#tc'));$('#tv').hidden=T().cosas.length>0;barra()};
const barra=()=>{const c=sel&&cosa(sel);if(!c)sel=null;$('#tb').innerHTML=c?`<button data-t="fin">${I.ok}<span>Listo</span></button>${c.k=='f'?`<button data-t="forma">${I.forma}<span>Forma</span></button>`:''}${c.k=='t'?`<button data-t="edita">${I.editar}<span>Editar</span></button><button data-t="col">${I.fondo}<span>Color</span></button>`:''}<button data-t="sube">${I.arriba}<span>Al frente</span></button><button data-t="copia">${I.copia}<span>Duplicar</span></button><button data-t="borra">${I.basura}<span>Quitar</span></button>`
  :`<button data-t="foto">${I.foto}<span>Foto</span></button><button data-t="texto">${I.texto}<span>Palabra</span></button><button data-t="stick">${I.sticker}<span>Sticker</span></button><button data-t="fondo">${I.fondo}<span>Fondo</span></button><button data-t="sale">${I.comparte}<span>Fondo de pantalla</span></button>`;$('#du').hidden=!atras.length};
const mide=()=>{const m=$('#tm');if(!m||!m.clientHeight)return;esc1=Math.min((m.clientWidth-12)/AN,(m.clientHeight-12)/AL);tab.style.transform=`scale(${esc1})`;const c=$('#tz');c.style.width=AN*esc1+'px';c.style.height=AL*esc1+'px'};
const agrega=c=>{memoria();T().cosas.push({id:nid(),x:500+Math.random()*160-80,y:900+Math.random()*300-150,r:(Math.random()-.5)*.3,...c});sel=T().cosas.at(-1).id;guarda();son.pop();pinta()};

const gestos=()=>{const z=$('#tz'),P=new Map();let ini=null,movio=false;
  const base=()=>{const c=sel&&cosa(sel);if(!c)return;const p=[...P.values()];ini={x:c.x,y:c.y,w:c.w,r:c.r,p:p.map(q=>({...q}))}};
  z.addEventListener('pointerdown',e=>{const q=e.target.closest('[data-c]');if(!P.size){const id=q?.dataset.c||null;movio=false;if(id!=sel){sel=id;$$('.cosa',z).forEach(x=>x.classList.toggle('sel',x.dataset.c==sel));barra()}if(sel)memoria()}
    P.set(e.pointerId,{x:e.clientX,y:e.clientY});try{z.setPointerCapture(e.pointerId)}catch{}base()});
  z.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const c=sel&&cosa(sel);if(!c||!ini)return;const p=[...P.values()];movio=true;
    if(p.length==1){c.x=ini.x+(p[0].x-ini.p[0].x)/esc1;c.y=ini.y+(p[0].y-ini.p[0].y)/esc1}
    else{const[a,b]=ini.p,[m,k]=p;if(!b)return;const an=(u,v)=>Math.atan2(v.y-u.y,v.x-u.x),di=(u,v)=>Math.hypot(v.x-u.x,v.y-u.y)||1;c.w=Math.max(90,Math.min(1500,ini.w*di(m,k)/di(a,b)));c.r=ini.r+an(m,k)-an(a,b);c.x=ini.x+((m.x+k.x)-(a.x+b.x))/2/esc1;c.y=ini.y+((m.y+k.y)-(a.y+b.y))/2/esc1}
    c.x=Math.max(0,Math.min(AN,c.x));c.y=Math.max(0,Math.min(AL,c.y));const el=$(`[data-c="${c.id}"]`,z);el.style.cssText=pos(c);if(c.k=='t')el.firstChild.style.fontSize=c.w*.2+'px'});
  const fin=e=>{if(!P.delete(e.pointerId))return;if(!P.size){if(sel){if(movio)guarda();else atras.pop()}ini=null;$('#du').hidden=!atras.length}else base()};z.addEventListener('pointerup',fin);z.addEventListener('pointercancel',fin)};

const exporta=async de=>{const e=1179/AN,k=document.createElement('canvas');k.width=1179;k.height=Math.round(AL*e);const x=k.getContext('2d');x.scale(e,e);trazaFondo(x,FONDOS[T().fondo]||FONDOS[0]);
  for(const c of T().cosas){x.save();x.translate(c.x,c.y);x.rotate(c.r);
    if(c.k=='f'){const i=await foto.img(c.foto);if(i){const s=c.w/110;x.scale(s,s);x.translate(-50,-50);const p=new Path2D(FORMAS[c.forma]);x.fillStyle=x.strokeStyle='#fff';x.lineWidth=9;x.lineJoin='round';x.fill(p);x.stroke(p);x.clip(p);const q=Math.max(104/i.naturalWidth,104/i.naturalHeight),w=i.naturalWidth*q,h=i.naturalHeight*q;x.drawImage(i,50-w/2,50-h/2,w,h)}}
    else if(c.k=='s'){const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(stickSVG(c.s,600));try{await i.decode();x.drawImage(i,-c.w/2,-c.w/2,c.w,c.w)}catch{}}
    else{const s=c.w*.2;x.font=`${s}px Bagel`;x.fillStyle=c.col;x.textAlign='center';x.textBaseline='middle';const L=renglones(x,c.t,c.w);L.forEach((l,i)=>x.fillText(l,0,(i-(L.length-1)/2)*s*.95))}
    x.restore()}
  comparte(k,'mi-tablero-2027',de)};

const elige=(t,html,de,f)=>{const o=pleno(`${cab(t)}<div class="cuerpo">${html}</div>`,{color:COL.noche,de});o.e.addEventListener('click',v=>{const b=v.target.closest('[data-e]');if(b){f(b.dataset.e);o.cierra()}})};
const HACE={
  async foto(){for(const a of(await pideFotos()).slice(0,8)){try{const fs=Object.keys(FORMAS);agrega({k:'f',foto:await foto.pon(a,1200),forma:fs[T().cosas.length%fs.length],w:430})}catch{aviso('No pude abrir esa foto.')}}},
  async texto(){const t=await pide({t:'Una palabra o frase',valor:'',ph:'Libre, Titularme, Japón',si:'Poner',max:60});if(t)agrega({k:'t',t,w:640,col:COLT[T().fondo%2?0:1]})},
  stick(b){elige('Stickers',`<div class="stk">${Object.entries(STICK).map(([k,v])=>`<button data-e="${k}" aria-label="${v[0]}">${stickSVG(k,84)}</button>`).join('')}</div>`,b,s=>agrega({k:'s',s,w:300}))},
  fondo(b){const k=document.createElement('canvas');k.width=150;k.height=Math.round(150*AL/AN);const x=k.getContext('2d');x.scale(.15,.15);elige('Fondo',`<div class="fds">${FONDOS.map((f,i)=>{trazaFondo(x,f);return`<button data-e="${i}" aria-label="Fondo ${i+1}"><img src="${k.toDataURL()}" alt=""></button>`}).join('')}</div>`,b,i=>{memoria();T().fondo=+i;guarda();pinta()})},
  sale(b){sel=null;pinta();exporta(b)},
  fin(){sel=null;pinta()},
  forma(){const c=cosa(sel),f=Object.keys(FORMAS);memoria();c.forma=f[(f.indexOf(c.forma)+1)%f.length];guarda();son.tic();pinta()},
  col(){const c=cosa(sel);memoria();c.col=COLT[(COLT.indexOf(c.col)+1)%COLT.length];guarda();son.tic();pinta()},
  async edita(){const c=cosa(sel),t=await pide({t:'Cambiar texto',valor:c.t,max:60});if(t){memoria();c.t=t;guarda();pinta()}},
  sube(){memoria();const L=T().cosas,i=L.findIndex(c=>c.id==sel);L.push(...L.splice(i,1));guarda();pinta()},
  copia(){const c=cosa(sel);agrega({...c,id:nid(),x:c.x+70,y:c.y+70})},
  borra(){memoria();T().cosas=T().cosas.filter(c=>c.id!=sel);sel=null;guarda();pinta()},
  deshaz(){const a=atras.pop();if(a){D.tablero=JSON.parse(a);sel=null;guarda();pinta()}}
};
export default{id:'tablero',nombre:'Tablero',color:COL.teal,
  monta(e){vista=e;e.classList.add('fijo');e.innerHTML=`<div class="tbz"><div class="fila"><h1 class="tit">Mi tablero</h1><button class="bt" id="du" data-t="deshaz" aria-label="Deshacer" hidden><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5L4 9l4 4M4.500 9H14a5.500 5.500 0 0 1 0 11H9"/></svg></button></div><div id="tm"><div id="tz"><div id="tt"><canvas id="tf"></canvas><div id="tc"></div><div id="tv"><b>Llénalo de lo que quieres ver en 2027</b><span>Agrega fotos, palabras y stickers. Muévelos con un dedo; con dos los giras y agrandas. Al final lo guardas como fondo de pantalla.</span></div></div></div></div><div id="tb"></div></div>`;
    tab=$('#tt',e);e.addEventListener('click',v=>{const b=v.target.closest('[data-t]');if(b)HACE[b.dataset.t](b)});gestos();new ResizeObserver(mide).observe($('#tm',e))},
  entra(){mide();pinta()},sale(){sel=null}
};
