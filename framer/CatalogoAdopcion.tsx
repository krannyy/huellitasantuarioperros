import type { ComponentType } from "react"
import { addPropertyControls, ControlType } from "framer"

interface Perrito {
    nombre: string
    foto?: { src: string }
    sexo: string
    tamano: string
    peso: string
    salud: string
    descripcion: string
}

const perritosDefault: Perrito[] = [
    {
        nombre: "Camila",
        sexo: "Hembra",
        tamano: "Grande",
        peso: "27 kg",
        salud: "Vacunada y esterilizada",
        descripcion:
            "Camila es una perrita muy dulce, cariñosa y sociable. Le encantan los apapachos, convivir con otros perritos y jugar, aunque lo que más disfruta es estar acompañada. Es noble, tranquila y muy cercana a las personas.",
    },
    {
        nombre: "Cataleya",
        sexo: "Hembra",
        tamano: "Grande",
        peso: "13 kg",
        salud: "Pendiente de esterilizar",
        descripcion: "Cariñosa, tranquila, muy leal.",
    },
    {
        nombre: "Charly",
        sexo: "Macho",
        tamano: "Grande",
        peso: "30 kg",
        salud: "Pendiente de esterilizar",
        descripcion: "Juguetón, cariñoso, divertido, fiel, amigable.",
    },
    {
        nombre: "Chuy",
        sexo: "Macho",
        tamano: "Grande",
        peso: "30 kg",
        salud: "Pendiente de esterilizar",
        descripcion:
            "Chuy es un perrito muy noble, inteligente y cariñoso. Debido a sus problemas de visión puede mostrarse un poco miedoso al principio, pero eso no le impide explorar y atreverse a hacer cosas nuevas. Necesita una familia paciente y amorosa.",
    },
    {
        nombre: "Goliat",
        sexo: "Macho",
        tamano: "Grande",
        peso: "29 kg",
        salud: "Pendiente de esterilizar",
        descripcion:
            "Goliat es un perrito muy bonito, valiente y con muchísimo carácter. Todavía necesita paciencia y acompañamiento para socializar, por lo que sería ideal para una familia comprometida y comprensiva.",
    },
    {
        nombre: "Gonzalo",
        sexo: "Macho",
        tamano: "Mediano",
        peso: "24 kg",
        salud: "Pendiente de esterilizar",
        descripcion: "Amigable, fiel, tranquilo, juguetón.",
    },
    {
        nombre: "Hannah",
        sexo: "Hembra",
        tamano: "Grande",
        peso: "22 kg",
        salud: "Pendiente de esterilizar",
        descripcion: "Tranquila, cariñosa, juguetona, amable.",
    },
    {
        nombre: "Odi",
        sexo: "Macho",
        tamano: "Grande",
        peso: "",
        salud: "Pendiente de esterilizar",
        descripcion: "Amigable, juguetón, tranquilo, fiel.",
    },
    {
        nombre: "Serrana",
        sexo: "Hembra",
        tamano: "Grande",
        peso: "42 kg",
        salud: "Pendiente de esterilizar",
        descripcion: "Tranquila, cariñosa, amable, fiel.",
    },
    {
        nombre: "Tostada",
        sexo: "Hembra",
        tamano: "Grande",
        peso: "29 kg",
        salud: "Vacunada y esterilizada",
        descripcion:
            "Además de un cuadro de desnutrición, se le detectó un tumor que fue tratado y operado con éxito. Actualmente Tostada ya no presenta síntomas de cáncer. Su próxima meta es ser adoptada.",
    },
    {
        nombre: "Valeria",
        sexo: "Hembra",
        tamano: "Mediano",
        peso: "18 kg",
        salud: "Vacunada y esterilizada",
        descripcion: "Convive muy bien con personas, pero no tanto con otros animales.",
    },
]

