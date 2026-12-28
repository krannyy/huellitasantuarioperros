# Eco de Piedra: scroll animado y catálogo de mármol

Componentes de código para Framer. No usan librerías ni archivos externos.

| Archivo | Qué es |
| --- | --- |
| `framer/MarbleScroll.tsx` | **El principal.** Animación controlada por el scroll: textura de cerca, bloque gris, corte, ocho piedras una por una y botón al catálogo. |
| `framer/MarbleCatalog.tsx` | Catálogo con filtros por tono y ventana de detalle. |
| `framer/MarbleHero.tsx` | Alternativa: versión corta que se repite sola (15 s), para un panel. |
| `video/marble.mp4` | La versión corta en video (720 × 860, sin audio). |

## Ponerlos en Framer

1. **Assets → Code → + → New Code File**, con el nombre `MarbleScroll.tsx`. Borra el ejemplo y pega el archivo completo.
2. Arrastra el componente al inicio de la página, con ancho **Fill** y alto **Auto**. Reemplaza la sección actual, porque ya trae tu título. El menú y el logo van encima.
3. **Importante:** todos los marcos que lo contienen deben tener **Overflow: Visible**. Con Hidden, la animación no se queda fija al bajar.
4. Repite con `MarbleCatalog.tsx` debajo, con ancho **Fill** y alto **Auto**. Ponle a esa sección el ancla `catalog`, que es a donde lleva el botón final.
5. En las propiedades del catálogo, pon en **Enlace** tu página o sección de contacto.

En el lienzo de Framer se ve un cuadro fijo a propósito. Usa **Preview** para verla moverse.

## Lo que cambias sin tocar código

- Todos los textos y el enlace del botón.
- **Duración:** cuánto scroll toma el recorrido.
- **Piedras:** nombre, texto, textura y **Foto real**. Si subes una foto de tu placa, se usa sobre la piedra 3D. La primera es la del bloque.

## Antes de publicar

Las piedras, sus orígenes y sus textos son ejemplos. Cámbialos por tu inventario.

## Cambiar el código

Edita `src/` y ejecuta `node build.mjs`, que vuelve a armar los archivos de `framer/`.
