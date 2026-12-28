// @ts-nocheck
// GENERADO por build.mjs. Edita ecodepiedra/src y vuelve a construir.
import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

/*@@stones*/
/*@@hero*/
/*@@scroll*/
function toRgb(color) {
    const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true })
    c.fillStyle = color
    c.fillRect(0, 0, 1, 1)
    return Array.from(c.getImageData(0, 0, 1, 1).data.slice(0, 3), (v) => v / 255)
}

const LAYERS = [
    { name: "Bardiglio", text: "Medium grey, fine white veins.", texture: "grey" },
    { name: "Calacatta Gold", text: "Bright white with touches of gold.", texture: "calacatta" },
    { name: "Verde Guatemala", text: "Forest green, a web of light.", texture: "verde" },
    { name: "Giallo Siena", text: "Golden, with brown fractures.", texture: "siena" },
    { name: "Nero Marquina", text: "Deep black, white lightning.", texture: "nero" },
    { name: "Travertine", text: "Warm bands, natural pores.", texture: "travertine" },
    { name: "Rosso Levanto", text: "Wine red, broken by white.", texture: "rosso" },
    { name: "Emperador Dark", text: "Chocolate, a net of fine veins.", texture: "emperador" },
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
.eds-cta{display:inline-flex;align-items:center;gap:26px;margin-top:22px;background:#2c2b32;border-radius:99px;padding:7px 8px 7px 24px;font-size:16px;color:#fff;text-decoration:none;transition:background .25s}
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
        background = "#0F0E13",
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
    background: { type: ControlType.Color, title: "Fondo", defaultValue: "#0F0E13" },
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