/**
 * Catálogo de adopción — Huellitas Santuario
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function CatalogoAdopcion(props) {
    const {
        perritos,
        accentColor,
        cardBackgroundColor,
        textColor,
        fontFamily,
        columnsMinWidth,
    } = props

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: `repeat(auto-fill, minmax(${columnsMinWidth}px, 1fr))`,
                gap: 24,
                width: "100%",
                fontFamily,
            }}
        >
            {perritos.map((perrito: Perrito, i: number) => (
                <div
                    key={i}
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        borderRadius: 20,
                        overflow: "hidden",
                        backgroundColor: cardBackgroundColor,
                        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                    }}
                >
                    <div
                        style={{
                            width: "100%",
                            aspectRatio: "4 / 3",
                            backgroundColor: "#F1E9E2",
                            backgroundImage: perrito.foto?.src
                                ? `url(${perrito.foto.src})`
                                : undefined,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 48,
                        }}
                    >
                        {!perrito.foto?.src && "🐾"}
                    </div>

                    <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 8 }}>
                        <h3
                            style={{
                                margin: 0,
                                fontSize: 22,
                                fontWeight: 700,
                                color: textColor,
                            }}
                        >
                            {perrito.nombre}
                        </h3>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                            {[perrito.sexo, perrito.tamano, perrito.peso]
                                .filter(Boolean)
                                .map((tag, idx) => (
                                    <span
                                        key={idx}
                                        style={{
                                            fontSize: 12,
                                            fontWeight: 600,
                                            padding: "4px 10px",
                                            borderRadius: 999,
                                            backgroundColor: "#F1E9E2",
                                            color: textColor,
                                        }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            {perrito.salud && (
                                <span
                                    style={{
                                        fontSize: 12,
                                        fontWeight: 600,
                                        padding: "4px 10px",
                                        borderRadius: 999,
                                        backgroundColor: accentColor,
                                        color: "#FFFFFF",
                                    }}
                                >
                                    {perrito.salud}
                                </span>
                            )}
                        </div>

                        <p
                            style={{
                                margin: 0,
                                fontSize: 14,
                                lineHeight: 1.5,
                                color: textColor,
                                opacity: 0.85,
                            }}
                        >
                            {perrito.descripcion}
                        </p>

                        <button
                            style={{
                                marginTop: 8,
                                border: "none",
                                borderRadius: 999,
                                padding: "10px 18px",
                                fontSize: 14,
                                fontWeight: 700,
                                color: "#FFFFFF",
                                backgroundColor: accentColor,
                                cursor: "pointer",
                            }}
                        >
                            Adóptame
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}

addPropertyControls(CatalogoAdopcion, {
    perritos: {
        type: ControlType.Array,
        title: "Perritos",
        control: {
            type: ControlType.Object,
            controls: {
                nombre: { type: ControlType.String, title: "Nombre" },
                foto: { type: ControlType.Image, title: "Foto" },
                sexo: {
                    type: ControlType.Enum,
                    title: "Sexo",
                    options: ["Macho", "Hembra"],
                },
                tamano: {
                    type: ControlType.Enum,
                    title: "Tamaño",
                    options: ["Chico", "Mediano", "Grande"],
                },
                peso: { type: ControlType.String, title: "Peso" },
                salud: { type: ControlType.String, title: "Salud" },
                descripcion: {
                    type: ControlType.String,
                    title: "Descripción",
                    displayTextArea: true,
                },
            },
        },
        defaultValue: perritosDefault,
    },
    columnsMinWidth: {
        type: ControlType.Number,
        title: "Ancho mín. tarjeta",
        defaultValue: 280,
        min: 200,
        max: 500,
        step: 10,
    },
    accentColor: {
        type: ControlType.Color,
        title: "Color acento",
        defaultValue: "#E8734A",
    },
    cardBackgroundColor: {
        type: ControlType.Color,
        title: "Fondo tarjeta",
        defaultValue: "#FFFFFF",
    },
    textColor: {
        type: ControlType.Color,
        title: "Color texto",
        defaultValue: "#2B2118",
    },
    fontFamily: {
        type: ControlType.String,
        title: "Tipografía",
        defaultValue: "inherit",
    },
})
