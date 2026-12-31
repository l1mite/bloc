// Arranque: secciones, cambio con círculo de color, instalación y modo sin internet
import{$,$$,D,guarda,COL,I,foto,pleno,quieto,hayPleno}from'./base.js';
import inicio from'./inicio.js';import blog from'./blog.js';import tablero from'./tablero.js';import rituales from'./rituales.js';import anio from'./anio.js';
const S=[inicio,blog,tablero,rituales,anio],V={};let act=null;
const app=$('#app'),barra=$('#barra');

const va=(id,de)=>{if(act?.id==id){V[id].scrollTo({top:0,behavior:quieto?'auto':'smooth'});return}
  const s=S.find(x=>x.id==id),v=V[id],antes=act;act=s;
  $$('button',barra).forEach(b=>b.dataset.s==id?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  v.hidden=false;v.style.zIndex=2;document.documentElement.style.setProperty('--fondo',s.color);$('meta[name=theme-color]').content=s.color;s.entra();
  const fin=()=>{v.style.zIndex=1;v.style.clipPath='';if(antes&&act!=antes){V[antes.id].hidden=true;V[antes.id].style.zIndex=0;antes.sale()}};
  if(antes)V[antes.id].style.zIndex=1;
  if(!antes||quieto||!v.animate)return fin();
  const r=de?.getBoundingClientRect(),x=r?r.left+r.width/2:innerWidth/2,y=r?r.top+r.height/2:innerHeight;
  v.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${Math.hypot(innerWidth,innerHeight)+60}px at ${x}px ${y}px)`]},{duration:560,easing:'cubic-bezier(.3,.7,.2,1)'}).onfinish=fin};

const monta=()=>{for(const s of S){const v=V[s.id]=document.createElement('section');v.className='vista v-'+s.id;v.hidden=true;v.style.setProperty('--c',s.color);v.setAttribute('aria-label',s.nombre);app.append(v)}
  barra.innerHTML=S.map(s=>`<button data-s="${s.id}">${I[s.id]}<span>${s.nombre}</span></button>`).join('');barra.addEventListener('click',e=>{const b=e.target.closest('button');if(b)va(b.dataset.s,b)});
  V.uvas.hidden=false;for(const s of S)s.monta(V[s.id]);va('uvas')};

/* ---------- instalación en iPhone ---------- */
const instalada=navigator.standalone||matchMedia('(display-mode:standalone)').matches,esIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
const guia=()=>{const o=pleno(`<div class="inst"><img src="icono-512.png" alt="Icono de Doce" width="148" height="148"><h1>Ponla en tu iPhone</h1><ol><li><b>Toca Compartir en Safari</b><span>El cuadrito con la flecha hacia arriba. Si no lo ves, está dentro de los tres puntos.</span></li><li><b>Elige Agregar a inicio</b><span>Baja un poco en la lista si no aparece luego luego.</span></li><li><b>Ábrela desde el icono</b><span>Hazlo antes de escribir: lo que escribas aquí en Safari no se pasa a la app.</span></li></ol><button class="gr am ancho" data-cierra>Solo quiero verla</button></div>`,{color:COL.rosa,cierra:()=>{try{sessionStorage.setItem('doceguia','1')}catch{}}})};

const inclina=()=>{let n=null;const f=e=>{if(e.gamma==null)return;n??=[e.gamma,e.beta];inicio.inclina(Math.max(-1.3,Math.min(1.3,(e.gamma-n[0])/22)),Math.max(-1,Math.min(1,-(e.beta-n[1])/30)))};let puesto=false;
  const pon=()=>{if(D.mov&&!puesto){puesto=true;n=null;addEventListener('deviceorientation',f)}else if(!D.mov&&puesto){puesto=false;removeEventListener('deviceorientation',f);inicio.inclina(0,0)}};addEventListener('doce:mov',pon);
  // el iPhone pide el permiso otra vez en cada arranque, y solo después de un toque
  if(D.mov)addEventListener('click',async()=>{try{if(!window.DeviceOrientationEvent?.requestPermission||await DeviceOrientationEvent.requestPermission()=='granted')pon()}catch{}},{once:true})};

(async()=>{
  await Promise.race([Promise.all([document.fonts.load('40px Bagel','2027'),document.fonts.load('600 40px Onest','a'),document.fonts.load('40px Caveat','a')]),new Promise(s=>setTimeout(s,2500))]);
  monta();inclina();
  addEventListener('doce:va',e=>va(e.detail));
  // descansa el dibujo cuando no se ve
  new MutationObserver(()=>{if(act?.id=='uvas')hayPleno()?inicio.pausa():inicio.sigue()}).observe(document.body,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',()=>{if(act?.id=='uvas'&&!hayPleno())document.hidden?inicio.pausa():inicio.entra();else if(!document.hidden&&!hayPleno())act?.entra()});
  navigator.storage?.persist?.().catch(()=>{});setTimeout(()=>foto.limpia(),4000);
  if(esIOS&&!instalada&&!sessionStorage.getItem('doceguia'))guia();
  if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{});
})();
