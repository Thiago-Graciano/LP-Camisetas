import { brand, cta } from '../content'
import { whatsappLink } from '../lib/whatsapp'
import s from './Cta.module.css'

export function Cta() {
  return (
    <section className={s.section} aria-labelledby="cta-title">
      <h2 id="cta-title" className={`display ${s.title}`}>{cta.title}</h2>
      <div className={s.side}>
        <p className={s.text}>{cta.text}</p>
        <a className="btn" data-variant="chalk" href="#personalizar">Personalizar a minha</a>
        <a className="btn" data-variant="ghost" href={whatsappLink(brand.whatsapp, cta.message)} target="_blank" rel="noreferrer">Falar no WhatsApp</a>
      </div>
    </section>
  )
}
