import { gsap } from './motion'

/** Uma assinatura: cada string de `strokes` é um traço de caneta, na ordem em que é escrito. */
export type SignatureData = { viewBox: string; strokes: readonly string[] }

/**
 * Traço escondido = tracejado "deslocado para antes do início" do caminho. A sobra (HIDDEN_GAP) e a
 * lacuna de 2x o traço evitam que a ponta arredondada do traço vire um pontinho antes da hora.
 */
const HIDDEN_GAP = 4

/** Deixa os traços invisíveis (prontos para serem escritos). */
export function hideSignature(svg: SVGSVGElement) {
  svg.querySelectorAll<SVGPathElement>('[data-stroke]').forEach((path) => {
    const len = path.getTotalLength()
    gsap.set(path, { strokeDasharray: `${len} ${len * 2}`, strokeDashoffset: len + HIDDEN_GAP })
  })
}

/**
 * Escreve a assinatura traço a traço, como uma caneta: cada traço leva um tempo proporcional
 * ao comprimento dele, a caneta "levanta" entre um e outro e uma ponta de tinta segue o traço.
 * Devolve a timeline para quem chamou poder pausar, reverter ou encadear.
 */
export function writeSignature(svg: SVGSVGElement, duration = 2.2) {
  const paths = Array.from(svg.querySelectorAll<SVGPathElement>('[data-stroke]'))
  const pen = svg.querySelector<SVGCircleElement>('[data-pen]')!
  const lengths = paths.map((p) => p.getTotalLength())
  const total = lengths.reduce((a, b) => a + b, 0)
  const tl = gsap.timeline()

  tl.set(pen, { opacity: 1 })
  paths.forEach((path, i) => {
    const len = lengths[i]
    tl.fromTo(path, { strokeDasharray: `${len} ${len * 2}`, strokeDashoffset: len + HIDDEN_GAP }, {
      strokeDashoffset: 0,
      autoRound: false, // o GSAP arredonda px por padrão; aqui isso faria o traço andar aos saltos
      duration: (len / total) * duration,
      ease: 'power1.inOut',
      onUpdate() {
        const tip = path.getPointAtLength(Math.max(0, len - Number(gsap.getProperty(path, 'strokeDashoffset'))))
        pen.setAttribute('cx', String(tip.x))
        pen.setAttribute('cy', String(tip.y))
      },
    })
    tl.to({}, { duration: 0.06 }) // a caneta levanta antes do próximo traço
  })
  return tl.to(pen, { opacity: 0, duration: 0.3 })
}
