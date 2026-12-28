// Corre Python (MicroPython) en su propio hilo
import {loadMicroPython} from './micropython.mjs';
const prueba=async(cod,casos)=>{let o='';const m=await loadMicroPython({url:new URL('micropython.wasm',import.meta.url).href,stdout:x=>{if(o.length<4000)o+=x+'\n'},linebuffer:true});
 try{m.runPython(cod)}catch(x){return{e:String(x.message||x),o}}
 const r=[];for(const c of casos)try{m.runPython('import json as _j\n_r=_j.dumps('+c+')');r.push({v:JSON.parse(m.globals.get('_r'))})}catch(x){r.push({e:String(x.message||x)})}return{r,o}};
onmessage=async e=>{try{const {uno,dos,casos}=e.data;postMessage({a:await prueba(uno,casos),b:await prueba(dos,casos)})}catch(x){postMessage({f:String(x.message||x)})}};
