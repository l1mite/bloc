// Racimo de 12 uvas en 3D. Cada pixel lanza un rayo: rebota, atraviesa la uva y dobla lo que hay detrás.
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS=`#version 300 es
precision highp float;
uniform vec2 R;uniform vec4 S[12];uniform vec4 C[12];uniform vec3 Q[3];uniform sampler2D T;uniform float Z;uniform float E;
out vec4 o;
const float CZ=7.;const float FZ=-1.25;
const vec3 L=normalize(vec3(-.55,.78,.62));
vec3 fondo(vec3 p,vec3 d){
  float k=(FZ-p.z)/min(d.z,-.02);vec3 h=p+d*k;vec2 s=h.xy*CZ/(CZ-FZ);
  vec2 u=vec2(s.x/(Z*R.x/R.y),s.y*E/Z)*.5+.5;
  return texture(T,clamp(u,.002,.998)).rgb;
}
float sombra(vec2 q){float a=0.;for(int i=0;i<12;i++){vec2 c=S[i].xy+vec2(.2,-.26)-q;float r=max(S[i].w,.001)*1.12;a=max(a,smoothstep(r*r*1.25,r*r*.45,dot(c,c)));}return a;}
float corta(vec3 p,vec3 d,int no,out int id,out float hh){
  float m=1e4;id=-1;hh=0.;
  for(int i=0;i<12;i++){if(i==no||S[i].w<.01)continue;vec3 c=p-S[i].xyz;float b=dot(c,d),h=b*b-dot(c,c)+S[i].w*S[i].w;
    if(h>0.){float t=-b-sqrt(h);if(t>.001&&t<m){m=t;id=i;hh=h/(S[i].w*S[i].w);}}}
  return m;
}
float palo(vec3 ro,vec3 rd,vec3 a,vec3 b,float r){
  vec3 ba=b-a,oa=ro-a;float bb=dot(ba,ba),bd=dot(ba,rd),ab=dot(ba,oa),dr=dot(rd,oa),oo=dot(oa,oa);
  float A=bb-bd*bd,B=bb*dr-ab*bd,c=bb*oo-ab*ab-r*r*bb,h=B*B-A*c;
  if(h>=0.){float t=(-B-sqrt(h))/A,y=ab+t*bd;if(y>0.&&y<bb)return t;vec3 oc=y<=0.?oa:ro-b;B=dot(rd,oc);c=dot(oc,oc)-r*r;h=B*B-c;if(h>0.)return -B-sqrt(h);}
  return 1e4;
}
vec3 piel(int i){vec4 c=C[i];vec3 v=vec3(.64,.95,.14),g=vec3(1.,.80,.10);return mix(vec3(1.,.80,.88),mix(v,g,c.x),c.y);}
vec3 luz(vec3 r){
  vec3 u=normalize(cross(L,vec3(0,1,0))),v=cross(u,L);float k=dot(r,L);vec2 q=vec2(dot(r,u),dot(r,v))/max(k,.01);
  float caja=k>0.?smoothstep(.46,.36,abs(q.x))*smoothstep(.62,.5,abs(q.y)):0.;
  float tira=smoothstep(.80,.93,dot(r,normalize(vec3(.95,-.12,.32))));
  return vec3(1.)*caja*1.5+vec3(1.,.78,.86)*tira*.55+mix(vec3(.75,.05,.32),vec3(1.,.62,.8),smoothstep(-.7,.9,r.y))*.55;
}
vec3 simple(int i,vec3 n){vec3 b=piel(i);return b*(.42+.58*max(dot(n,L)*.6+.4,0.))+.1*luz(reflect(vec3(0,0,-1),n));}
vec3 uva(vec3 p,vec3 d,int i){
  vec3 c=S[i].xyz;float r=S[i].w;vec3 n=(p-c)/r,b=piel(i);float llena=C[i].y;
  float fr=.045+.95*pow(1.-max(dot(-d,n),0.),4.2);
  vec3 a=refract(d,n,1./1.24);float lar=-2.*dot(a,n)*r;vec3 p2=p+a*lar,n2=(c-p2)/r;vec3 s=refract(a,n2,1.24);if(dot(s,s)<.1)s=a;
  int j;float h;float t=corta(p2+s*.01,s,i,j,h);
  vec3 tras;if(j>=0){vec3 pj=p2+s*t;tras=simple(j,(pj-S[j].xyz)/S[j].w);}else tras=fondo(p2,s);
  tras=mix(tras,vec3(dot(tras,vec3(.5,.4,.1))*.35+.62),.55*llena);
  vec3 tinte=pow(b,vec3(mix(.35,1.7,llena)*lar/r*.62));
  vec3 col=tras*tinte;
  float w=max(dot(n,L)*.55+.45,0.);
  float con=max(dot(-n,L),0.);
  vec3 dentro=b*(.56+.58*w)+b*b*con*.6;
  float vetas=.5+.5*sin(atan(n.x,n.z+1.2)*17.+n.y*3.);
  dentro*=1.-.05*vetas*llena;
  col=mix(col,dentro,mix(.13,.76+.06*C[i].x,llena));
  vec3 rr=reflect(d,n);int k;float tk=corta(p+n*.01,rr,i,k,h);
  vec3 ref=luz(rr);if(k>=0){vec3 pk=p+rr*tk;ref=simple(k,(pk-S[k].xyz)/S[k].w)*.9;}
  float oc=1.;for(int m=0;m<12;m++){if(m==i)continue;vec3 v=S[m].xyz-p;float q=length(v);oc*=1.-.42*clamp(dot(n,v/q),0.,1.)*pow(S[m].w/q,3.);}
  col*=mix(1.,oc,.85);
  col=mix(col,ref,min(fr,.8));
  float bri=smoothstep(.55,.99,dot(rr,L));col+=(luz(rr)*step(.5,dot(rr,L))*step(.9,luz(rr).g)*.62+b*bri*.22)*float(k<0);
  float om=smoothstep(.985,.995,dot(n,normalize(vec3(.12,-1.,.42))));
  col=mix(col,vec3(.32,.22,.05),om*.75*llena);
  col+=C[i].z*.35;
  return mix(col,vec3(dot(col,vec3(.33)))*.6+vec3(.25,.0,.1),C[i].w);
}
void main(){
  vec2 q=(gl_FragCoord.xy/R*2.-1.)*vec2(Z*R.x/R.y,Z/E);
  vec3 ro=vec3(0,0,CZ),rd=normalize(vec3(q,-CZ));
  vec3 bg=fondo(ro,rd);vec2 en=q*(CZ-FZ)/CZ;
  bg=mix(bg,bg*vec3(.70,.36,.52),sombra(en)*.72);
  int id;float hh;float t=corta(ro,rd,-1,id,hh);
  float p1=palo(ro,rd,Q[0],Q[1],.055),p2=palo(ro,rd,Q[1],Q[2],.07),tp=min(p1,p2);
  vec3 col=bg;
  if(tp<1e3){vec3 p=ro+rd*tp;vec3 a=p1<p2?Q[0]:Q[1],b=p1<p2?Q[1]:Q[2];vec3 ba=b-a;float y=clamp(dot(p-a,ba)/dot(ba,ba),0.,1.);vec3 n=normalize(p-a-ba*y);
    vec3 v=vec3(.36,.50,.07);bg=v*(.45+.75*max(dot(n,L),0.))+.25*pow(max(dot(reflect(rd,n),L),0.),18.);col=bg;}
  if(id>=0&&t<tp){
    vec3 u=uva(ro+rd*t,rd,id);
    if(hh<.09){int j;float h2;vec3 atras=bg;float t2=corta(ro,rd,id,j,h2);if(j>=0&&t2<tp){vec3 p=ro+rd*t2;atras=simple(j,(p-S[j].xyz)/S[j].w)*.72;}
      u=mix(atras,u,smoothstep(0.,1.,hh/max(fwidth(hh)*1.5,.012)));}
    col=u;
  }
  o=vec4(col,1.);
}`;
const FILAS=[3,4,3,2],RA=.375,E=1.1;
const CASA=[];{let y=.86;FILAS.forEach((n,f)=>{for(let i=0;i<n;i++)CASA.push([(i-(n-1)/2)*.70+(f%2?.02:-.02),y,((i+f)%2?.20:-.16)-Math.abs(i-(n-1)/2)*.12]);y-=.585})}

