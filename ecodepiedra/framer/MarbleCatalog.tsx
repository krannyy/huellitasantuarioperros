// @ts-nocheck
// GENERADO por build.mjs. Edita ecodepiedra/src y vuelve a construir.
import { useEffect, useMemo, useRef, useState } from "react"
import { addPropertyControls, ControlType } from "framer"

// 187 piedras de la carpeta Catalogo Ecos de Piedra: [archivo, nombre, tono, tipo]
const STONES = [
["adamantium", "Adamantium", "Black"],
["adameus-light", "Adameus Light", "Blue"],
["african-galaxi", "African Galaxi", "Grey"],
["ajax", "Ajax", "White"],
["ala-de-mosca", "Ala de Mosca", "Black"],
["alaska-white", "Alaska White", "White"],
["amarello", "Amarello", "Gold"],
["amarillo-silvestre", "Amarillo Silvestre", "Gold"],
["amarillo-triana", "Amarillo Triana", "Gold"],
["amazon-black", "Amazon Black", "Black"],
["amazzonite", "Amazzonite", "Green"],
["amber-black", "Amber Black", "Black"],
["amber-brown", "Amber Brown", "Brown"],
["arabescaro-carrara", "Arabescaro Carrara", "White"],
["arabescato-cerviola", "Arabescato Cerviola", "White"],
["arabescato-corchia", "Arabescato Corchia", "White"],
["arabescato-estandar", "Arabescato Estandar", "White"],
["arabescato-gris", "Arabescato Gris", "White"],
["arabescato-vision", "Arabescato Vision", "White"],
["arandis", "Arandis", "Brown"],
["arenisca-beige-yellow", "Arenisca Beige Yellow", "Gold", "Sandstone"],
["artesian", "Artesian", "Grey"],
["aspen-white", "Aspen White", "White"],
["atracite-dark", "Atracite Dark", "Black"],
["azul-bahia", "Azul Bahia", "Blue"],
["azul-do-mar", "Azul do Mar", "Blue"],
["azul-lagoa", "Azul Lagoa", "Blue"],
["azul-lisboa", "Azul Lisboa", "Blue"],
["azul-macaubas", "Azul Macaubas", "Blue"],
["azul-valverde", "Azul Valverde", "Blue"],
["azzure", "Azzure", "Blue"],
["baltic-beige", "Baltic Beige", "Cream"],
["baltic-brown", "Baltic Brown", "Brown"],
["bardiglio-imperial", "Bardiglio Imperial", "Grey"],
["bateig-azul", "Bateig Azul", "Blue"],
["bateig-diamante", "Bateig Diamante", "Cream"],
["bateig-fantasia", "Bateig Fantasia", "Cream"],
["bellagio", "Bellagio", "White"],
["biarrits-blue", "Biarrits Blue", "Blue"],
["black-cosmic", "Black Cosmic", "Black"],
["black-emperador", "Black Emperador", "Black"],
["black-macaubas", "Black Macaubas", "Blue"],
["black-marinace", "Black Marinace", "Black"],
["black-marquina", "Black Marquina", "Black"],
["black-mist", "Black Mist", "Black"],
["black-pearl", "Black Pearl", "Black"],
["blanc-du-blanc", "Blanc du Blanc", "White"],
["blanco-absoluto", "Blanco Absoluto", "White"],
["blanco-antico", "Blanco Antico", "White"],
["blanco-artico", "Blanco Artico", "White"],
["blanco-bego", "Blanco Bego", "White"],
["blanco-carrara", "Blanco Carrara", "White"],
["blanco-cristal", "Blanco Cristal", "White"],
["blanco-dallas", "Blanco Dallas", "White"],
["blanco-delicatus", "Blanco Delicatus", "White"],
["blanco-dolomiti", "Blanco Dolomiti", "White"],
["blano-durango", "Blanco Durango", "White"],
["blanco-lasha", "Blanco Lasha", "White"],
["blanco-macael", "Blanco Macael", "White"],
["blanco-mugia", "Blanco Mugia", "White"],
["blanco-namibia", "Blanco Namibia", "White"],
["blanco-nieve", "Blanco Nieve", "White"],
["blanco-nubo", "Blanco Nubo", "White"],
["blanco-perla", "Blanco Perla", "White"],
["blanco-perlino", "Blanco Perlino", "White"],
["blanco-queretaro", "Blanco Queretaro", "White"],
["blanco-roca", "Blanco Roca", "White"],
["blanco-rodas", "Blanco Rodas", "White"],
["blanco-romano", "Blanco Romano", "White"],
["blanco-royal", "Blanco Royal", "White"],
["blanco-thasso", "Blanco Thasso", "White"],
["blanco-toblerone", "Blanco Toblerone", "White"],
["blanco-tulum", "Blanco Tulum", "White"],
["blue-deep", "Blue Deep", "Blue"],
["blue-mare", "Blue Mare", "Blue"],
["blue-night", "Blue Night", "Blue"],
["blue-pearl", "Blue Pearl", "Blue"],
["blue-saviole", "Blue Saviole", "Blue"],
["blue-sodalite", "Blue Sodalite", "Blue"],
["botticino", "Botticino", "White"],
["branco-caravel", "Branco Caravel", "White"],
["brazilian-fiorito", "Brazilian Fiorito", "Brown"],
["brazilian-fosil", "Brazilian Fosil", "Grey"],
["brazilian-yellow", "Brazilian Yellow", "Gold"],
["breccia-capraia", "Breccia Capraia", "Grey"],
["breccia-oniciata", "Breccia Oniciata", "Brown"],
["breccia-rosa", "Breccia Rosa", "Red"],
["breccia-sarda", "Breccia Sarda", "Brown"],
["brown-antique", "Brown Antique", "Brown"],
["butterfly-flameado", "Butterfly Flameado", "White"],
["cafe-latte", "Cafe Latte", "Brown"],
["calacata", "Calacata", "White"],
["calacatta-ap", "Calacatta Ap", "White"],
["calacatta-black", "Calacatta Black", "Black"],
["calacatta-caldia", "Calacatta Caldia", "White"],
["calacatta-cremo", "Calacatta Cremo", "White"],
["calacatta-gold", "Calacatta Gold", "White"],
["calacatta-machia", "Calacatta Machia", "White"],
["calacatta-manhattan-black", "Calacatta Manhattan Black", "Black"],
["calacatta-oro", "Calacatta Oro", "White"],
["calacatta-vagil", "Calacatta Vagil", "White"],
["calacatta-verde", "Calacatta Verde", "Green"],
["calacatta-vermont", "Calacatta Vermont", "White"],
["calacatta-viola", "Calacatta Viola", "White"],
["caledonia", "Caledonia", "Green"],
["caliza-capri", "Caliza Capri", "Cream", "Limestone"],
["caliza-ivory", "Caliza Ivory", "Cream", "Limestone"],
["caliza-moka", "Caliza Moka", "Cream", "Limestone"],
["caliza-niwalla", "Caliza Niwalla", "Cream", "Limestone"],
["caliza-payan", "Caliza Payan", "Cream", "Limestone"],
["cement-tiles-mexican", "Cement Tiles Mexican", "Other", "Cement tile"],
["ciniatus", "Ciniatus", "Grey"],
["corchia-graditti", "Corchia Graditti", "Grey"],
["cosmic-black", "Cosmic Black", "Black"],
["crema-cordoba", "Crema Cordoba", "Cream"],
["crema-del-desierto", "Crema del Desierto", "Cream"],
["crema-delicatus", "Crema Delicatus", "Cream"],
["crema-lisboa", "Crema Lisboa", "Cream"],
["crema-marfil", "Crema Marfil", "Cream"],
["crema-mexicano", "Crema Mexicano", "Cream"],
["cuarcita-esperalda", "Cuarcita Esperalda", "Green", "Quartzite"],
["cuarcita-red-dragon", "Cuarcita Red Dragon", "Red", "Quartzite"],
["delicatus", "Delicatus", "Cream"],
["dimond-galaxy", "Dimond Galaxy", "Grey"],
["dorado-tepeji", "Dorado Tepeji", "Gold"],
["ebony-navada", "Ebony Navada", "Black"],
["equator", "Equator", "Grey"],
["eramosa-cross", "Eramosa Cross", "Black"],
["estatuarietto", "Estatuarietto", "White"],
["g-magma", "G Magma", "Black"],
["galala", "Galala", "Cream"],
["galaxi-white", "Galaxi White", "White"],
["giallo-antico", "Giallo Antico", "Gold"],
["golden-chocolate", "Golden Chocolate", "Brown"],
["golden-marron", "Golden Marron", "Brown"],
["golden-roots", "Golden Roots", "Gold"],
["granito-luserna", "Granito Luserna", "Grey", "Granite"],
["gris-oxford", "Gris Oxford", "Grey"],
["gris-rochelle", "Gris Rochelle", "Grey"],
["grisal", "Grisal", "Grey"],
["ipadema", "Ipadema", "White"],
["jerusalem", "Jerusalem", "Brown"],
["juparana", "Juparana", "Gold"],
["kashmire-white", "Kashmire White", "White"],
["kiknos", "Kiknos", "White"],
["magma-gold", "Magma Gold", "Gold"],
["maracuya", "Maracuya", "Gold"],
["marron-cohiba", "Marron Cohiba", "Brown"],
["marron-emperador-dark", "Marron Emperador Dark", "Brown"],
["marron-emperador-light", "Marron Emperador Light", "Brown"],
["matrix", "Matrix", "Grey"],
["metalicus", "Metalicus", "Grey"],
["mondariz", "Mondariz", "White"],
["negro-absoluto", "Negro Absoluto", "Black"],
["negro-angola", "Negro Angola", "Black"],
["negro-basaltico", "Negro Basaltico", "Black"],
["negro-davola", "Negro Davola", "Black"],
["negro-impala", "Negro Impala", "Black"],
["negro-monterrey", "Negro Monterrey", "Black"],
["negro-portoro", "Negro Portoro", "Black"],
["negro-queretaro", "Negro Queretaro", "Black"],
["negro-saaren", "Negro Saaren", "Black"],
["negro-san-gabriel", "Negro San Gabriel", "Black"],
["negro-zimbabwe", "Negro Zimbabwe", "Black"],
["nestos-comercial", "Nestos Comercial", "White"],
["new-port-laurent", "New Port Laurent", "Black"],
["ojinaga", "Ojinaga", "Cream"],
["onicciata-green", "Onicciata Green", "Green", "Onyx"],
["onix-capuchino", "Onix Capuchino", "Brown", "Onyx"],
["onix-verde", "Onix Verde", "Green", "Onyx"],
["onix-white", "Onix White", "White", "Onyx"],
["onix-yellow", "Onix Yellow", "Gold", "Onyx"],
["ornamental", "Ornamental", "Gold"],
["palissandro", "Palissandro", "Brown"],
["palomino", "Palomino", "Brown"],
["panda-white", "Panda White", "White"],
["petrified-wood", "Petrified Wood", "Brown", "Petrified wood"],
["piacentina-negra", "Piacentina Negra", "Black"],
["pietra-antea", "Pietra Antea", "Grey"],
["pietra-del-cardoso", "Pietra del Cardoso", "Grey"],
["pietra-grey", "Pietra Grey", "Grey"],
["potro-gold", "Potro Gold", "Gold"],
["rain-forest-brown", "Rain Forest Brown", "Brown"],
["rain-forest-green", "Rain Forest Green", "Green"],
["recinto-gris", "Recinto Gris", "Grey"],
["recinto-negro", "Recinto Negro", "Black"],
["rojo-kalahari", "Rojo Kalahari", "Red"],
].map(([file, name, tone, type = ""]) => ({ file, name, tone, type }))

