// @ts-nocheck
// GENERADO por build.mjs. Edita ecodepiedra/src y vuelve a construir.
import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

/* Texturas de piedra por código (GLSL). Las usan la animación y el catálogo. */
const STONE_IDS = ["grey", "calacatta", "verde", "rosso", "nero", "siena", "travertine", "crema", "emperador", "statuario", "carnico", "rosa", "onyx", "bahia"]

const STONE_GLSL = `
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
vec2 warp(vec2 p,float k,float s){return p+k*(vec2(fbm(p+s),fbm(p+s+41.7))-.5);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
// una veta: linea fina e irregular donde el ruido cruza .5, con partes que se desvanecen
float vf(vec2 p,float s){vec2 q=warp(p,1.5,s);return vn(q+s*3.1)*.72+vn(q*2.3+s)*.2+vn(q*6.1-s)*.08-.5;}
float vein(vec2 p,float w,float s){
  float n=vf(p,s),e=.012;vec2 g=vec2(vf(p+vec2(e,0),s)-n,vf(p+vec2(0,e),s)-n)/e;
  float fade=smoothstep(.22,.62,vn(p*1.3+s*9.)),d=abs(n)/clamp(length(g)*.7,.10,1.2);
  w*=.55+.9*vn(p*2.7+s);return fade*(smoothstep(w,w*.15,d)*.75+smoothstep(w*5.,0.,d)*.25);}
// red de grietas entre fragmentos
vec3 cells(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;float id=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=h2(i+g);float d=length(g+o-f);
    if(d<a){b=a;a=d;id=h1(i+g+3.);}else if(d<b)b=d;}
  return vec3(a,b-a,id);}
vec3 stone(int k,vec2 p){
  float c=fbm(warp(p*1.3,1.2,3.)+11.),g=fbm(p*9.),f=vn(p*150.)*.6+vn(p*330.)*.4;vec3 o;
  if(k==0){ // gris medio
    vec2 q=rot(.6)*p*vec2(1.,.62);
    o=mix(vec3(.25,.255,.27),vec3(.50,.505,.52),smoothstep(.25,.75,c*.75+g*.25));
    o*=1.-.35*vein(q*2.6,.05,8.);
    o=mix(o,vec3(.86,.86,.87),.85*vein(q*1.5,.022,2.));o=mix(o,vec3(.80),.5*vein(q*3.4,.018,5.));
  }else if(k==1){ // blanco con veta gris y dorada
    vec2 q=rot(.85)*p*vec2(1.15,.5);
    o=mix(vec3(.80,.79,.77),vec3(.93,.925,.91),smoothstep(.3,.6,c));
    float v=vein(q*1.25,.075,4.);o=mix(o,vec3(.42,.42,.43),.75*v);
    o=mix(o,vec3(.66,.49,.28),.65*vein(q*1.25+.05,.05,4.)*smoothstep(.4,.6,g));
    o=mix(o,vec3(.55),.4*vein(q*3.2,.03,7.));
  }else if(k==2){ // verde
    vec2 q=warp(p*1.7,1.6,9.);vec3 e=cells(q*1.2);
    o=mix(vec3(.018,.085,.062),vec3(.09,.26,.19),smoothstep(.3,.75,c*.6+g*.4));
    o=mix(o,vec3(.36,.58,.48),.55*smoothstep(.09,0.,e.y)*smoothstep(.35,.65,g));
    o=mix(o,vec3(.72,.85,.78),.75*vein(rot(-.5)*p*2.2,.024,3.));o=mix(o,vec3(.30,.50,.41),.6*vein(p*4.,.05,6.));
  }else if(k==3){ // rojo
    vec2 q=warp(p*1.5,1.3,2.);vec3 e=cells(q*1.5);
    o=mix(vec3(.17,.035,.035),vec3(.47,.12,.09),smoothstep(.25,.75,c*.5+e.z*.3+g*.2));
    o=mix(o,vec3(.10,.03,.035),.6*smoothstep(.12,0.,e.y));
    o=mix(o,vec3(.93,.84,.80),.9*vein(rot(.4)*p*1.9,.03,6.));o=mix(o,vec3(.80,.60,.55),.5*vein(p*4.2,.03,1.));
  }else if(k==4){ // negro
    vec2 q=rot(-.7)*p*vec2(1.1,.7);
    o=mix(vec3(.010,.010,.012),vec3(.05,.05,.056),c*.6+g*.4);
    o=mix(o,vec3(.92),.95*vein(q*1.35,.018,5.));o=mix(o,vec3(.75),.65*vein(q*3.1,.014,9.));
  }else if(k==5){ // dorado
    vec2 q=warp(p*1.4,1.5,5.);vec3 e=cells(q*1.35);
    o=mix(vec3(.60,.36,.12),vec3(.87,.66,.33),smoothstep(.2,.8,c*.5+e.z*.25+g*.25));
    o=mix(o,vec3(.36,.17,.09),.55*smoothstep(.07,0.,e.y)*smoothstep(.3,.6,g));
    o=mix(o,vec3(.95,.87,.70),.6*vein(p*2.5,.03,8.));o=mix(o,vec3(.33,.15,.10),.6*vein(rot(.5)*p*1.7,.018,3.));
  }else if(k==6){ // travertino
    vec2 q=vec2(p.x*.45,p.y*4.2+fbm(p*vec2(.8,1.2))*1.1);
    float b=fbm(q),b2=fbm(q*vec2(1.7,4.5)+9.),cl=fbm(p*vec2(3.,7.)+4.);
    o=mix(vec3(.60,.50,.39),vec3(.86,.80,.70),smoothstep(.25,.72,b*.5+b2*.25+cl*.25));
    o=mix(o,vec3(.93,.90,.84),.45*smoothstep(.55,.72,b2));
    float h=smoothstep(.60,.80,fbm(p*vec2(22.,95.)))*smoothstep(.46,.60,fbm(q*vec2(2.,2.)+3.));o*=1.-.5*h;
  }else if(k==7){ // crema
    o=mix(vec3(.72,.62,.49),vec3(.88,.81,.69),smoothstep(.2,.75,c*.6+g*.4));
    o=mix(o,vec3(.95,.91,.83),.5*vein(p*2.2,.05,2.));o=mix(o,vec3(.58,.41,.26),.5*vein(rot(.7)*p*1.8,.012,7.));
  }else if(k==8){ // cafe
    vec2 q=warp(p*1.6,1.6,7.);vec3 e=cells(q*1.7);
    o=mix(vec3(.085,.045,.028),vec3(.27,.165,.105),smoothstep(.25,.75,c*.5+e.z*.2+g*.3));
    o=mix(o,vec3(.62,.46,.33),.65*smoothstep(.06,0.,e.y)*smoothstep(.4,.62,g));
    o=mix(o,vec3(.80,.68,.55),.7*vein(p*2.1,.016,4.));
  }else if(k==9){ // blanco con veta gris
    vec2 q=rot(-.8)*p*vec2(1.,.42);
    o=mix(vec3(.82,.825,.835),vec3(.94,.94,.945),smoothstep(.3,.6,c));
    o=mix(o,vec3(.36,.375,.40),.8*vein(q*1.7,.09,11.));o=mix(o,vec3(.5,.51,.53),.5*vein(q*4.,.05,2.));
  }else if(k==10){ // gris oscuro
    vec2 q=rot(1.)*p*vec2(1.,.55);
    o=mix(vec3(.075,.078,.085),vec3(.19,.195,.205),smoothstep(.25,.75,c*.6+g*.4));
    o=mix(o,vec3(.88,.875,.86),.9*vein(q*1.4,.035,6.));o=mix(o,vec3(.62),.55*vein(q*3.4,.022,3.));
  }else if(k==11){ // rosa
    vec2 q=rot(.5)*p*vec2(1.,.6);
    o=mix(vec3(.70,.47,.40),vec3(.90,.75,.68),smoothstep(.25,.72,c*.7+g*.3));
    o=mix(o,vec3(.96,.90,.86),.6*vein(q*1.8,.07,2.));o=mix(o,vec3(.45,.27,.25),.55*vein(q*2.4,.018,5.));
  }else if(k==12){ // onix ambar
    vec2 q=warp(rot(.35)*p*vec2(.7,1.7),1.7,4.);float b=fbm(q*1.6),r=.5+.5*sin(q.y*13.+b*9.);
    o=mix(vec3(.50,.22,.06),vec3(.93,.64,.27),smoothstep(.2,.75,b*.7+r*.3));
    o=mix(o,vec3(.98,.88,.66),.7*smoothstep(.62,.95,r)*smoothstep(.38,.6,c));
    o=mix(o,vec3(.30,.10,.03),.6*vein(q*1.2,.035,2.));o=mix(o,vec3(1.,.95,.82),.6*vein(p*2.1,.03,7.));
  }else if(k==13){ // azul
    vec2 q=warp(rot(.5)*p*vec2(1.,1.5),1.8,6.);float b=fbm(q*1.4),sp=fbm(warp(p*9.,1.2,2.)),fi=fbm(p*34.);
    o=mix(vec3(.045,.12,.27),vec3(.25,.45,.68),smoothstep(.3,.68,b*.35+sp*.45+fi*.2));
    o=mix(o,vec3(.74,.79,.83),.8*smoothstep(.50,.70,b*.75+sp*.25));
    o=mix(o,vec3(.03,.05,.09),.7*smoothstep(.60,.70,sp*.5+fi*.5));o=mix(o,vec3(.58,.45,.32),.45*vein(p*1.8,.06,9.));
  }
  return clamp(o*(.94+.12*f),0.,1.);
}`