export function racimo(cv,{cifra=['20','27'],color='#f5197a',tinta='#ffd60a',cerca=1}={}){
  const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
  const U=CASA.map((h,i)=>({p:[...h],v:[0,0,0],r:RA*(1+((i*7)%5-2)*.018),e:0,m:0,ll:0,br:0,com:0,obj:{m:0,ll:0,com:0}}));
  let W=1,H=1,Z=1.9,giro=0,vg=0,dedo=null,inc=[0,0],t0=0,esc=Math.min(devicePixelRatio||1,2),lento=0,sucio=true,tex,loc={},vivo=!!gl;
  const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(gl){
    const c=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
    const arma=()=>{const p=gl.createProgram();gl.attachShader(p,c(gl.VERTEX_SHADER,VS));gl.attachShader(p,c(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
      gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
      for(const n of['R','S','C','Q','T','Z','E'])loc[n]=gl.getUniformLocation(p,n);tex=gl.createTexture()};
    try{arma()}catch(e){console.warn(e);vivo=false}
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();vivo=false});
    cv.addEventListener('webglcontextrestored',()=>{try{arma();vivo=true;mide()}catch{}});
  }
  const letrero=()=>{
    const k=document.createElement('canvas'),w=k.width=Math.min(2048,Math.round(W*2)),h=k.height=Math.round(w*H/W),x=k.getContext('2d');
    x.fillStyle=color;x.fillRect(0,0,w,h);x.fillStyle=tinta;x.textAlign='center';x.textBaseline='alphabetic';
    x.font='200px Bagel';const an=Math.max(...cifra.map(s=>x.measureText(s).width));const ta=Math.min(200*w*.94/an,h*.60);x.font=`${ta}px Bagel`;
    x.fillText(cifra[0],w/2,h*.475);x.fillText(cifra[1],w/2,h*.475+ta*.75);
    gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,k);
    for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)
  };
  const mide=()=>{const r=cv.getBoundingClientRect();if(!r.width||!r.height)return;W=r.width;H=r.height;cv.width=Math.round(W*esc);cv.height=Math.round(H*esc);Z=Math.max(1.72,1.62*H/W)*cerca;sucio=true;if(vivo)letrero()};
  const paso=dt=>{
    if(!dedo){vg+=(-giro*7-vg*2.4)*dt}giro+=vg*dt;giro=Math.max(-1.1,Math.min(1.1,giro));
    const s=performance.now()/1000,vaiven=quieto?0:Math.sin(s*.7)*.09,an=giro+vaiven,co=Math.cos(an),si=Math.sin(an);let mov=Math.abs(vg);
    U.forEach((u,i)=>{const h=CASA[i],hx=h[0]*co+h[2]*si+(quieto?0:Math.sin(s*.9+h[1])*.012),hz=-h[0]*si*.75+h[2]*co,g=inc;
      const o=[hx+g[0]*(1.1-h[1])*.22,h[1]+g[1]*.05,hz];
      for(let k=0;k<3;k++){u.v[k]+=((o[k]-u.p[k])*62-u.v[k]*6.5)*dt;u.p[k]+=u.v[k]*dt}
      if(dedo?.w){const dx=u.p[0]-dedo.w[0],dy=u.p[1]-dedo.w[1],d=Math.hypot(dx,dy)||.01;if(d<.55){const f=(.55-d)*26*dt;u.v[0]+=dx/d*f+dedo.vx*.05;u.v[1]+=dy/d*f;u.v[2]-=f*1.5}}
      u.m+=(u.obj.m-u.m)*Math.min(1,dt*3.5);u.ll+=(u.obj.ll-u.ll)*Math.min(1,dt*4);u.com+=(u.obj.com-u.com)*Math.min(1,dt*5);u.br*=1-Math.min(1,dt*5);
      u.e+=((u.fuera?0:1)-u.e)*Math.min(1,dt*(u.fuera?16:5));mov+=Math.abs(u.v[0])+Math.abs(u.v[1])});
    for(let n=0;n<2;n++)for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){const a=U[i],b=U[j];if(a.e<.3||b.e<.3)continue;const d=[0,1,2].map(k=>b.p[k]-a.p[k]),q=Math.hypot(...d)||.01,f=(a.r+b.r)*.93-q;if(f>0)for(let k=0;k<3;k++){const z=d[k]/q*f*.25;a.p[k]-=z;b.p[k]+=z}}
    return mov};
  const dibuja=()=>{if(!vivo)return;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(loc.R,cv.width,cv.height);gl.uniform1f(loc.Z,Z);gl.uniform1f(loc.E,E);gl.uniform1i(loc.T,0);
    gl.uniform4fv(loc.S,U.flatMap(u=>[...u.p,u.r*u.e*(1-.28*u.com)]));gl.uniform4fv(loc.C,U.flatMap(u=>[u.m,u.ll,u.br,u.com*.8]));
    const a=U[1].p;gl.uniform3fv(loc.Q,[a[0]+.02,a[1]+.1,a[2]-.25,a[0]*.4+.06,1.36,-.12,.24,1.52,.05]);gl.drawArrays(gl.TRIANGLES,0,3)};
  const pant=u=>{const k=7/(7-u.p[2]);return{x:(u.p[0]*k/(Z*W/H)+1)*W/2,y:(1-u.p[1]*k*E/Z)*H/2,r:u.r*u.e*k/Z*H/2,z:u.p[2]}};
  const mundo=(x,y)=>[(x/W*2-1)*Z*W/H,(1-y/H*2)*Z/E];
  let corre=false,ult=0,cb=()=>{},cuadros=0,suma=0;
  const bucle=t=>{if(!corre)return;requestAnimationFrame(bucle);const d=t-ult;if(d<(dedo||lento<2?14:30))return;ult=t;const dt=Math.min(d/1000,.034);const m=paso(dt);lento=m<.25?lento+dt:0;
    if(quieto&&lento>1&&!sucio)return;sucio=false;dibuja();cb(U.map(pant));
    // si el teléfono se atrasa, baja la resolución del dibujo
    if(d<200&&lento<2){suma+=d;if(++cuadros==40){if(suma/40>30&&esc>1){esc=Math.max(1,esc-.35);mide()}cuadros=suma=0}}};
  cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;dedo={x,y,x0:x,y0:y,vx:0,w:mundo(x,y)};lento=0});
  const ab=new AbortController(),op={signal:ab.signal};addEventListener('pointermove',e=>{if(!dedo)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;dedo.vx=(x-dedo.x)/60;vg=(x-dedo.x)/W*46;dedo.x=x;dedo.y=y;dedo.w=mundo(x,y)},op);
  const suelta=()=>{dedo=null};addEventListener('pointerup',suelta,op);addEventListener('pointercancel',suelta,op);
  return{
    get vivo(){return vivo},mide,
    corre(f){cb=f||cb;mide();if(!corre){corre=true;ult=0;lento=0;requestAnimationFrame(bucle)}},
    para(){corre=false},
    fin(){corre=false;ab.abort();vivo=false;gl?.getExtension('WEBGL_lose_context')?.loseContext()},
    pon(L){L.forEach((g,i)=>{U[i].obj={m:g.m,ll:g.ll,com:g.com||0}});lento=0;sucio=true},
    salta(){U.forEach(u=>{u.m=u.obj.m;u.ll=u.obj.ll;u.com=u.obj.com;u.e=1});sucio=true},
    brilla(i){U[i].br=1;U[i].v[2]+=2.4;lento=0},
    truena(i){const u=U[i];u.fuera=true;lento=0;const p=u.p;U.forEach(v=>{if(v==u)return;const d=[0,1,2].map(k=>v.p[k]-p[k]),q=Math.hypot(...d);for(let k=0;k<3;k++)v.v[k]+=d[k]/q*3.2/(q*q+.25)});setTimeout(()=>{u.fuera=false;lento=0},620);return pant(u)},
    fuera(i,s){U[i].fuera=s;lento=0},
    inclina(x,y){inc=[x,y];lento=0},
    cual(x,y){let m=-1,z=-9;U.map(pant).forEach((p,i)=>{if(Math.hypot(p.x-x,p.y-y)<p.r&&p.z>z){z=p.z;m=i}});return m},
    foto(){dibuja();const k=document.createElement('canvas');k.width=cv.width;k.height=cv.height;k.getContext('2d').drawImage(cv,0,0);return k}
  }
}
