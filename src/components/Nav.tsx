import { brand, nav } from '../content'
import s from './Nav.module.css'

export function Nav() {
  return (
    <header className={s.nav}>
      <a href="#top" className={`display ${s.logo}`}>{brand.name}</a>
      <nav aria-label="Seções">
        <ul className={s.links}>
          {nav.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </nav>
      <a className={`btn ${s.cta}`} data-variant="chalk" href="#personalizar">Comprar</a>
    </header>
  )
}