function glProgram(gl, frag) {
    const vert = "#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"
    const pr = gl.createProgram()
    for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
        const s = gl.createShader(type)
        gl.shaderSource(s, src)
        gl.compileShader(s)
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s))
        gl.attachShader(pr, s)
    }
    gl.bindAttribLocation(pr, 0, "a")
    gl.linkProgram(pr)
    const cache = {}
    return { pr, u: (n) => (n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(pr, n))) }
}

function glTriangle(gl) {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
}

const BAKE_FRAG = `#version 300 es
precision highp float;precision highp int;uniform int k;uniform vec2 res,org;uniform float span;out vec4 o;
${STONE_GLSL}
void main(){o=vec4(stone(k,org+(gl_FragCoord.xy-.5*res)/res.x*span),1.);}`

/* La animacion: un bloque gris se corta con hilo y se separa en seis placas distintas. */
const LOOP = 15 // segundos; el final empata con el inicio
const SLABS = 6

const heroFrag = (N, aa) => `#version 300 es
precision highp float;precision highp int;precision highp sampler2DArray;
#define N ${N}
uniform vec2 res;uniform vec3 bg,ro;uniform mat3 cam;uniform float foc;uniform sampler2DArray tex;
uniform vec3 B;              // medio tamano de cada placa
uniform vec4 S[N];           // xyz centro, w giro en y
uniform float cutY[N];       // hasta donde bajo el corte i (entre la placa i y la i+1)
uniform float own[N];        // 0 = gris del bloque, 1 = su propia textura
uniform float gap;           // 0 = bloque cerrado
uniform float wire[N];       // brillo del hilo
uniform float relief;        // brillo que sigue las vetas
uniform float pin;           // 1 = pantalla completa: funde los bordes con la pagina
out vec4 o;
vec3 ry(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);}
vec2 box(vec3 r,vec3 d,out vec3 n){vec3 m=1./d,k=abs(m)*B,a=-m*r-k,b=-m*r+k;float t=max(max(a.x,a.y),a.z),f=min(min(b.x,b.y),b.z);
  if(t>f||f<0.)return vec2(-1);n=-sign(d)*step(a.yzx,a.xyz)*step(a.zxy,a.xyz);return vec2(t,f);}
float hit(vec3 r,vec3 d,out int id,out vec3 n){float T=1e5;id=-1;for(int i=0;i<N;i++){vec3 m;vec2 h=box(ry(r-S[i].xyz,-S[i].w),ry(d,-S[i].w),m);if(h.x>0.&&h.x<T){T=h.x;id=i;n=m;}}return T;}
// sombra suave: que tan cerca pasa el rayo de cada placa
float shade(vec3 r,vec3 d,int me){float s=1.;
  for(int i=0;i<N;i++){if(i==me)continue;vec3 q=ry(r-S[i].xyz,-S[i].w),e=ry(d,-S[i].w);
    vec3 m=1./e,k=abs(m)*B,a=-m*q-k,b=-m*q+k;float t=max(max(a.x,a.y),a.z),f=min(min(b.x,b.y),b.z);if(f<0.)continue;
    float w=.05+.16*max(t,0.);s=min(s,1.-smoothstep(-w,w,f-max(t,0.)));}
  return s;}
float soft(vec3 d,vec3 c,vec3 u,vec3 v,vec2 h){float z=dot(d,c);if(z<=0.)return 0.;vec2 p=abs(vec2(dot(d,u),dot(d,v))/z);vec2 e=smoothstep(h+.12,h-.12,p);return e.x*e.y;}
vec3 env(vec3 d){
  vec3 c=vec3(.035,.036,.045)+.05*smoothstep(-.2,1.,d.y);
  vec3 a=normalize(vec3(-.75,.55,.75)),u=normalize(cross(vec3(0,1,0),a));
  c+=vec3(1.,.97,.93)*1.5*soft(d,a,u,cross(a,u),vec2(.24,.8));
  a=normalize(vec3(1.,.25,.15));u=normalize(cross(vec3(0,1,0),a));
  c+=vec3(.75,.83,1.)*.9*soft(d,a,u,cross(a,u),vec2(.13,1.1));
  c+=vec3(1.)*.9*smoothstep(.86,.99,d.y);return c;}
vec3 surf(vec3 r,vec3 d,float t,int id,vec3 n,bool cheap){
  vec3 w=r+d*t,p=ry(w-S[id].xyz,-S[id].w),an=abs(n);
  // las vetas doblan la esquina: la textura del canto sigue a la de la cara
  float zb=p.z+B.z*float(N-1-2*id),L=B.z*float(N);
  vec2 uvO=an.z>.5?p.xy:an.x>.5?vec2(sign(p.x)*(B.x+B.z-p.z),p.y):vec2(p.x,sign(p.y)*(B.y+B.z-p.z));
  vec2 uvB=an.z>.5?p.xy:an.x>.5?vec2(sign(p.x)*(B.x+L-zb),p.y):vec2(p.x,sign(p.y)*(B.y+L-zb));
  vec3 cb=texture(tex,vec3(uvB/4.5+.5,0.)).rgb;
  float front=own[id]*1.5;float dist=(p.y/B.y*.5+.5)*.8+.2*cb.r;
  float k=an.z>.5&&!(id==0&&n.z>0.)&&!(id==N-1&&n.z<0.)?1.:smoothstep(front+.03,front-.03,dist);
  vec3 co=texture(tex,vec3(uvO/4.5+.5,float(id))).rgb;
  if(id==0&&n.z>0.){vec2 m=p.xy/1.6;vec2 q=smoothstep(.5,.44,abs(m));co=cb=mix(cb,texture(tex,vec3(m+.5,float(N))).rgb,q.x*q.y);}
  vec3 alb=mix(cb,co,k*step(.001,own[id]+gap));alb*=alb*1.12;
  // cortes
  float above=p.y,open=smoothstep(0.,.05,gap),kerf=0.,glow=0.;
  for(int s=0;s<2;s++){int i=s==0?id:id-1;if(i<0||i>=N-1)continue;
    float dz=abs(p.z-(s==0?-B.z:B.z));float c=step(cutY[i],above);
    if(an.z<.5){kerf=max(kerf,c*smoothstep(.011,.003,dz)*(1.-open));
      glow+=wire[i]*(exp(-abs(above-cutY[i])*26.)*exp(-dz*30.)*1.6+c*exp(-dz*60.)*exp(-(above-cutY[i])*3.5)*.5);}}
  // canto pulido
  vec3 e=smoothstep(B-.022,B,abs(p));e.z*=max(open,0.);if(id==0&&p.z>0.||id==N-1&&p.z<0.)e.z=smoothstep(B.z-.022,B.z,abs(p.z));
  vec3 nn=ry(normalize(n+e*sign(p)*.8),S[id].w);
  if(relief>0.&&an.z>.5&&!cheap){vec2 h=vec2(.006,0);float a=dot(co,vec3(.33));
    float gx=dot(texture(tex,vec3((uvO+h.xy)/4.5+.5,float(id))).rgb-texture(tex,vec3((uvO-h.xy)/4.5+.5,float(id))).rgb,vec3(.33));
    float gy=dot(texture(tex,vec3((uvO+h.yx)/4.5+.5,float(id))).rgb-texture(tex,vec3((uvO-h.yx)/4.5+.5,float(id))).rgb,vec3(.33));
    nn=normalize(nn-relief*ry(vec3(gx,gy,0.),S[id].w));}
  vec3 l=normalize(vec3(-.55,.75,.72));
  float sh=shade(w+nn*.004,l,id),dif=max(dot(nn,l),0.),dif2=max(dot(nn,normalize(vec3(1.,.25,.15))),0.);
  // entre placas pegadas casi no entra luz
  float ao=1.;if(an.z>.5&&!(id==0&&n.z>0.)&&!(id==N-1&&n.z<0.)){vec2 q=1.-abs(p.xy)/B.xy;float ed=min(q.x*B.x,q.y*B.y);ao=mix(1.,clamp(gap*1.3,.04,1.),smoothstep(-.05,.5,ed));}
  float gr=.45+.55*smoothstep(-1.25,.1,w.y);
  vec3 c=alb*(vec3(1.,.97,.93)*dif*sh*1.55+vec3(.7,.8,1.)*dif2*.5*ao+vec3(.20,.205,.23)*ao*(.7+.3*nn.y)*gr);
  vec3 rf=reflect(d,nn);float fr=.045+.75*pow(1.-max(dot(-d,nn),0.),5.);
  float oc=1.;if(!cheap){int j;vec3 m;float h=hit(w+nn*.01,rf,j,m);if(h<1e4&&j!=id)oc=.12;}
  c+=env(rf)*fr*oc*(1.-kerf);
  c*=1.-.93*kerf;c+=vec3(1.,.95,.86)*glow;return c;}
vec3 ray(vec2 f){
  vec2 q=(f-.5*res)/min(res.y,res.x*1.12);vec3 d=normalize(cam*vec3(q,-foc));
  int id;vec3 n;float t=hit(ro,d,id,n);
  float vig=length((f/res-vec2(.5,.52))*vec2(1.,.9));float ey=f.y/res.y,edge=mix(1.,smoothstep(0.,.3,ey)*smoothstep(1.,.7,ey),pin);vec3 back=bg*bg+vec3(.030,.031,.038)*smoothstep(.75,0.,vig)*edge;
  vec3 c=back;float fy=-1.16;
  if(id>=0)c=surf(ro,d,t,id,n,false);
  else if(d.y<0.){float tf=(fy-ro.y)/d.y;vec3 w=ro+d*tf;
    float s=shade(w,normalize(vec3(-.25,1.,.35)),-1);
    c=back*(.25+.75*s);
    vec3 r2=reflect(d,vec3(0,1,0));int j;vec3 m;float h=hit(w,r2,j,m);
    if(h<1e4)c+=surf(w,r2,h,j,m,true)*.20*exp(-1.5*(w.y+r2.y*h-fy))*mix(1.,smoothstep(0.,.22,ey),pin);
    c=mix(c,back,smoothstep(3.,7.5,length(w.xz)));}
  // el hilo que corta, visto fuera de la piedra
  for(int i=0;i<N-1;i++){if(wire[i]<=0.)continue;vec3 a=vec3(0,cutY[i],S[i].z-B.z);a=ry(vec3(0,cutY[i],0)+vec3(0,0,-B.z),S[i].w)+vec3(S[i].x,0,S[i].z);
    vec3 u=ry(vec3(1,0,0),S[i].w),x=ro-a;float b=dot(d,u),dd=dot(d,x),ee=dot(u,x),den=max(1.-b*b,1e-4);
    float tr=(b*ee-dd)/den,su=(ee-b*dd)/den;if(tr<0.||tr>t+.02)continue;float ds=length(x+d*tr-u*su);
    float L=smoothstep(B.x+.65,B.x*.9,abs(su));float px=tr/foc/min(res.y,res.x*1.12);
    c+=wire[i]*L*vec3(1.,.95,.86)*(smoothstep(px*1.6,0.,ds)*1.1+.10*exp(-ds*38.));}
  return c;}
void main(){
  vec3 c=vec3(0);${(aa === 2 ? [[0.25, 0.25], [-0.25, -0.25]] : [[0.125, 0.375], [-0.375, 0.125], [0.375, -0.125], [-0.125, -0.375]]).map((o) => `c+=ray(gl_FragCoord.xy+vec2(${o}));`).join("")}c/=${aa}.;
  c=c/(1.+max(c-.6,0.)*.75);c=sqrt(max(c,0.));
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  o=vec4(c,1.);}`

