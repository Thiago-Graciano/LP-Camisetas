import { SectionHead } from '../components/SectionHead'
import { reviews } from '../content'
import s from './Reviews.module.css'

export function Reviews() {
  return (
    <section className={s.section} aria-labelledby="reviews-title">
      <SectionHead id="reviews-title" title={reviews.title} />
      <ul className={s.grid}>
        {reviews.items.map((r) => (
          <li key={r.name}>
            <figure className={s.card}>
              <span className={s.stars} role="img" aria-label="5 de 5 estrelas">★★★★★</span>
              <blockquote>{r.text}</blockquote>
              <figcaption>{r.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
