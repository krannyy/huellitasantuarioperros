// @ts-nocheck
// GENERADO por build.mjs. Edita ecodepiedra/src y vuelve a construir.
import { useEffect, useRef, useState } from "react"
import { addPropertyControls, ControlType } from "framer"

/* Texturas de piedra por código (GLSL). Las usan la animación y el catálogo. */
const STONE_IDS = ["grey", "calacatta", "verde", "rosso", "nero", "siena", "travertine", "crema", "emperador", "statuario", "carnico", "rosa"]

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
  }else{ // rosa
    vec2 q=rot(.5)*p*vec2(1.,.6);
    o=mix(vec3(.70,.47,.40),vec3(.90,.75,.68),smoothstep(.25,.72,c*.7+g*.3));
    o=mix(o,vec3(.96,.90,.86),.6*vein(q*1.8,.07,2.));o=mix(o,vec3(.45,.27,.25),.55*vein(q*2.4,.018,5.));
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

/* Un solo contexto WebGL dibuja todas las texturas y las copia a cada tarjeta */
let baker = null
function drawStone(canvas, kind, w, h, span) {
    if (!baker || baker.gl.isContextLost()) {
        const gl = document.createElement("canvas").getContext("webgl2", { preserveDrawingBuffer: true })
        if (!gl) return
        glTriangle(gl)
        baker = { gl, prog: glProgram(gl, BAKE_FRAG) }
        gl.useProgram(baker.prog.pr)
    }
    const { gl, prog } = baker
    const i = Math.max(0, STONE_IDS.indexOf(kind))
    gl.canvas.width = canvas.width = w
    gl.canvas.height = canvas.height = h
    gl.viewport(0, 0, w, h)
    gl.uniform2f(prog.u("res"), w, h)
    gl.uniform1f(prog.u("span"), span)
    gl.uniform1i(prog.u("k"), i)
    gl.uniform2f(prog.u("org"), 3.1 + i * 7.7, 2.4 + i * 3.3)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    canvas.getContext("2d").drawImage(gl.canvas, 0, 0)
}

function Slab({ stone, w, h, span }) {
    const ref = useRef(null)
    const src = stone.photo?.src
    useEffect(() => {
        const el = ref.current
        if (src || !el) return
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return
            io.disconnect()
            drawStone(el, stone.texture, w, h, span)
        }, { rootMargin: "300px" })
        io.observe(el)
        return () => io.disconnect()
    }, [src, stone.texture, w, h, span])
    return src ? <img src={src} alt="" loading="lazy" /> : <canvas ref={ref} aria-hidden="true" />
}

const TONES = ["White", "Grey", "Black", "Warm", "Color"]
const STONES = [
    { name: "Bardiglio", tone: "Grey", type: "Marble", origin: "Italy", texture: "grey", text: "Medium grey ground crossed by fine white veins. The calm base for kitchens and baths." },
    { name: "Calacatta Gold", tone: "White", type: "Marble", origin: "Italy", texture: "calacatta", text: "Bright white with wide grey movement and touches of gold. Made to be the centrepiece." },
    { name: "Nero Marquina", tone: "Black", type: "Marble", origin: "Spain", texture: "nero", text: "Deep black with sharp white lightning. High contrast for bars, fireplaces and stairs." },
    { name: "Verde Guatemala", tone: "Color", type: "Marble", origin: "India", texture: "verde", text: "Dark forest green with a lighter web of veins. Strong character on a single wall." },
    { name: "Travertine", tone: "Warm", type: "Travertine", origin: "Mexico", texture: "travertine", text: "Warm horizontal bands with natural pores. At home on floors, facades and terraces." },
    { name: "Statuario", tone: "White", type: "Marble", origin: "Italy", texture: "statuario", text: "Clean white with soft, bold grey strokes. Classic for bathrooms and large slabs." },
    { name: "Rosso Levanto", tone: "Color", type: "Marble", origin: "Italy", texture: "rosso", text: "Wine red broken by white and dark veins. Rich in small, precise pieces." },
    { name: "Grigio Carnico", tone: "Grey", type: "Marble", origin: "Italy", texture: "carnico", text: "Charcoal grey with bright diagonal veins. Elegant on islands and counters." },
    { name: "Crema Marfil", tone: "Warm", type: "Marble", origin: "Spain", texture: "crema", text: "Even, creamy beige. Brings light to floors and wide spaces." },
    { name: "Giallo Siena", tone: "Warm", type: "Marble", origin: "Italy", texture: "siena", text: "Golden yellow with brown fractures. A warm accent with a long history." },
    { name: "Emperador Dark", tone: "Warm", type: "Marble", origin: "Spain", texture: "emperador", text: "Chocolate brown with a net of light veins. Deep and cosy for vanities and studies." },
    { name: "Rosa Portogallo", tone: "Color", type: "Marble", origin: "Portugal", texture: "rosa", text: "Soft pink with cream and grey veins. Delicate, never flat." },
]

