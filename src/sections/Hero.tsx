import { useRef } from 'react'
import { JerseyCard } from '../components/JerseyCard'
import { hero } from '../content'
import { turnCard } from '../lib/jersey/turn'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import { Personalizer, type Order } from './Personalizer'
import s from './Hero.module.css'

type Props = { order: Order; onChange: (o: Order) => void }

/**
 * Hero fixado (pin) com a camisa no centro: "VISTA O" fica atrás dela e "MANTO" vazado na frente.
 * No scroll a camisa gira e mostra as costas com o nome digitado; no desktop ela vai para a esquerda
 * e o personalizador entra pela direita no mesmo palco. No celular, o personalizador vem logo abaixo.
 */
export function Hero({ order, onChange }: Props) {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add({ motion: MEDIA.motion, desktop: MEDIA.desktop }, (ctx) => {
      const { motion, desktop } = ctx.conditions!
      if (!motion) return

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: desktop ? root.current : stage.current, start: 'top top', end: '+=220%', scrub: 1, pin: true },
      })
        .to('[data-word="0"]', { xPercent: -45, opacity: 0.12, ease: 'zoom', duration: 0.65 }, 0)
        .to('[data-word="1"]', { xPercent: 45, opacity: 0, ease: 'zoom', duration: 0.5 }, 0)
        .to('[data-intro]', { autoAlpha: 0, y: 48, ease: 'enter', duration: 0.15 }, 0.02)
        .to('[data-tag]', { autoAlpha: 0, y: -30, ease: 'enter', duration: 0.12 }, 0.04)
        // Só a camisa do palco (o personalizador do celular tem a própria, que não gira com o scroll).
        .to('[data-card] [data-flip]', { rotationY: 180, ease: 'zoom', duration: 0.34 }, 0.1)
        .to('[data-card]', { rotation: 0, ease: 'zoom', duration: 0.34 }, 0.1)

      if (desktop) {
        tl.to('[data-card]', { x: () => -innerWidth * 0.2, scale: 1.08, ease: 'zoom', duration: 0.28 }, 0.42)
          .from('[data-panel]', { autoAlpha: 0, x: 480, ease: 'enter', duration: 0.25 }, 0.5)
      }
    })
  }, { scope: root })

  return (
    <section ref={root} id="top" className={s.hero} aria-labelledby="hero-title">
      <div ref={stage} className={s.stage}>
        <span className={s.glow} aria-hidden="true" />
        <h1 id="hero-title" className={s.words}>
          <span data-word="0" className={`display ${s.back}`}>{hero.words[0]}</span>
          <span data-word="1" className={`display ${s.front}`}>{hero.words[1]}</span>
        </h1>

        <div ref={card} data-card className={s.card}>
          <JerseyCard design={order} className={s.jersey} />
          <span data-tag className={s.tag}>{hero.priceTag}</span>
        </div>

        <div data-intro className={s.intro}>
          <p className={s.lead}>{hero.lead}</p>
          <div className={s.ctas}>
            <a className="btn" data-variant="chalk" href="#personalizar">Montar a minha</a>
            <a className="btn" data-variant="ghost" href="#vestiario">Ver o vestiário</a>
          </div>
        </div>
        <p data-intro className={s.hint}>
          <strong>Role para virar a camisa</strong>
          {hero.hint}
        </p>
      </div>

      {/* data-lenis-prevent: a rolagem dentro do painel não vira rolagem da página. */}
      <div data-panel id="personalizar" className={s.panel} data-lenis-prevent>
        <Personalizer order={order} onChange={onChange} onSide={(side) => turnCard(card.current, side)} />
      </div>
    </section>
  )
}