const clamp01 = (x) => Math.min(1, Math.max(0, x))
const ramp = (t, a, b) => clamp01((t - a) / (b - a))
const inOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const outExpoish = (x) => 1 - Math.pow(1 - x, 4)

/* Estado de la escena en el segundo t. Es pura: mismo t, mismo cuadro. */
function heroState(t, mx, my) {
    const B = [0.86, 1.12, 0.105]
    const n = SLABS
    const cutY = [], wire = [], own = [], S = []
    for (let i = 0; i < n; i++) {
        const a = 1.3 + i * 0.42
        const p = ramp(t, a, a + 1.15)
        const heal = inOut(ramp(t, 13.4, 14.7)) // al cerrar, los cortes se sellan de abajo hacia arriba
        cutY.push(i < n - 1 ? B[1] + 0.1 - (2 * B[1] + 0.2) * (p * p * (3 - 2 * p) - heal) : 9)
        wire.push(i < n - 1 ? Math.min(ramp(p, 0, 0.06), 1 - ramp(p, 0.95, 1)) : 0)
        const o = 4.7 + i * 0.13
        own.push(i === 0 ? 1 : ramp(t, o, o + 1.3) * (1 - ramp(t, 11.2 + (n - i) * 0.08, 12.5 + (n - i) * 0.08)))
    }
    let gapSum = 0
    for (let i = 0; i < n; i++) {
        const o = outExpoish(ramp(t, 4.5 + i * 0.06, 7.1 + i * 0.06)) * (1 - inOut(ramp(t, 11.2, 13.4)))
        const c = i - (n - 1) / 2
        const breathe = Math.sin((t / LOOP) * Math.PI * 4 + i * 0.9) * 0.022 * o
        S.push(c * -0.02 * o, breathe + (i * 0.035) * o, -c * (2 * B[2] + 0.52 * o), 0.16 * o)
        gapSum += o
    }
    const gap = gapSum / n
    const w = (t / LOOP) * Math.PI * 2
    const yaw = -0.62 - 0.10 * Math.sin(w) - 0.16 * gap + mx * 0.22
    const pitch = 0.27 + 0.03 * gap - my * 0.10
    const dist = 7.9 + 3.7 * gap - 0.25 * Math.sin(w)
    const cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw)
    const side = 0.2 * gap // recentra el abanico de placas
    return {
        B, S, cutY, wire, own, gap, foc: 2.45,
        ro: [dist * cp * sy + side * cy, dist * sp - 0.1, dist * cp * cy - side * sy],
        cam: [cy, 0, -sy, -sp * sy, cp, -sp * cy, cp * sy, sp, cp * cy],
    }
}