const CSS = `
.edp{--bg:#0f0e13;--ink:#fff;--mut:#a5a3ad;--pill:#26252b;container-type:inline-size;width:100%;color:var(--ink);font-family:Manrope,"Manrope Placeholder",system-ui,sans-serif;font-size:16px;line-height:1.5;text-align:left}
.edp *{box-sizing:border-box;min-width:0}
.edp button,.edp a{font:inherit;color:inherit;text-decoration:none;cursor:pointer}
.edp :focus-visible{outline:2px solid #fff;outline-offset:3px}
.edp-badge{display:inline-flex;align-items:center;gap:10px;background:var(--pill);border-radius:99px;padding:5px 14px;font-size:13px;color:#d6d5db}
.edp-badge::before{content:"";width:7px;height:7px;border-radius:2px;background:#fff}
.edp h2{font-weight:500;font-size:clamp(34px,5.2cqi,60px);line-height:1.12;letter-spacing:-.03em;margin:14px 0 0;max-width:15em;text-wrap:balance}
.edp-tones{display:flex;flex-wrap:wrap;gap:8px;margin:32px 0 28px}
.edp-tones button{border:0;border-radius:99px;background:var(--pill);padding:0 20px;min-height:44px;font-size:15px;transition:background .25s,color .25s}
.edp-tones button:hover{background:#37363e}
.edp-tones button[aria-pressed=true]{background:#fff;color:#0f0e13}
.edp-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:32px 16px;list-style:none;margin:0;padding:0}
.edp-card{display:block;width:100%;border:0;background:none;padding:0;text-align:left}
.edp-pic{display:block;position:relative;aspect-ratio:4/5;border-radius:10px;overflow:hidden;background:#1b1a20}
.edp-pic canvas,.edp-pic img,.edp-big canvas,.edp-big img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.edp-pic canvas,.edp-pic img{transition:transform .9s cubic-bezier(.16,1,.3,1)}
.edp-card:hover .edp-pic>*:first-child{transform:scale(1.06)}
.edp-go{position:absolute;right:12px;bottom:12px;width:40px;height:40px;border-radius:50%;background:#fff;color:#0f0e13;display:grid;place-items:center;transition:transform .4s cubic-bezier(.16,1,.3,1)}
.edp-card:hover .edp-go{transform:rotate(45deg)}
.edp-name{display:block;font-size:18px;font-weight:500;letter-spacing:-.01em;margin-top:12px}
.edp-sub{display:block;color:var(--mut);font-size:14px}
.edp-dlg{border:0;padding:0;background:#19181e;color:#fff;border-radius:14px;width:min(980px,calc(100vw - 32px));max-width:none;max-height:calc(100dvh - 32px);overflow:auto;margin:auto}
.edp-dlg::backdrop{background:rgba(8,7,11,.78)}
.edp-in{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}
.edp-big{position:relative;min-height:min(560px,70dvh);background:#26252b}
.edp-info{padding:32px;display:flex;flex-direction:column;align-items:flex-start}
.edp-info h3{font-weight:500;font-size:36px;line-height:1.1;letter-spacing:-.03em;margin:auto 0 14px}
.edp-info p{margin:0;color:#c9c7d0}
.edp-info dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 24px;margin:24px 0 32px;font-size:15px}
.edp-info dt{color:var(--mut)}.edp-info dd{margin:0}
.edp .edp-cta{display:inline-flex;align-items:center;gap:22px;background:#2c2b32;border-radius:99px;padding:6px 6px 6px 22px;font-size:15px;transition:background .25s}
.edp .edp-cta:hover{background:#3a3942}
.edp-cta i{width:40px;height:40px;border-radius:50%;background:#fff;color:#0f0e13;display:grid;place-items:center}
.edp-nav{display:flex;gap:8px;align-self:stretch;margin-bottom:28px}
.edp-nav button{width:44px;height:44px;border-radius:50%;border:0;background:#2c2b32;display:grid;place-items:center}
.edp-nav button:hover{background:#3a3942}
.edp-nav button:last-child{margin-left:auto}
@container (max-width:1000px){.edp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@container (max-width:680px){.edp-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 12px}.edp-name{font-size:16px}}
@media(max-width:720px){.edp-in{grid-template-columns:minmax(0,1fr)}.edp-big{min-height:38dvh}.edp-info{padding:20px}.edp-info h3{margin-top:0;font-size:30px}}
@media(prefers-reduced-motion:reduce){.edp *{transition:none!important}}
`
const Icon = ({ d }) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const ARROW = "M4 12 12 4M5.5 4H12v6.5"

