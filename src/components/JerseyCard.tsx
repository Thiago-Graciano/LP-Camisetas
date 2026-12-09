import type { JerseyDesign } from '../lib/jersey/design'
import { JerseyPhoto } from './JerseyPhoto'
import s from './JerseyCard.module.css'

type Props = { design: JerseyDesign; className?: string }

/**
 * Camisa com frente e costas para girar em 3D (rotateY). Duas camadas de giro:
 * [data-turn] para pedidos (ver lib/jersey/turn.ts) e [data-flip] para o scroll, animados pelo GSAP.
 */
export function JerseyCard({ design, className = '' }: Props) {
  const name = design.name.trim()
  return (
    <div className={`${s.card} ${className}`}>
      <div data-turn className={s.layer}>
        <div data-flip className={s.layer}>
          <JerseyPhoto design={design} side="front" label="Camisa vista de frente" className={s.face} />
          <JerseyPhoto
            design={design}
            side="back"
            label={`Costas da camisa${name ? ` com o nome ${name}` : ''} e o número ${design.number}`}
            className={`${s.face} ${s.back}`}
          />
        </div>
      </div>
    </div>
  )
}
