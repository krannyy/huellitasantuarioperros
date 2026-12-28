// @ts-nocheck
// GENERADO por build.mjs. Edita ecodepiedra/src y vuelve a construir.
import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

/*@@stones*/
/*@@hero*/
function toRgb(color) {
    const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true })
    c.fillStyle = color
    c.fillRect(0, 0, 1, 1)
    return Array.from(c.getImageData(0, 0, 1, 1).data.slice(0, 3), (v) => v / 255)
}

/**
 * Eco de Piedra: bloque de mármol que se corta y se separa en placas
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 * @framerIntrinsicWidth 620
 * @framerIntrinsicHeight 740
 */
export default function MarbleHero(props) {
    const { background = "#0F0E13", speed = 1, radius = 10, label = "A grey marble block is cut and opens into six different stones", style } = props
    const ref = useRef(null)
    useEffect(() => {
        const canvas = ref.current
        // En el lienzo de Framer y con "reducir movimiento" se muestra un cuadro fijo
        const still = RenderTarget.current() === RenderTarget.canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches
        let hero = null
        try {
            hero = mountHero(canvas, { bg: toRgb(background), speed, still, keep: still })
        } catch (e) {
            console.error("MarbleHero", e)
        }
        if (!hero) return
        hero.render(still ? 8 : 0)
        const ro = new ResizeObserver(() => hero.resize())
        ro.observe(canvas)
        // Se pausa cuando no está a la vista
        const io = new IntersectionObserver(([e]) => (e.isIntersecting && !still ? hero.play() : hero.stop()))
        io.observe(canvas)
        return () => {
            ro.disconnect()
            io.disconnect()
            hero.destroy()
        }
    }, [background, speed])
    return (
        <div role="img" aria-label={label} style={{ width: "100%", height: "100%", overflow: "hidden", borderRadius: radius, background, ...style }}>
            <canvas key={background + speed} ref={ref} style={{ width: "100%", height: "100%", display: "block" }} />
        </div>
    )
}

addPropertyControls(MarbleHero, {
    background: { type: ControlType.Color, title: "Fondo", defaultValue: "#0F0E13" },
    speed: { type: ControlType.Number, title: "Velocidad", defaultValue: 1, min: 0.3, max: 2, step: 0.1 },
    radius: { type: ControlType.Number, title: "Esquinas", defaultValue: 10, min: 0, max: 60 },
    label: { type: ControlType.String, title: "Descripción", defaultValue: "A grey marble block is cut and opens into six different stones" },
})