/* Copia una foto a la capa de textura: la cara completa al centro y espejos alrededor para los cantos */
function photoTile(img, Z) {
    const c = document.createElement("canvas")
    c.width = c.height = Z
    const x = c.getContext("2d"), w = (1.72 / 4.5) * Z, h = (2.24 / 4.5) * Z
    const k = Math.max(w / img.naturalWidth, h / img.naturalHeight), sw = w / k, sh = h / k
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
        x.save()
        x.translate(Z / 2 + i * w, Z / 2 + j * h)
        x.scale(i ? -1 : 1, j ? -1 : 1)
        x.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, -w / 2 - 0.5, -h / 2 - 0.5, w + 1, h + 1)
        x.restore()
    }
    return c
}

/* Monta la animacion en un <canvas>. Devuelve { render(t), play(), stop(), destroy() }. */
function mountHero(canvas, opts) {
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, preserveDrawingBuffer: !!opts.keep, powerPreference: "high-performance" })
    if (!gl) return null
    const kinds = opts.kinds || [0, 1, 2, 5, 4, 3], n = kinds.length, state = opts.state || ((t) => heroState(((t % LOOP) + LOOP) % LOOP, mx, my))
    let main, tex, dead = false, quality = 1, slow = 0, raf = 0, t0 = 0, now = 0, mx = 0, my = 0, tx = 0, ty = 0
    // Primero se hornean las texturas una sola vez; asi cada cuadro es ligero en el celular
    function init() {
        glTriangle(gl)
        const Z = opts.texSize || (window.innerWidth > 900 ? 1536 : 1024)
        const bake = glProgram(gl, BAKE_FRAG)
        tex = gl.createTexture()
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex)
        gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.floor(Math.log2(Z)) + 1, gl.RGBA8, Z, Z, n + 1)
        const fb = gl.createFramebuffer()
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
        gl.useProgram(bake.pr)
        gl.viewport(0, 0, Z, Z)
        gl.uniform2f(bake.u("res"), Z, Z)
        // la ultima capa es un acercamiento de la primera piedra, para verla de cerca sin que se pixele
        for (let i = 0; i <= n; i++) {
            const k = kinds[i % n]
            gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, tex, 0, i)
            gl.uniform1f(bake.u("span"), i === n ? 1.6 : 4.5)
            gl.uniform1i(bake.u("k"), k)
            gl.uniform2f(bake.u("org"), 3.1 + k * 7.7, 2.4 + k * 3.3)
            gl.drawArrays(gl.TRIANGLES, 0, 3)
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
        gl.deleteFramebuffer(fb)
        gl.generateMipmap(gl.TEXTURE_2D_ARRAY)
        gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
        gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT)
        gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT)
        const an = gl.getExtension("EXT_texture_filter_anisotropic")
        if (an) gl.texParameterf(gl.TEXTURE_2D_ARRAY, an.TEXTURE_MAX_ANISOTROPY_EXT, 8)
        main = glProgram(gl, heroFrag(n, opts.aa || 4))
        ;(opts.photos || []).forEach((src, i) => {
            if (!src || i >= n) return
            const img = new Image()
            img.crossOrigin = "anonymous"
            img.onload = () => {
                if (dead || gl.isContextLost()) return
                gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
                gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex)
                const put = (layer, c) => gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, layer, Z, Z, 1, gl.RGBA, gl.UNSIGNED_BYTE, c)
                const tile = photoTile(img, Z)
                put(i, tile)
                if (i === 0) {
                    const m = document.createElement("canvas"), q = (1.6 / 4.5) * Z
                    m.width = m.height = Z
                    m.getContext("2d").drawImage(tile, (Z - q) / 2, (Z - q) / 2, q, q, 0, 0, Z, Z)
                    put(n, m)
                }
                gl.generateMipmap(gl.TEXTURE_2D_ARRAY)
                render(now)
            }
            img.src = src
        })
    }
    init()
    function render(t) {
        if (gl.isContextLost()) return
        const w = canvas.width, h = canvas.height, s = state(t, w / h, mx, my), u = main.u
        gl.viewport(0, 0, w, h)
        gl.useProgram(main.pr)
        gl.uniform2f(u("res"), w, h)
        gl.uniform3fv(u("bg"), opts.bg || [0.06, 0.055, 0.075])
        gl.uniform3fv(u("ro"), s.ro)
        gl.uniformMatrix3fv(u("cam"), false, s.cam)
        gl.uniform1f(u("foc"), s.foc)
        gl.uniform3fv(u("B"), s.B)
        gl.uniform4fv(u("S"), s.S)
        gl.uniform1fv(u("cutY"), s.cutY)
        gl.uniform1fv(u("own"), s.own)
        gl.uniform1fv(u("wire"), s.wire)
        gl.uniform1f(u("gap"), s.gap)
        gl.uniform1f(u("relief"), opts.relief || 0)
        gl.uniform1f(u("pin"), opts.pin ? 1 : 0)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    function resize() {
        const r = canvas.getBoundingClientRect(), k = Math.min(opts.dpr || 1.5, window.devicePixelRatio || 1)
        // tope de pixeles para que no se trabe en pantallas enormes
        const f = Math.min(1, Math.sqrt((opts.maxPixels || 1.1e6) / Math.max(1, r.width * r.height * k * k))) * quality
        const w = Math.max(2, Math.round(r.width * k * f)), h = Math.max(2, Math.round(r.height * k * f))
        if (w !== canvas.width || h !== canvas.height) { canvas.width = w; canvas.height = h }
        render(now)
    }
    const move = (e) => {
        const r = canvas.getBoundingClientRect()
        tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
        ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
    }
    let last = null
    function frame(ts) {
        const dt = Math.min(100, ts - (t0 || ts))
        // si el equipo no da abasto, baja la resolucion en vez de trabarse
        if (t0 && quality > 0.5) {
            slow = ts - t0 > 30 && last !== null ? slow + 1 : Math.max(0, slow - 0.5)
            if (slow > 14) { quality *= 0.8; slow = 0; resize() }
        }
        t0 = ts
        mx += (tx - mx) * 0.05
        my += (ty - my) * 0.05
        now = opts.clock ? opts.clock(now, dt) : now + (dt / 1000) * (opts.speed || 1)
        const key = now.toFixed(4) + mx.toFixed(3) + my.toFixed(3)
        if (key !== last) render(now)
        last = key
        raf = requestAnimationFrame(frame)
    }
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf) }
    const back = () => { init(); render(now); if (raf) { t0 = 0; raf = requestAnimationFrame(frame) } }
    canvas.addEventListener("webglcontextlost", lost)
    canvas.addEventListener("webglcontextrestored", back)
    if (!opts.still) window.addEventListener("pointermove", move, { passive: true })
    return {
        render: (t) => { now = t; render(t) },
        resize,
        play: () => { if (!raf) { t0 = 0; raf = requestAnimationFrame(frame) } },
        stop: () => { cancelAnimationFrame(raf); raf = 0 },
        destroy: () => {
            dead = true
            cancelAnimationFrame(raf)
            window.removeEventListener("pointermove", move)
            canvas.removeEventListener("webglcontextlost", lost)
            canvas.removeEventListener("webglcontextrestored", back)
            gl.deleteTexture(tex)
            gl.deleteProgram(main.pr)
        },
    }
}

