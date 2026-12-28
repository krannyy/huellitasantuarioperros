# Eco de Piedra: scroll animado y catálogo de mármol

Componentes de código para Framer. No usan librerías ni archivos externos.

| Archivo | Qué es |
| --- | --- |
| `framer/MarbleScroll.tsx` | **El principal.** Animación controlada por el scroll: textura de cerca, bloque gris, corte, ocho piedras una por una y botón al catálogo. |
| `framer/MarbleCatalog.tsx` | Catálogo con las 187 fotos reales, buscador, filtros por tono, cargar más y ventana de detalle. |
| `fotos/` | Las 187 fotos en WebP (`s/` miniatura de 640 px, `l/` grande de 1280 px). Se publican en Cloudflare Pages. |
| `piedras.csv` | Lista para revisar nombres, tonos y tipos. |
| `framer/MarbleHero.tsx` | Alternativa: versión corta que se repite sola (15 s), para un panel. |
| `video/marble.mp4` | La versión corta en video (720 × 860, sin audio). |

## Ponerlos en Framer

1. **Assets → Code → + → New Code File**, con el nombre `MarbleScroll.tsx`. Borra el ejemplo y pega el archivo completo.
2. Arrastra el componente al inicio de la página, con ancho **Fill** y alto **Auto**. Reemplaza la sección actual, porque ya trae tu título. El menú y el logo van encima.
3. **Importante:** todos los marcos que lo contienen deben tener **Overflow: Visible**. Con Hidden, la animación no se queda fija al bajar.
4. Repite con `MarbleCatalog.tsx` debajo, con ancho **Fill** y alto **Auto**. Ponle a esa sección el ancla `catalog`, que es a donde lleva el botón final.
5. El botón de cada piedra lleva a `#contact`, que ya existe en tu página.

En el lienzo de Framer se ve un cuadro fijo a propósito. Usa **Preview** para verla moverse.

## Lo que cambias sin tocar código

- Todos los textos y el enlace del botón.
- **Duración:** cuánto scroll toma el recorrido.
- **Piedras:** nombre, texto, textura y **Foto real**. Si subes una foto de tu placa, se usa sobre la piedra 3D. La primera es la del bloque.

## Antes de publicar

Las ocho piedras, su tipo y su origen vienen de la sección "Our collection" de ecodepiedra.com. Las texturas son ilustrativas y los textos cortos son una propuesta: sube fotos reales de tus placas y revisa los textos.

## Cambiar el código

Edita `src/` y ejecuta `node build.mjs`, que vuelve a armar los archivos de `framer/`.

## Fotos del catálogo

Las fotos no van dentro de Framer, se publican aparte en Cloudflare Pages y el catálogo las carga de ahí.

```
cd ecodepiedra
npx wrangler pages project create ecodepiedra-fotos --production-branch main   # solo la primera vez
npx wrangler pages deploy fotos --project-name ecodepiedra-fotos --branch main
```

Si Cloudflare da otra dirección que `https://ecodepiedra-fotos.pages.dev`, cámbiala en la propiedad **Sitio de fotos** del catálogo en Framer.

Los nombres, tonos y tipos están en `src/catalogdata.js`. El tono sale del nombre de la piedra y, si el nombre no lo dice, del color de la foto. El tipo solo se pone cuando el nombre lo dice (ónix, caliza, cuarcita…).
