import { benefits } from '../content'
import s from './Benefits.module.css'

/** Faixa que corre sozinha (CSS). Duas cópias seguidas para o loop não ter emenda. */
export function Benefits() {
  const row = benefits.flatMap((b) => [b, '✦'])
  return (
    <div className={s.strip}>
      <ul className={s.track} aria-label="Benefícios">
        {[...row, ...row].map((b, i) => (
          <li key={i} className={b === '✦' ? s.star : 'display'} aria-hidden={i >= row.length || b === '✦'}>{b}</li>
        ))}
      </ul>
    </div>
  )
}
