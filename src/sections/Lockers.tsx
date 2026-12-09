import { useMemo, useRef, useState } from 'react'
import { JerseyCard } from '../components/JerseyCard'
import { Signature } from '../components/Signature'
import { brand, images, lastLocker, legends } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import { hideSignature, writeSignature } from '../lib/signature'
import { whatsappLink } from '../lib/whatsapp'
import type { Order } from './Personalizer'
import s from './Lockers.module.css'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const TOTAL = legends.length + 1

/**
 * Vestiário: a seção fica fixada, o fundo (foto ou vídeo de cada lenda) anda de lado e uma única
 * camisa fica no centro. Ela descansa mostrando as costas (nome e número da lenda) e, entre uma
 * lenda e outra, dá um giro completo e troca de kit quando está de lado, sem corte visível.
 * A assinatura se escreve traço a traço embaixo da camisa, sobre uma faixa com blur.
 * O último armário mostra a camisa que a pessoa montou no personalizador.
 */
export function Lockers({ order }: { order: Order }) {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const [kit, setKit] = useState(0)
  const kits = useMemo(() => [...legends.map((l) => l.kit), order], [order])

  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      const autographs = gsap.utils.toArray<SVGSVGElement>('[data-autograph] svg')
      autographs.forEach(hideSignature)
      let writing: gsap.core.Timeline | undefined
      let active = -1
      const activate = (i: number) => {
        if (i === active) return
        active = i
        setCurrent(i)
        writing?.kill()
        autographs.forEach((svg, k) => {
          gsap.to(svg, { autoAlpha: k === i ? 1 : 0, duration: 0.3 })
          if (k !== i) hideSignature(svg)
        })
        if (autographs[i]) writing = writeSignature(autographs[i], 1.8).delay(0.25)
      }

      const distance = () => track.current!.scrollWidth - innerWidth
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (st) => activate(Math.round(st.progress * (TOTAL - 1))),
          onEnter: () => activate(0),
        },
      })
      // A trilha anda reto (scroll = posição). A camisa descansa de costas (180°) e, a cada armário,
      // dá uma volta inteira que acelera e freia no meio da passagem.
      tl.to(track.current, { x: () => -distance(), ease: 'none', duration: TOTAL - 1 }, 0)
      const flip = root.current!.querySelector('[data-stage] [data-flip]')!
      gsap.set(flip, { rotationY: 180 })
      for (let i = 0; i < TOTAL - 1; i++) {
        tl.to(flip, {
          rotationY: 180 + 360 * (i + 1),
          ease: 'power2.inOut',
          duration: 1,
          // Troca de kit quando a camisa passa de lado (270°, 630°...): a troca não aparece.
          onUpdate: () => {
            const angle = Number(gsap.getProperty(flip, 'rotationY'))
            setKit(Math.min(TOTAL - 1, Math.max(0, Math.floor((angle - 270) / 360) + 1)))
          },
        }, i)
      }
      gsap.utils.toArray<HTMLElement>('[data-photo]').forEach((photo) => {
        gsap.fromTo(photo, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: photo.parentElement, containerAnimation: tl, start: 'left right', end: 'right left', scrub: true } })
      })
    })
  }, { scope: root })

  return (
    <section ref={root} id="vestiario" className={s.section} aria-labelledby="vestiario-title">
      <header className={s.top}>
        <h2 id="vestiario-title" className="display">O vestiário</h2>
        <p>Cada camisa tem um dono. Role para passar pelos armários.</p>
      </header>

      <div ref={track} className={s.track}>
        {legends.map((l, i) => (
          <article key={l.name} className={s.scene} aria-label={`Armário de ${l.name}`}>
            <div className={s.bg}>
              {l.video
                ? <video data-photo src={l.video} poster={l.photo} autoPlay muted loop playsInline />
                : <img data-photo src={l.photo} alt={`${l.name}, ${l.role.toLowerCase()} (foto de arquivo)`} loading="lazy" />}
            </div>
            <span className={`display ${s.bigNumber}`} aria-hidden="true">{l.number}</span>
            <div className={s.info}>
              <p className={s.counter}>Armário {i + 1} de {TOTAL}</p>
              <h3 className="display">{l.name}</h3>
              <p className={s.role}>{l.role}</p>
              <p className={s.story}>{l.story}</p>
              <Signature data={l.signature} label={`Assinatura de ${l.name}`} className={s.inlineSignature} />
            </div>
            <div className={s.buy}>
              <p className={s.productName}>{l.product}</p>
              <p className={`display ${s.productPrice}`}>{brl.format(l.price)}</p>
              <a className="btn" data-variant="gold" href={whatsappLink(brand.whatsapp, `Oi! ${l.cta} (${l.product}).`)} target="_blank" rel="noreferrer">{l.cta}</a>
            </div>
          </article>
        ))}

        <article className={`${s.scene} ${s.yours}`} aria-label="Seu armário">
          <div className={s.bg}><img data-photo src={images.torcida} alt="" loading="lazy" /></div>
          <div className={s.info}>
            <p className={s.counter}>Armário {TOTAL} de {TOTAL}</p>
            <h3 className="display">{lastLocker.title}</h3>
            <p className={s.story}>{lastLocker.text}</p>
          </div>
          <div className={s.buy}>
            <a className="btn" data-variant="gold" href="#personalizar">Personalizar a minha</a>
            <a className="btn" data-variant="ghost" href={whatsappLink(brand.whatsapp, 'Oi! Quero ver todos os modelos.')} target="_blank" rel="noreferrer">Ver todos os modelos</a>
          </div>
        </article>
      </div>

      {/* Palco fixo: a camisa e a assinatura ficam paradas no centro enquanto o fundo passa. */}
      <div className={s.stage} data-stage aria-hidden="true">
        <JerseyCard design={kits[kit]} className={s.jersey} />
        <div className={s.band} data-empty={current === TOTAL - 1}>
          {legends.map((l) => (
            <div key={l.name} data-autograph className={s.autograph}>
              <Signature data={l.signature} label="" />
            </div>
          ))}
        </div>
      </div>

      <div className={s.progress} aria-hidden="true">
        <span className="display">{String(current + 1).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}</span>
        <span className={s.bar}><i style={{ width: `${((current + 1) / TOTAL) * 100}%` }} /></span>
      </div>
    </section>
  )
}
