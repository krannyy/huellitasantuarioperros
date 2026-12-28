// node build.mjs  ->  arma framer/*.tsx, cada archivo completo y listo para pegar en Framer
import { readFileSync, writeFileSync, mkdirSync } from "node:fs"
const at = (p) => new URL(p, import.meta.url)
mkdirSync(at("framer/"), { recursive: true })
for (const name of ["MarbleScroll", "MarbleCatalog", "MarbleHero"]) {
    const out = readFileSync(at(`src/${name}.tsx`), "utf8").replace(/\/\*@@(\w+)\*\//g, (_, f) => readFileSync(at(`src/${f}.js`), "utf8"))
    writeFileSync(at(`framer/${name}.tsx`), out)
}
