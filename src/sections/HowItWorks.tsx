import { SectionHead } from '../components/SectionHead'
import { howItWorks } from '../content'
import s from './HowItWorks.module.css'

export function HowItWorks() {
  return (
    <section id="como-funciona" className={s.section} aria-labelledby="como-title">
      <SectionHead id="como-title" title={howItWorks.title} lead={howItWorks.lead} />
      <ol className={s.steps}>
        {howItWorks.steps.map((step, i) => (
          <li key={step.title}>
            <span className={`display ${s.num}`} aria-hidden="true">{i + 1}</span>
            <h3 className="display">{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
