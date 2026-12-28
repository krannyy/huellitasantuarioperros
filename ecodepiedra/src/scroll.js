/* Guion del scroll. s = pantallas recorridas. Todo sale de s, asi que al subir se reproduce al reves. */
const STONES_N = 8
const CUT = 2.0, OPEN = 3.35, ROW = 5.0, FIRST = 5.75, STEP = 0.52, LINE = FIRST + STEP * (STONES_N - 1) + 0.45
const LENGTH = LINE + 1.35
const mixn = (a, b, k) => a + (b - a) * k
const smooth = (x) => x * x * (3 - 2 * x)

/* Que piedra esta al frente: se detiene en cada una y corre entre ellas */
function frontStone(s) {
    const q = Math.max(0, Math.min(STONES_N - 1, (s - FIRST) / STEP)), i = Math.floor(q)
    return i + inOut(ramp(q - i, 0.3, 1))
}

/* Camara: [s, giro, inclinacion, ancho y alto que deben caber, desplazamiento x y en pantalla, punto que mira] */
function cameraKeys(wide) {
    const L = 0.085 * STONES_N
    return [
        [0, 0.62, 0.12, 0.85, 0.62, 0, 0, 0.12, 0.16, L],
        [0.9, 0.30, 0.10, 1.25, 0.95, 0, 0, -0.08, 0.02, L],
        [1.95, -0.56, 0.27, 3.3, 3.5, wide ? 0.34 : 0, wide ? 0 : 0.14, 0, 0, 0],
        [3.3, -0.78, 0.25, 3.3, 3.5, wide ? 0.34 : 0, wide ? 0 : 0.14, 0, 0, 0],
        [4.35, -0.92, 0.30, wide ? 6 : 5.3, wide ? 5.5 : 4.6, wide ? -0.03 : -0.02, wide ? -0.07 : -0.05, 0, 0, 0],
        [4.95, -0.86, 0.28, wide ? 6 : 5.3, wide ? 5.5 : 4.6, wide ? -0.03 : -0.02, wide ? -0.07 : -0.05, 0, 0, 0],
        [5.7, 0, 0.07, wide ? 4.4 : 2.35, 3.55, 0, 0.11, 0, 0, 0],
        [LINE - 0.1, 0, 0.07, wide ? 4.4 : 2.35, 3.55, 0, 0.11, 0, 0, 0],
        [LINE + 0.75, 0, 0.17, wide ? 7.6 : 4.5, 3.9, 0, wide ? 0.13 : 0.12, 0, 0, 0],
        [99, 0, 0.17, wide ? 7.6 : 4.5, 3.9, 0, wide ? 0.13 : 0.12, 0, 0, 0],
    ]
}

function scrollState(s, aspect, mx, my) {
    const n = STONES_N, B = [0.86, 1.12, 0.085], wide = aspect > 1
    const cutY = [], wire = [], own = [], S = []
    const open = outExpoish(ramp(s, OPEN, OPEN + 1.0)), u = frontStone(s)
    for (let i = 0; i < n; i++) {
        const p = ramp(s, CUT + i * 0.13, CUT + i * 0.13 + 0.42)
        cutY.push(i < n - 1 ? B[1] + 0.1 - (2 * B[1] + 0.2) * smooth(p) : 9)
        wire.push(i < n - 1 ? Math.min(ramp(p, 0, 0.06), 1 - ramp(p, 0.95, 1)) : 0)
        own.push(i === 0 ? 1 : ramp(s, OPEN + 0.12 + i * 0.05, OPEN + 0.62 + i * 0.05))
        // 1. abanico
        const c = i - (n - 1) / 2
        let at = [0, i * 0.03 * open, -c * (2 * B[2] + 0.44 * open), 0.14 * open]
        // 2. una por una al frente
        const d = i - u, a = Math.abs(d), g = Math.sign(d), near = Math.min(a, 1), far = Math.max(a - 1, 0)
        const row = [-g * (near * 1.62 + far * 0.62), 0, -near * 1.0 - far * 0.42, g * near * 0.72 - 0.10 * (1 - near)]
        const kr = inOut(ramp(s, ROW + i * 0.02, ROW + 0.55 + i * 0.02))
        at = at.map((v, k) => mixn(v, row[k], kr))
        // 3. todas en fila
        const line = wide ? [-c * 0.80, 0, 0, 0.92] : [-c * 0.46, 0, 0, 1.12]
        const kl = inOut(ramp(s, LINE + (n - 1 - i) * 0.03, LINE + 0.6 + (n - 1 - i) * 0.03))
        S.push(...at.map((v, k) => mixn(v, line[k], kl)))
    }
    const K = cameraKeys(wide)
    let i = 0
    while (i < K.length - 2 && s > K[i + 1][0]) i++
    const e = smooth(ramp(s, K[i][0], K[i + 1][0]))
    const v = K[i].map((x, k) => (k === 3 || k === 4 ? Math.exp(mixn(Math.log(x), Math.log(K[i + 1][k]), e)) : mixn(x, K[i + 1][k], e)))
    const yaw = v[1] + mx * 0.10, pitch = v[2] - my * 0.04, foc = 2.45
    const m = Math.min(1, aspect * 1.12) // la misma unidad de pantalla que usa el shader
    const dist = foc * m * Math.max(v[3] / aspect, v[4])
    const cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw)
    const cam = [cy, 0, -sy, -sp * sy, cp, -sp * cy, cp * sy, sp, cp * cy]
    const px = (-v[5] * dist) / foc / m, py = (-v[6] * dist) / foc / m
    const ro = [0, 1, 2].map((k) => v[7 + k] + cam[k] * px + cam[3 + k] * py + cam[6 + k] * dist)
    return { B, S, cutY, wire, own, gap: open, foc, ro, cam }
}
