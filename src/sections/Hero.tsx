import { useRef, useState } from 'react'
import { JerseyFlip } from '../components/Jersey'
import { hero, product } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import { Personalizer, type Order } from './Personalizer'
import s from './Hero.module.css'

/**
 * Hero fixado (pin): a camisa gira no eixo vertical e mostra as costas com o nome que a pessoa
 * digita no personalizador. No desktop, a camisa vai para a esquerda e o personalizador entra
 * pela direita dentro do mesmo palco. No celular, o personalizador fica logo abaixo.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [order, setOrder] = useState<Order>(product.defaults)

  useGSAP(() => {
    gsap.matchMedia().add({ motion: MEDIA.motion, desktop: MEDIA.desktop }, (ctx) => {
      const { motion, desktop } = ctx.conditions!
      if (!motion) return

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: desktop ? root.current : stage.current, start: 'top top', end: '+=220%', scrub: 1, pin: true },
      })
        .to('[data-word="0"]', { xPercent: -45, opacity: 0.12, ease: 'zoom', duration: 0.65 }, 0)
        .to('[data-word="1"]', { xPercent: 45, opacity: 0.12, ease: 'zoom', duration: 0.65 }, 0)
        .to('[data-intro]', { autoAlpha: 0, y: 48, ease: 'enter', duration: 0.15 }, 0.02)
        .to('[data-tag]', { autoAlpha: 0, y: -30, ease: 'enter', duration: 0.12 }, 0.04)
        .to('[data-flip]', { rotationY: 180, ease: 'zoom', duration: 0.3 }, 0.12)
        .to('[data-card]', { rotation: 0, ease: 'zoom', duration: 0.3 }, 0.12)

      if (desktop) {
        tl.to('[data-card]', { scale: 1.35, x: () => -innerWidth * 0.22, ease: 'zoom', duration: 0.28 }, 0.42)
          .from('[data-panel]', { autoAlpha: 0, x: 480, ease: 'enter', duration: 0.25 }, 0.5)
      }
    })
  }, { scope: root })

  return (
    <section ref={root} id="top" className={s.hero} aria-labelledby="hero-title">
      <div ref={stage} className={s.stage}>
        <h1 id="hero-title" className={s.words}>
          <span data-word="0" className="display">{hero.words[0]}</span>
          <span data-word="1" className="display">{hero.words[1]}</span>
        </h1>

        <div data-card className={s.card}>
          <JerseyFlip {...order} />
          <span data-tag className={s.tag}>{hero.priceTag}</span>
        </div>

        <div data-intro className={s.intro}>
          <p className={s.lead}>{hero.lead}</p>
          <div className={s.ctas}>
            <a className="btn" data-variant="chalk" href="#personalizar">Comprar agora</a>
            <a className="btn" data-variant="ghost" href="#vestiario">Ver coleção</a>
          </div>
        </div>
        <p data-intro className={s.hint}>
          <strong>Role para virar a camisa</strong>
          {hero.model}
        </p>
      </div>

      <div data-panel id="personalizar" className={s.panel}>
        <Personalizer order={order} onChange={setOrder} />
      </div>
    </section>
  )
}
