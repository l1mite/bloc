// Corre SQL en su propio hilo: si algo se traba, la app lo corta sin congelarse
importScripts('sql-wasm.js');
const listo=initSqlJs({locateFile:f=>f});
onmessage=async e=>{const {base,uno,dos,ver}=e.data,S=await listo;const corre=q=>{const d=new S.Database();try{d.run(base);const r=d.exec(q),u=ver?d.exec(ver):r;return{t:u.length?u[u.length-1]:null,n:r.length}}catch(x){return{e:String(x.message||x)}}finally{d.close()}};postMessage({a:corre(uno),b:dos?corre(dos):null})};
