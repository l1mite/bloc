// Guarda la app en el teléfono para abrirla sin internet. V se cambia con ./sella.sh
const V='doce-d5fcdc8e4c',L=['./','app.js','base.js','inicio.js','blog.js','tablero.js','rituales.js','anio.js','uvas.js','estilo.css','manifest.webmanifest','icono-180.png','icono-192.png','icono-512.png','letras/bagel.woff2','letras/onest.woff2','letras/caveat.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('doce-')&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(caches.open(V).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||(e.request.mode=='navigate'&&await c.match('./'))||fetch(e.request)))});
