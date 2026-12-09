import { gsap } from '../motion'
import type { Side } from './paint'

/**
 * Vira um JerseyCard para a frente ou para as costas pelo caminho mais curto.
 * O card tem duas camadas de giro: [data-flip] (o scroll) e [data-turn] (pedidos como este).
 * A conta soma as duas, então funciona em qualquer ponto do scroll.
 */
export function turnCard(card: Element | null | undefined, side: Side) {
  const flip = card?.querySelector('[data-flip]')
  const turn = card?.querySelector('[data-turn]')
  if (!flip || !turn) return
  const current = Number(gsap.getProperty(turn, 'rotationY'))
  const total = Number(gsap.getProperty(flip, 'rotationY')) + current
  const delta = ((((side === 'front' ? 0 : 180) - total) % 360) + 540) % 360 - 180 // entre -180 e 180
  gsap.to(turn, { rotationY: current + delta, duration: 0.8, ease: 'power3.inOut', overwrite: true })
}