const TONES = ["White", "Cream", "Grey", "Black", "Brown", "Gold", "Blue", "Green", "Red", "Other"]
const PAGE = 24

function Photo({ base, stone, big }) {
    const [on, setOn] = useState(false)
    return (
        <img
            src={`${base}/${big ? "l" : "s"}/${stone.file}.webp`}
            alt={big ? stone.name : ""}
            loading={big ? "eager" : "lazy"}
            decoding="async"
            className={on ? "on" : undefined}
            onLoad={() => setOn(true)}
        />
    )
}

const CSS = `
.edp{box-sizing:border-box;--bg:#101014;--ink:#fff;--mut:#a5a3ad;--pill:#28282c;container-type:inline-size;width:100%;color:var(--ink);font-family:Manrope,"Manrope Placeholder",system-ui,sans-serif;font-size:16px;line-height:1.5;text-align:left}
.edp *{box-sizing:border-box;min-width:0}
.edp button,.edp a{font:inherit;color:inherit;text-decoration:none;cursor:pointer}
.edp :focus-visible{outline:2px solid #fff;outline-offset:3px}
.edp-badge{display:inline-flex;align-items:center;gap:10px;background:var(--pill);border-radius:99px;padding:5px 14px;font-size:13px;color:#d6d5db}
.edp-badge::before{content:"";width:7px;height:7px;border-radius:2px;background:#fff}
.edp h2{font-weight:500;font-size:clamp(34px,5.2cqi,60px);line-height:1.12;letter-spacing:-.03em;margin:14px 0 0;max-width:15em;text-wrap:balance}
.edp-bar{display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px;margin:32px 0 28px}
.edp-tones{display:flex;flex-wrap:wrap;gap:8px}
.edp-find{position:relative;flex:0 1 300px;margin-left:auto}
.edp-find input{width:100%;min-height:44px;border:0;border-radius:99px;background:var(--pill);color:#fff;font:inherit;font-size:15px;padding:0 18px 0 44px;outline:none}
.edp-find input::placeholder{color:var(--mut)}
.edp-find input:focus-visible{outline:2px solid #fff;outline-offset:2px}
.edp-find svg{position:absolute;left:16px;top:50%;transform:translateY(-50%);color:var(--mut)}
.edp-count{color:var(--mut);font-size:14px;margin:0 0 18px}
.edp-more{display:flex;justify-content:center;margin-top:40px}
.edp-more button{border:0;border-radius:99px;background:#fff;color:#101014;min-height:48px;padding:0 28px;font-size:15px;font-weight:500}
.edp-more button:hover{background:#e4e3e8}
.edp-none{color:var(--mut);padding:40px 0}
.edp-pic img{opacity:0;transition:opacity .5s,transform .9s cubic-bezier(.16,1,.3,1)}
.edp-pic img.on,.edp-big img{opacity:1}
.edp-tones button{border:0;border-radius:99px;background:var(--pill);padding:0 20px;min-height:44px;font-size:15px;transition:background .25s,color .25s}
.edp-tones button:hover{background:#37363e}
.edp-tones button[aria-pressed=true]{background:#fff;color:#101014}
.edp-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:32px 16px;list-style:none;margin:0;padding:0}
.edp-card{display:block;width:100%;border:0;background:none;padding:0;text-align:left}
.edp-pic{display:block;position:relative;aspect-ratio:4/5;border-radius:10px;overflow:hidden;background:#1b1a20}
.edp-pic canvas,.edp-pic img,.edp-big canvas,.edp-big img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.edp-pic canvas,.edp-pic img{transition:transform .9s cubic-bezier(.16,1,.3,1)}
.edp-card:hover .edp-pic>*:first-child{transform:scale(1.06)}
.edp-go{position:absolute;right:12px;bottom:12px;width:40px;height:40px;border-radius:50%;background:#fff;color:#101014;display:grid;place-items:center;transition:transform .4s cubic-bezier(.16,1,.3,1)}
.edp-card:hover .edp-go{transform:rotate(45deg)}
.edp-name{display:block;font-size:18px;font-weight:500;letter-spacing:-.01em;margin-top:12px}
.edp-sub{display:block;color:var(--mut);font-size:14px}
.edp-dlg{border:0;padding:0;background:#19181e;color:#fff;border-radius:14px;width:min(980px,calc(100vw - 32px));max-width:none;max-height:calc(100dvh - 32px);overflow:auto;margin:auto}
.edp-dlg::backdrop{background:rgba(8,7,11,.78)}
.edp-in{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}
.edp-big{position:relative;min-height:min(560px,70dvh);background:#28282c}
.edp-info{padding:32px;display:flex;flex-direction:column;align-items:flex-start}
.edp-info h3{font-weight:500;font-size:36px;line-height:1.1;letter-spacing:-.03em;margin:auto 0 14px}
.edp-info p{margin:0;color:#c9c7d0}
.edp-info dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 24px;margin:24px 0 32px;font-size:15px}
.edp-info dt{color:var(--mut)}.edp-info dd{margin:0}
.edp .edp-cta{display:inline-flex;align-items:center;gap:22px;background:#2c2b32;border-radius:99px;padding:6px 6px 6px 22px;font-size:15px;transition:background .25s}
.edp .edp-cta:hover{background:#3a3942}
.edp-cta i{width:40px;height:40px;border-radius:50%;background:#fff;color:#101014;display:grid;place-items:center}
.edp-nav{display:flex;gap:8px;align-self:stretch;margin-bottom:28px}
.edp-nav button{width:44px;height:44px;border-radius:50%;border:0;background:#2c2b32;display:grid;place-items:center}
.edp-nav button:hover{background:#3a3942}
.edp-nav button:last-child{margin-left:auto}
@container (max-width:1000px){.edp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@container (max-width:680px){.edp-find{flex-basis:100%;margin-left:0}.edp-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 12px}.edp-name{font-size:16px}}
@media(max-width:720px){.edp-in{grid-template-columns:minmax(0,1fr)}.edp-big{min-height:38dvh}.edp-info{padding:20px}.edp-info h3{margin-top:0;font-size:30px}}
@media(prefers-reduced-motion:reduce){.edp *{transition:none!important}}
`
const Icon = ({ d }) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const ARROW = "M4 12 12 4M5.5 4H12v6.5"

