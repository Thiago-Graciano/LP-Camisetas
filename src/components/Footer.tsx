import { brand, footer } from '../content'
import s from './Footer.module.css'

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.top}>
        <p className={`display ${s.logo}`}>{brand.name}</p>
        <div className={s.cols}>
          {footer.columns.map((c) => (
            <div key={c.title}>
              <p className={s.colTitle}>{c.title}</p>
              <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <p className={s.legal}>{footer.legal}</p>
    </footer>
  )
}
