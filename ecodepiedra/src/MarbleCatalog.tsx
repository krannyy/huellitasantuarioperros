// @ts-nocheck
// GENERADO por build.mjs. Edita ecodepiedra/src y vuelve a construir.
import { useEffect, useRef, useState } from "react"
import { addPropertyControls, ControlType } from "framer"

/*@@stones*/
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
