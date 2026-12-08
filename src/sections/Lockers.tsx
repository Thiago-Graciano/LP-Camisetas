import { useRef, useState, type CSSProperties } from 'react'
import { brand, images, lastLocker, legends } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import { whatsappLink } from '../lib/whatsapp'
import s from './Lockers.module.css'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const TOTAL = legends.length + 1

/**
 * Vestiário com scroll lateral: a seção fica fixada e a trilha de armários anda para a esquerda
 * enquanto a pessoa rola para baixo. As assinaturas se desenham conforme cada armário chega.
 * No celular (ou sem animação), vira um carrossel com scroll-snap.
 */
export function Lockers() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)

  useGSAP(() => {
    gsap.matchMedia().add(`${MEDIA.motion} and ${MEDIA.desktop}`, () => {
      const distance = () => track.current!.scrollWidth - innerWidth
      const slide = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none', // obrigatório no scroll lateral: posição do scroll = posição da trilha
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (st) => setCurrent(Math.round(st.progress * (TOTAL - 1))),
        },
      })

      gsap.utils.toArray<HTMLElement>('[data-locker]').forEach((locker) => {
        const inView = { containerAnimation: slide, trigger: locker, scrub: true }
        const signature = locker.querySelector('[data-signature]')
        if (signature) gsap.fromTo(signature, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { ...inView, start: 'left 75%', end: 'left 15%' } })
        gsap.fromTo(locker.querySelector('[data-photo]'), { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { ...inView, start: 'left right', end: 'left left' } })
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
          <article key={l.name} data-locker className={s.panel} aria-label={`Armário de ${l.name}`}>
            <span className={`display ${s.bigNumber}`} aria-hidden="true">{l.number}</span>
            <div className={s.locker}>
              <p className={`display ${s.plate}`}><i aria-hidden="true" />{l.name}</p>
              <div className={s.photoBox}>
                <img data-photo src={l.photo} alt={`${l.name}, ${l.role.toLowerCase()} (foto de arquivo)`} loading="lazy" />
                <svg className={s.signature} viewBox={l.viewBox} role="img" aria-label={`Assinatura de ${l.name}`}>
                  <path data-signature d={l.signature} pathLength={1} />
                </svg>
              </div>
              <span className={s.shelf} />
            </div>
            <div className={s.content}>
              <p className={s.counter}>Armário {i + 1} de {TOTAL}</p>
              <h3 className="display">{l.name}</h3>
              <p className={s.role}>{l.role}</p>
              <p className={s.story}>{l.story}</p>
              <div className={s.product}>
                <span className={s.thumb} style={{ '--hue': l.hue || 'transparent' } as CSSProperties}>
                  <img src={images.frente} alt="" loading="lazy" />
                </span>
                <div>
                  <p className={s.productName}>{l.product}</p>
                  <p className="display">{brl.format(l.price)}</p>
                  <a className="btn" data-variant="gold" href={whatsappLink(brand.whatsapp, `Oi! ${l.cta} (${l.product}).`)} target="_blank" rel="noreferrer">{l.cta}</a>
                </div>
              </div>
            </div>
          </article>
        ))}

        <article data-locker className={s.panel} aria-label="Seu armário">
          <div className={s.locker}>
            <p className={`display ${s.plate} ${s.plateGold}`}>SEU NOME AQUI</p>
            <div className={s.photoBox}>
              <img data-photo data-color src={images.costas} alt="Costas da camisa com nome e número personalizados" loading="lazy" />
            </div>
            <span className={s.shelf} />
          </div>
          <div className={s.content}>
            <p className={s.counter}>Armário {TOTAL} de {TOTAL}</p>
            <h3 className="display">{lastLocker.title}</h3>
            <p className={s.story}>{lastLocker.text}</p>
            <div className={s.ctas}>
              <a className="btn" data-variant="gold" href="#personalizar">Personalizar a minha</a>
              <a className="btn" data-variant="ghost" href={whatsappLink(brand.whatsapp, 'Oi! Quero ver todos os modelos.')} target="_blank" rel="noreferrer">Ver todos os modelos</a>
            </div>
          </div>
        </article>
      </div>

      <div className={s.progress} aria-hidden="true">
        <span className="display">{String(current + 1).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}</span>
        <span className={s.bar}><i style={{ width: `${((current + 1) / TOTAL) * 100}%` }} /></span>
      </div>
    </section>
  )
}