/* Guion del scroll. s = pantallas recorridas. Todo sale de s, asi que al subir se reproduce al reves. */
const STONES_N = 8
const CUT = 2.0, OPEN = 3.35, ROW = 5.0, FIRST = 5.75, STEP = 0.52, LINE = FIRST + STEP * (STONES_N - 1) + 0.45
const LENGTH = LINE + 1.35
const mixn = (a, b, k) => a + (b - a) * k
const smooth = (x) => x * x * (3 - 2 * x)

/* Que piedra esta al frente: se detiene en cada una y corre entre ellas */
function frontStone(s) {
    const q = Math.max(0, Math.min(STONES_N - 1, (s - FIRST) / STEP)), i = Math.floor(q)
    return i + inOut(ramp(q - i, 0.3, 1))
}

/* Camara: [s, giro, inclinacion, ancho y alto que deben caber, desplazamiento x y en pantalla, punto que mira] */
function cameraKeys(wide) {
    const L = 0.085 * STONES_N
    return [
        [0, 0.62, 0.12, 0.85, 0.62, 0, 0, 0.12, 0.16, L],
        [0.9, 0.30, 0.10, 1.25, 0.95, 0, 0, -0.08, 0.02, L],
        [1.95, -0.56, 0.27, 3.3, 3.5, wide ? 0.34 : 0, wide ? 0 : 0.14, 0, 0, 0],
        [3.3, -0.78, 0.25, 3.3, 3.5, wide ? 0.34 : 0, wide ? 0 : 0.14, 0, 0, 0],
        [4.35, -0.92, 0.30, wide ? 6 : 5.3, wide ? 5.5 : 4.6, wide ? -0.03 : -0.02, wide ? -0.07 : -0.05, 0, 0, 0],
        [4.95, -0.86, 0.28, wide ? 6 : 5.3, wide ? 5.5 : 4.6, wide ? -0.03 : -0.02, wide ? -0.07 : -0.05, 0, 0, 0],
        [5.7, 0, 0.07, wide ? 4.4 : 2.35, 3.55, 0, 0.11, 0, 0, 0],
        [LINE - 0.1, 0, 0.07, wide ? 4.4 : 2.35, 3.55, 0, 0.11, 0, 0, 0],
        [LINE + 0.75, 0, 0.17, wide ? 7.6 : 4.5, 3.9, 0, wide ? 0.13 : 0.12, 0, 0, 0],
        [99, 0, 0.17, wide ? 7.6 : 4.5, 3.9, 0, wide ? 0.13 : 0.12, 0, 0, 0],
    ]
}

