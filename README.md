# Catálogo de adopción — Huellitas Santuario

Este repositorio contiene el catálogo de perritos disponibles para adopción, listo para importarse como Colección CMS en Framer.

## Archivo

- `catalogo-adopcion.csv` — 11 perritos que ya tienen descripción/características redactadas en el control interno (`Control_perritos.xlsx`, hoja "Perritos actuales"). Se excluyeron los perritos que aún no tienen texto descriptivo, los ya adoptados y los que fallecieron.

### Columnas del CSV

| Columna | Contenido |
| --- | --- |
| `Nombre` | Nombre del perrito (título de cada tarjeta) |
| `Slug` | Identificador de URL (ej. `/perritos/camila`) |
| `Sexo` | Macho / Hembra |
| `Tamano` | Chico / Mediano / Grande |
| `Peso` | Peso aproximado en kg |
| `Salud` | Estado de esterilización/vacunación |
| `Refugio` | Santuario u Hotel (ubicación actual) |
| `Descripcion` | Texto de personalidad/adopción, listo para publicar |
| `Foto_Referencia_Drive` | Enlace de referencia a la carpeta/foto en Drive (ver nota abajo) |

## Opción A — Code Component (recomendado si quieres verlo funcionando rápido)

`framer/CatalogoAdopcion.tsx` es un componente de código de Framer con los 11 perritos ya precargados (nombre, sexo, tamaño, peso, salud y descripción). No requiere CMS: subes las fotos directamente desde el panel de propiedades de Framer.

**Cómo agregarlo a tu proyecto:**

1. Abre tu proyecto en Framer.
2. En el panel izquierdo, ve a la pestaña **Assets** (ícono de imagen) → sección **Code** → **+** → **New Code File**.
3. Ponle de nombre `CatalogoAdopcion.tsx`.
4. Borra el contenido de ejemplo y pega todo el contenido de `framer/CatalogoAdopcion.tsx` de este repo.
5. Guarda (Framer compila automáticamente). El componente aparecerá en el panel de **Insert** (busca "CatalogoAdopcion").
6. Arrástralo al canvas y dale el ancho que quieras (se adapta automáticamente en columnas).
7. Selecciónalo y abre el panel de **Properties** (derecha): ahí verás la lista "Perritos" con los 11 ya cargados. Haz clic en cada uno para:
   - Subir su foto (campo **Foto**, sube el archivo directo en Framer).
   - Editar cualquier texto si hace falta.
   - Agregar o quitar perritos conforme se actualice la información.
8. También puedes ajustar color de acento, fondo de tarjeta, color de texto y tipografía desde el mismo panel, sin tocar código.

## Opción B — CSV para Framer CMS (mejor si vas a manejar muchos más perritos o filtros/búsqueda)

Si prefieres una Colección CMS (más flexible a futuro para filtrar por tamaño/sexo, paginar, etc.), usa el CSV:

### Cómo importarlo en Framer

1. En tu proyecto de Framer, ve a **CMS** (panel izquierdo) → **+ Collection** → **Import from CSV**.
2. Selecciona `catalogo-adopcion.csv`.
3. Framer detectará las columnas automáticamente. Revisa los tipos de campo:
   - `Nombre` → **Title** (texto)
   - `Slug` → **Slug**
   - `Sexo`, `Tamano`, `Salud`, `Refugio` → **Text** (o conviértelos en **Option/Enum** para poder filtrar)
   - `Peso` → **Text** (ya viene formateado como "27 kg")
   - `Descripcion` → **Text** (o **Rich Text** si quieres formato)
   - `Foto_Referencia_Drive` → déjalo como **Link**, NO como **Image** (ver nota siguiente)
4. Crea un **Collection List** en el canvas y conéctalo a esta colección. Diseña la tarjeta una sola vez (foto, nombre, características, botón "Adóptame") y Framer la repetirá para los 11 perritos.

## ⚠️ Nota importante sobre las fotos

Los enlaces de la columna `Foto_Referencia_Drive` son links a Google Drive (carpetas o vistas de archivo), **no URLs de imagen directas**. Framer no puede usarlos en un campo tipo **Image** tal cual — Google Drive no sirve imágenes públicas de esa forma.

Para que las fotos aparezcan en el catálogo tienes dos opciones:
1. **Recomendado:** descarga las fotos de la carpeta de Drive y súbelas manualmente al campo **Image** de cada item en el CMS de Framer.
2. Si quieres automatizarlo, tendrías que subir las fotos a un hosting con URLs directas (ej. un bucket público, Cloudinary, o la propia librería de Assets de Framer) y luego pegar esas URLs en un campo Image.

## Perritos incluidos

Camila, Cataleya, Charly, Chuy, Goliat, Gonzalo, Hannah, Odi, Serrana, Tostada y Valeria.

Si más adelante se redactan descripciones para el resto de los perritos del santuario (Aura, Copito, Dilán, Espay, Fausto, Güero, Jack, Lala, Fuku (Max), Félix, Mela, Negro, Nica, Noa, Osval, Petunia, Romualda, Sol, Tadeo, Thor, Ug, Úrsula, Zeus, Morgan, Bicolor, Mía, Uziel, Abel, Bonanza, Camila (2), Misha, Nino, Vanessa), pueden añadirse al CSV siguiendo el mismo formato y reimportarse en Framer.
