import { fitFontSize, type JerseyDesign } from './design'

// Pinta a camisa a partir da foto real: o mapa (gerado por tools/preparar_camisa.py) guarda a sombra
// do tecido, onde ficam as listras da foto, os acabamentos e o recorte. Aqui entra a estampa e as
// cores escolhidas: cor = mistura(principal, detalhe) × sombra. Medidas em pixels do mapa (752 x 848).

export type Side = 'front' | 'back'

const CENTER_X = 376
const HOOP = { period: 124, offset: 30 }
const SASH = { x: 376, y: 270, angle: 0.72, half: 55 }
/** Onde vai o nome e o número nas costas (linha de base, largura máxima e tamanho). */
const PRINT = {
  name: { y: 154, size: 58, maxWidth: 330 },
  number: { y: 362, size: 232, maxWidth: 290 },
}

const FONTS = {
  classic: { family: '"Unbounded Variable", sans-serif', weight: 800, style: 'normal', spacing: 0.06 },
  modern: { family: '"Schibsted Grotesk Variable", sans-serif', weight: 800, style: 'italic', spacing: 0.02 },
} as const

/** CSS font da estampa, para carregar antes de desenhar (o canvas não espera a fonte sozinho). */
export const printFont = (d: JerseyDesign) => `${FONTS[d.font].style} ${FONTS[d.font].weight} 64px ${FONTS[d.font].family}`

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
/** Borda suave de 1 px: distância assinada até a borda → 0..1. */
const edge = (distance: number) => Math.min(1, Math.max(0, distance + 0.5))

/** Quanto do pixel (x, y) é cor de detalhe na estampa escolhida (0 = principal, 1 = detalhe). */
function patternWeight(pattern: JerseyDesign['pattern'], side: Side, x: number, y: number) {
  switch (pattern) {
    case 'hoops': {
      const phase = (((y - HOOP.offset) % HOOP.period) + HOOP.period) % HOOP.period
      const half = HOOP.period / 2
      return edge(phase < half ? Math.min(phase, half - phase) : -Math.min(phase - half, HOOP.period - phase))
    }
    case 'sash': {
      // Do ombro direito do jogador ao quadril esquerdo; nas costas a direção espelha.
      const dx = (side === 'front' ? 1 : -1) * (x - SASH.x)
      const across = (y - SASH.y) * Math.cos(SASH.angle) - dx * Math.sin(SASH.angle)
      return edge(SASH.half - Math.abs(across))
    }
    case 'halves':
      return edge(side === 'front' ? CENTER_X - x : x - CENTER_X)
    default:
      return 0
  }
}

/** Nome e número nas costas, num canvas do tamanho do mapa (a cor entra antes da sombra, como estampa no tecido). */
export function drawPrint(canvas: HTMLCanvasElement, d: JerseyDesign) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  const f = FONTS[d.font]
  ctx.textAlign = 'center'
  ctx.lineJoin = 'round'
  for (const [text, spec] of [[d.name.trim(), PRINT.name], [d.number, PRINT.number]] as const) {
    ctx.font = `${f.style} ${f.weight} ${spec.size}px ${f.family}`
    ctx.letterSpacing = `${spec.size * f.spacing}px`
    const size = fitFontSize(spec.size, ctx.measureText(text).width, spec.maxWidth)
    ctx.font = `${f.style} ${f.weight} ${size}px ${f.family}`
    ctx.letterSpacing = `${size * f.spacing}px`
    ctx.lineWidth = size * 0.14
    ctx.strokeStyle = d.primary // contorno da cor de fundo: o número lê bem mesmo em cima de uma listra
    ctx.strokeText(text, CENTER_X, spec.y)
    ctx.fillStyle = d.secondary
    ctx.fillText(text, CENTER_X, spec.y)
  }
  return ctx.getImageData(0, 0, canvas.width, canvas.height)
}

/**
 * Escreve em `out` a camisa pintada. `map` é o mapa do lado (frente ou costas); `print`, se vier,
 * é a estampa do nome e número, já do mesmo tamanho.
 */
export function paintJersey(out: ImageData, map: ImageData, d: JerseyDesign, side: Side, print?: ImageData) {
  const m = map.data
  const o = out.data
  const p = print?.data
  const [pr, pg, pb] = rgb(d.primary)
  const [sr, sg, sb] = rgb(d.secondary)
  const width = map.width
  for (let i = 0, px = 0; i < m.length; i += 4, px++) {
    const alpha = m[i + 3]
    o[i + 3] = alpha
    if (!alpha) continue
    const shade = m[i] / 128
    const stripe = m[i + 1] / 255 // listra vinho da foto
    const trim = m[i + 2] / 255 // gola, punhos, carcela, escudo, pala: só recolore
    const body = d.pattern === 'stripes' ? stripe : patternWeight(d.pattern, side, px % width, (px / width) | 0)
    const t = trim * stripe + (1 - trim) * body
    let r = pr + (sr - pr) * t
    let g = pg + (sg - pg) * t
    let b = pb + (sb - pb) * t
    if (p && p[i + 3]) {
      const k = p[i + 3] / 255
      r += (p[i] - r) * k
      g += (p[i + 1] - g) * k
      b += (p[i + 2] - b) * k
    }
    o[i] = r * shade
    o[i + 1] = g * shade
    o[i + 2] = b * shade
  }
}