function scrollState(s, aspect, mx, my) {
    const n = STONES_N, B = [0.86, 1.12, 0.085], wide = aspect > 1
    const cutY = [], wire = [], own = [], S = []
    const open = outExpoish(ramp(s, OPEN, OPEN + 1.0)), u = frontStone(s)
    for (let i = 0; i < n; i++) {
        const p = ramp(s, CUT + i * 0.13, CUT + i * 0.13 + 0.42)
        cutY.push(i < n - 1 ? B[1] + 0.1 - (2 * B[1] + 0.2) * smooth(p) : 9)
        wire.push(i < n - 1 ? Math.min(ramp(p, 0, 0.06), 1 - ramp(p, 0.95, 1)) : 0)
        own.push(i === 0 ? 1 : ramp(s, OPEN + 0.12 + i * 0.05, OPEN + 0.62 + i * 0.05))
        // 1. abanico
        const c = i - (n - 1) / 2
        let at = [0, i * 0.03 * open, -c * (2 * B[2] + 0.44 * open), 0.14 * open]
        // 2. una por una al frente
        const d = i - u, a = Math.abs(d), g = Math.sign(d), near = Math.min(a, 1), far = Math.max(a - 1, 0)
        const row = [-g * (near * 1.62 + far * 0.62), 0, -near * 1.0 - far * 0.42, g * near * 0.72 - 0.10 * (1 - near)]
        const kr = inOut(ramp(s, ROW + i * 0.02, ROW + 0.55 + i * 0.02))
        at = at.map((v, k) => mixn(v, row[k], kr))
        // 3. todas en fila
        const line = wide ? [-c * 0.80, 0, 0, 0.92] : [-c * 0.46, 0, 0, 1.12]
        const kl = inOut(ramp(s, LINE + (n - 1 - i) * 0.03, LINE + 0.6 + (n - 1 - i) * 0.03))
        S.push(...at.map((v, k) => mixn(v, line[k], kl)))
    }
    const K = cameraKeys(wide)
    let i = 0
    while (i < K.length - 2 && s > K[i + 1][0]) i++
    const e = smooth(ramp(s, K[i][0], K[i + 1][0]))
    const v = K[i].map((x, k) => (k === 3 || k === 4 ? Math.exp(mixn(Math.log(x), Math.log(K[i + 1][k]), e)) : mixn(x, K[i + 1][k], e)))
    const yaw = v[1] + mx * 0.10, pitch = v[2] - my * 0.04, foc = 2.45
    const m = Math.min(1, aspect * 1.12) // la misma unidad de pantalla que usa el shader
    const dist = foc * m * Math.max(v[3] / aspect, v[4])
    const cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw)
    const cam = [cy, 0, -sy, -sp * sy, cp, -sp * cy, cp * sy, sp, cp * cy]
    const px = (-v[5] * dist) / foc / m, py = (-v[6] * dist) / foc / m
    const ro = [0, 1, 2].map((k) => v[7 + k] + cam[k] * px + cam[3 + k] * py + cam[6 + k] * dist)
    return { B, S, cutY, wire, own, gap: open, foc, ro, cam }
}