/**
 * Eco de Piedra: catálogo con las fotos reales
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1280
 */
export default function MarbleCatalog(props) {
    const {
        badge = "Catalog",
        title = "Find the stone for your project",
        search = "Search a stone",
        more = "Show more",
        ctaText = "Ask about this stone",
        ctaLink = "#contact",
        photos = "https://ecodepiedra-fotos.pages.dev",
        background = "#101014",
        padding = 64,
        style,
    } = props
    const base = photos.replace(/\/+$/, "")
    const [tone, setTone] = useState("All")
    const [q, setQ] = useState("")
    const [shown, setShown] = useState(PAGE)
    const [open, setOpen] = useState(-1)
    const dlg = useRef(null)
    const norm = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    const list = useMemo(() => {
        const k = norm(q.trim())
        return STONES.filter((s) => (tone === "All" || s.tone === tone) && (!k || norm(s.name).includes(k)))
    }, [tone, q])
    const tones = ["All", ...TONES.filter((t) => STONES.some((s) => s.tone === t))]
    const cur = list[open]
    const step = (d) => setOpen((open + d + list.length) % list.length)
    useEffect(() => setShown(PAGE), [tone, q])
    useEffect(() => {
        if (cur && !dlg.current.open) dlg.current.showModal()
    }, [cur])
    // precarga la foto siguiente para que la flecha sea instantánea
    useEffect(() => {
        if (!cur) return
        const n = list[(open + 1) % list.length]
        if (n) new Image().src = `${base}/l/${n.file}.webp`
    }, [open, list, base])
    const close = () => dlg.current.close()
    return (
        <section className="edp" style={{ ...style, background, padding: `${padding}px clamp(20px, 5vw, ${padding}px)` }}>
            <style>{CSS}</style>
            {badge && <span className="edp-badge">{badge}</span>}
            <h2>{title}</h2>
            <div className="edp-bar">
                <div className="edp-tones" role="group" aria-label="Filter by tone">
                    {tones.map((t) => (
                        <button key={t} type="button" aria-pressed={t === tone} onClick={() => setTone(t)}>{t}</button>
                    ))}
                </div>
                <label className="edp-find">
                    <Icon d="M7 12.5A5.5 5.5 0 1 0 7 1.5a5.5 5.5 0 0 0 0 11ZM11 11l3.5 3.5" />
                    <input type="search" value={q} placeholder={search} aria-label={search} onChange={(e) => setQ(e.target.value)} />
                </label>
            </div>
            <p className="edp-count" aria-live="polite">{list.length} {list.length === 1 ? "stone" : "stones"}</p>
            {list.length === 0 && <p className="edp-none">No stones match “{q}”.</p>}
            <ul className="edp-grid">
                {list.slice(0, shown).map((s, i) => (
                    <li key={s.file}>
                        <button type="button" className="edp-card" onClick={() => setOpen(i)}>
                            <span className="edp-pic">
                                <Photo base={base} stone={s} />
                                <span className="edp-go"><Icon d={ARROW} /></span>
                            </span>
                            <span className="edp-name">{s.name}</span>
                            <span className="edp-sub">{[s.tone, s.type].filter(Boolean).join(" · ")}</span>
                        </button>
                    </li>
                ))}
            </ul>
            {shown < list.length && (
                <div className="edp-more">
                    <button type="button" onClick={() => setShown(shown + PAGE)}>{more} ({list.length - shown})</button>
                </div>
            )}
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
                        <div className="edp-big"><Photo key={cur.file} base={base} stone={cur} big /></div>
                        <div className="edp-info">
                            <div className="edp-nav">
                                <button type="button" aria-label="Previous stone" onClick={() => step(-1)}><Icon d="M10 3 5 8l5 5" /></button>
                                <button type="button" aria-label="Next stone" onClick={() => step(1)}><Icon d="m6 3 5 5-5 5" /></button>
                                <button type="button" aria-label="Close" onClick={close}><Icon d="m4 4 8 8M12 4l-8 8" /></button>
                            </div>
                            <h3>{cur.name}</h3>
                            <dl>
                                <dt>Tone</dt><dd>{cur.tone}</dd>
                                {cur.type && (<><dt>Type</dt><dd>{cur.type}</dd></>)}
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
    search: { type: ControlType.String, title: "Buscador", defaultValue: "Search a stone" },
    more: { type: ControlType.String, title: "Cargar más", defaultValue: "Show more" },
    ctaText: { type: ControlType.String, title: "Botón", defaultValue: "Ask about this stone" },
    ctaLink: { type: ControlType.Link, title: "Enlace", defaultValue: "#contact" },
    photos: { type: ControlType.String, title: "Sitio de fotos", defaultValue: "https://ecodepiedra-fotos.pages.dev" },
    background: { type: ControlType.Color, title: "Fondo", defaultValue: "#101014" },
    padding: { type: ControlType.Number, title: "Margen", defaultValue: 64, min: 0, max: 200, step: 4, unit: "px" },
})