/**
 * Eco de Piedra: catálogo de mármol
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1280
 */
export default function MarbleCatalog(props) {
    const { badge = "Catalog", title = "Find the stone for your project", stones = STONES, ctaText = "Ask about this stone", ctaLink = "#contact", style } = props
    const [tone, setTone] = useState("All")
    const [open, setOpen] = useState(-1)
    const dlg = useRef(null)
    const list = stones.filter((s) => tone === "All" || s.tone === tone)
    const tones = ["All", ...TONES.filter((t) => stones.some((s) => s.tone === t))]
    const cur = list[open]
    const step = (d) => setOpen((open + d + list.length) % list.length)
    useEffect(() => {
        if (cur && !dlg.current.open) dlg.current.showModal()
    }, [cur])
    const close = () => dlg.current.close()
    return (
        <section className="edp" style={style}>
            <style>{CSS}</style>
            {badge && <span className="edp-badge">{badge}</span>}
            <h2>{title}</h2>
            <div className="edp-tones" role="group" aria-label="Filter by tone">
                {tones.map((t) => (
                    <button key={t} type="button" aria-pressed={t === tone} onClick={() => setTone(t)}>{t}</button>
                ))}
            </div>
            <ul className="edp-grid">
                {list.map((s, i) => (
                    <li key={s.name + i}>
                        <button type="button" className="edp-card" onClick={() => setOpen(i)}>
                            <span className="edp-pic">
                                <Slab stone={s} w={560} h={700} span={2} />
                                <span className="edp-go"><Icon d={ARROW} /></span>
                            </span>
                            <span className="edp-name">{s.name}</span>
                            <span className="edp-sub">{[s.type, s.origin].filter(Boolean).join(", ")}</span>
                        </button>
                    </li>
                ))}
            </ul>
            <dialog
                ref={dlg}
                className="edp-dlg"
                aria-label={cur?.name}
                onClose={() => setOpen(-1)}
                onClick={(e) => e.target === dlg.current && close()}
                onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1) }}
            >
                {cur && (
                    <div className="edp-in">
                        <div className="edp-big"><Slab key={cur.name} stone={cur} w={1100} h={1200} span={3} /></div>
                        <div className="edp-info">
                            <div className="edp-nav">
                                <button type="button" aria-label="Previous stone" onClick={() => step(-1)}><Icon d="M10 3 5 8l5 5" /></button>
                                <button type="button" aria-label="Next stone" onClick={() => step(1)}><Icon d="m6 3 5 5-5 5" /></button>
                                <button type="button" aria-label="Close" onClick={close}><Icon d="m4 4 8 8M12 4l-8 8" /></button>
                            </div>
                            <h3>{cur.name}</h3>
                            <p>{cur.text}</p>
                            <dl>
                                <dt>Type</dt><dd>{cur.type}</dd>
                                <dt>Origin</dt><dd>{cur.origin}</dd>
                                <dt>Tone</dt><dd>{cur.tone}</dd>
                            </dl>
                            <a className="edp-cta" href={ctaLink} onClick={close}>{ctaText}<i><Icon d={ARROW} /></i></a>
                        </div>
                    </div>
                )}
            </dialog>
        </section>
    )
}

addPropertyControls(MarbleCatalog, {
    badge: { type: ControlType.String, title: "Etiqueta", defaultValue: "Catalog" },
    title: { type: ControlType.String, title: "Título", defaultValue: "Find the stone for your project" },
    ctaText: { type: ControlType.String, title: "Botón", defaultValue: "Ask about this stone" },
    ctaLink: { type: ControlType.Link, title: "Enlace", defaultValue: "#contact" },
    stones: {
        type: ControlType.Array,
        title: "Piedras",
        control: {
            type: ControlType.Object,
            controls: {
                name: { type: ControlType.String, title: "Nombre" },
                photo: { type: ControlType.ResponsiveImage, title: "Foto real" },
                texture: { type: ControlType.Enum, title: "Textura", options: STONE_IDS },
                tone: { type: ControlType.Enum, title: "Tono", options: TONES },
                type: { type: ControlType.String, title: "Tipo" },
                origin: { type: ControlType.String, title: "Origen" },
                text: { type: ControlType.String, title: "Texto", displayTextArea: true },
            },
        },
        defaultValue: STONES,
    },
})