function toRgb(color) {
    const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true })
    c.fillStyle = color
    c.fillRect(0, 0, 1, 1)
    return Array.from(c.getImageData(0, 0, 1, 1).data.slice(0, 3), (v) => v / 255)
}

const LAYERS = [
    { name: "Silver Shadow", text: "Medium grey, fine white veins.", texture: "grey" },
    { name: "Calacatta Oro", text: "Bright white with touches of gold.", texture: "calacatta" },
    { name: "Forest Green", text: "Deep green, a web of light.", texture: "verde" },
    { name: "Amber Onyx", text: "Honey bands that glow.", texture: "onyx" },
    { name: "Nero Marquina", text: "Deep black, white lightning.", texture: "nero" },
    { name: "Travertine Beige", text: "Warm bands, natural pores.", texture: "travertine" },
    { name: "Blue Bahia", text: "Intense blue, clouds of white.", texture: "bahia" },
    { name: "Statuario Venato", text: "Clean white, bold grey strokes.", texture: "statuario" },
]

const CSS = `
.eds{position:relative;width:100%;color:#fff;font-family:Manrope,"Manrope Placeholder",system-ui,sans-serif;text-align:left}
.eds *{box-sizing:border-box}
.eds-pin{position:sticky;top:0;width:100%;height:100vh;height:100svh;overflow:hidden;container-type:size}
.eds canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.eds-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(to top,rgba(10,9,13,.88),rgba(10,9,13,.5) 38%,rgba(10,9,13,0) 72%)}
.eds-cap{position:absolute;opacity:0;pointer-events:none;will-change:opacity,transform}
.eds h2,.eds h3,.eds p{margin:0;text-wrap:balance}
.eds h2,.eds h3{font-weight:500;letter-spacing:-.04em;line-height:1.04;font-size:clamp(42px,min(7.2cqw,13cqh),124px)}
.eds p{font-size:clamp(17px,1.7cqw,24px);line-height:1.4;color:#c9c7d0;margin-top:.7em}
.eds-a{left:5.5cqw;right:5.5cqw;bottom:8cqh}.eds-a h2{max-width:11em}
.eds-b{left:5.5cqw;top:50%;width:42cqw;translate:0 -50%}.eds-b h2,.eds-b h3{font-size:clamp(40px,5.6cqw,92px)}
.eds-c{left:5.5cqw;right:5.5cqw;top:max(11cqh,84px);text-align:center}.eds-c h2{font-size:clamp(38px,min(5.4cqw,10cqh),88px)}
.eds-d{left:5.5cqw;right:5.5cqw;bottom:6cqh;text-align:center}.eds-d h3,.eds-d h2{font-size:clamp(38px,min(6cqw,11cqh),100px)}
.eds-d p{margin-top:.45em}
.eds-cta{display:inline-flex;align-items:center;gap:26px;margin-top:22px;background:#28282c;border-radius:99px;padding:7px 8px 7px 24px;font-size:16px;color:#fff;text-decoration:none;transition:background .25s}
.eds-cta:hover{background:#3a3942}.eds-cta:focus-visible{outline:2px solid #fff;outline-offset:3px}
.eds-cta i{width:42px;height:42px;border-radius:50%;background:#fff;color:#0f0e13;display:grid;place-items:center}
@container (max-aspect-ratio:1/1){.eds-b{top:auto;bottom:8cqh;width:auto;right:5.5cqw;translate:none}.eds-a{bottom:10cqh}}
`

/**
 * Eco de Piedra: scroll animado del bloque de mármol
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1440
 */
