# Eco de Piedra: animación y catálogo de mármol

Componentes de código para Framer. No usan librerías ni archivos externos.

| Archivo | Qué es |
| --- | --- |
| `framer/MarbleHero.tsx` | Bloque de mármol gris medio que se corta con hilo y se abre en seis piedras. Ciclo de 15 s. |
| `framer/MarbleCatalog.tsx` | Catálogo con filtros por tono y ventana de detalle. |
| `video/marble.mp4` | La misma animación en video (720 × 860, sin audio), por si prefieres un video normal. |

## Ponerlos en Framer

1. **Assets → Code → + → New Code File**, con el nombre `MarbleHero.tsx`. Borra el ejemplo y pega el archivo completo.
2. Arrastra el componente al panel derecho del inicio, en lugar de la foto de mosaicos, con ancho y alto **Fill**. Déjalo debajo del menú y de las estrellas.
3. Repite con `MarbleCatalog.tsx`. Ponlo en su propia sección con ancho **Fill** y alto **Auto**.
4. Ponle a esa sección el ancla `catalog` y enlaza ahí el botón "Take a look at our catalog".
5. En las propiedades del catálogo, pon en **Enlace** tu página o sección de contacto.

En el lienzo de Framer la animación sale fija a propósito. Usa **Preview** para verla moverse.

## Antes de publicar

Las 12 piedras, sus orígenes y sus textos son ejemplos. Cámbialos por tu inventario en las propiedades del catálogo. Cada piedra acepta una **Foto real**, que reemplaza a la textura generada.

## Cambiar el código

Edita `src/` y ejecuta `node build.mjs`, que vuelve a armar los archivos de `framer/`.
