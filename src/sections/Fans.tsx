import { useRef } from 'react'
import { fans, images } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import s from './Fans.module.css'

export function Fans() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      gsap.fromTo('[data-photo]', { yPercent: -10 }, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
  }, { scope: root })

  return (
    <section ref={root} className={s.section} aria-labelledby="torcida-title">
      <img data-photo className={s.photo} src={images.torcida} alt={fans.imageAlt} loading="lazy" />
      <div className={s.content}>
        <h2 id="torcida-title" className={`display ${s.title}`}>{fans.title}</h2>
        <p className="lead">{fans.text}</p>
      </div>
    </section>
  )
}