export default function MarbleScroll(props) {
    const {
        background = "#101014",
        title = "The adequate materials, to build your vision",
        blockTitle = "It starts as one block.",
        cutTitle = "Then comes the cut.",
        openTitle = "Every layer, a different stone.",
        endTitle = "Which one is yours?",
        ctaText = "Take a look at our catalog",
        ctaLink = "#catalog",
        length = 1,
        stones = LAYERS,
        style,
    } = props
    const root = useRef(null)
    const cv = useRef(null)
    const still = RenderTarget.current() === RenderTarget.canvas
    // siempre ocho placas: si hay menos piedras en la lista, se repiten
    const layers = Array.from({ length: STONES_N }, (_, i) => (stones.length ? stones : LAYERS)[i % (stones.length || LAYERS.length)])
    const looks = layers.map((l) => l.texture + (l.photo?.src || "")).join("|") + background

    // cada texto tiene su ventana: [entra de, a, sale de, a]
    const caps = [
        { k: "a", w: [-1, -0.9, 0.55, 0.95], el: <h2>{title}</h2> },
        { k: "b", w: [1.3, 1.65, 2.05, 2.3], el: <h2>{blockTitle}</h2> },
        { k: "b", w: [2.4, 2.65, 3.2, 3.45], el: <h2>{cutTitle}</h2> },
        { k: "c", w: [3.75, 4.1, 4.85, 5.15], el: <h2>{openTitle}</h2> },
        ...layers.map((l, i) => {
            const at = FIRST + STEP * i
            return { k: "d", w: [at - STEP * 0.3, at - STEP * 0.08, at + STEP * 0.32, at + STEP * 0.52], el: (<><h3>{l.name}</h3><p>{l.text}</p></>) }
        }),
        {
            k: "d", w: [LINE + 0.45, LINE + 0.85, 98, 99], end: true,
            el: (<><h2>{endTitle}</h2>{ctaText && <a className="eds-cta" href={ctaLink}>{ctaText}<i><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" /></svg></i></a>}</>),
        },
    ]
    const windows = caps.map((c) => c.w)

    useEffect(() => {
        const el = root.current
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const els = [...el.querySelectorAll(".eds-cap")], shade = el.querySelector(".eds-shade")
        const goal = () => {
            const pin = el.firstElementChild.nextElementSibling
            return Math.max(0, Math.min(LENGTH, -el.getBoundingClientRect().top / pin.clientHeight / length))
        }
        const paint = (s) => {
            els.forEach((e, i) => {
                const [a, b, c, d] = windows[i], on = smooth(ramp(s, a, b)), off = smooth(ramp(s, c, d))
                const o = on * (1 - off)
                e.style.opacity = o
                e.style.visibility = o < 0.01 ? "hidden" : "visible"
                e.style.transform = calm ? "none" : `translateY(${(1 - on) * 36 - off * 36}px)`
            })
            // sombra para leer el título sobre la piedra; en el celular vuelve con los textos de abajo
            shade.style.opacity = 1 - smooth(ramp(s, 0.6, 1.2))
        }
        let s = still ? 4.6 : goal(), hero = null
        paint(s)
        try {
            hero = mountHero(cv.current, {
                bg: toRgb(background), still: still || calm, keep: still, aa: 2, pin: true, relief: 0.55, maxPixels: 1.6e6,
                kinds: layers.map((l) => Math.max(0, STONE_IDS.indexOf(l.texture))),
                photos: layers.map((l) => l.photo?.src),
                state: scrollState,
                clock: (now, dt) => {
                    const g = goal()
                    s = calm || Math.abs(g - s) < 0.0005 ? g : s + (g - s) * (1 - Math.exp(-dt / 120))
                    paint(s)
                    return s
                },
            })
        } catch (e) {
            console.error("MarbleScroll", e)
        }
        if (!hero) {
            // sin WebGL los textos siguen funcionando
            const f = () => paint(goal())
            window.addEventListener("scroll", f, { passive: true })
            return () => window.removeEventListener("scroll", f)
        }
        hero.render(s)
        const ro = new ResizeObserver(() => hero.resize())
        ro.observe(cv.current)
        const io = new IntersectionObserver(([e]) => (e.isIntersecting && !still ? hero.play() : hero.stop()))
        io.observe(el)
        return () => {
            ro.disconnect()
            io.disconnect()
            hero.destroy()
        }
    }, [looks, length, still])

    return (
        <section ref={root} className="eds" style={{ ...style, background, height: still ? 800 : `${(LENGTH * length + 1) * 100}vh` }}>
            <style>{CSS}</style>
            <div className="eds-pin" style={still ? { height: 800 } : undefined}>
                <canvas key={looks + length} ref={cv} aria-hidden="true" />
                <div className="eds-shade" />
                {caps.map((c, i) => (
                    <div key={i} className={"eds-cap eds-" + c.k} style={c.end ? { pointerEvents: "auto" } : undefined}>{c.el}</div>
                ))}
            </div>
        </section>
    )
}

addPropertyControls(MarbleScroll, {
    title: { type: ControlType.String, title: "Título", defaultValue: "The adequate materials, to build your vision", displayTextArea: true },
    blockTitle: { type: ControlType.String, title: "Bloque", defaultValue: "It starts as one block." },
    cutTitle: { type: ControlType.String, title: "Corte", defaultValue: "Then comes the cut." },
    openTitle: { type: ControlType.String, title: "Apertura", defaultValue: "Every layer, a different stone." },
    endTitle: { type: ControlType.String, title: "Final", defaultValue: "Which one is yours?" },
    ctaText: { type: ControlType.String, title: "Botón", defaultValue: "Take a look at our catalog" },
    ctaLink: { type: ControlType.Link, title: "Enlace", defaultValue: "#catalog" },
    length: { type: ControlType.Number, title: "Duración", defaultValue: 1, min: 0.6, max: 2, step: 0.1 },
    background: { type: ControlType.Color, title: "Fondo", defaultValue: "#101014" },
    stones: {
        type: ControlType.Array,
        title: "Piedras",
        maxCount: 8,
        control: {
            type: ControlType.Object,
            controls: {
                name: { type: ControlType.String, title: "Nombre" },
                text: { type: ControlType.String, title: "Texto" },
                texture: { type: ControlType.Enum, title: "Textura", options: STONE_IDS },
                photo: { type: ControlType.ResponsiveImage, title: "Foto real" },
            },
        },
        defaultValue: LAYERS,
    },
})
