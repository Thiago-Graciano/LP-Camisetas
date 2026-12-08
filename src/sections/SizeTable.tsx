import { sizeTable } from '../content'
import s from './SizeTable.module.css'

export function SizeTable() {
  return (
    <section id="tamanhos" className={`light ${s.section}`} aria-labelledby="tamanhos-title">
      <div className={s.intro}>
        <h2 id="tamanhos-title" className={`display ${s.title}`}>{sizeTable.title}</h2>
        <p className="lead">{sizeTable.text}</p>
      </div>
      <table className={s.table}>
        <thead>
          <tr>{sizeTable.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {sizeTable.rows.map(([size, ...cells]) => (
            <tr key={size}>
              <th scope="row" className="display">{size}</th>
              {cells.map((c, i) => <td key={i} className="display">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
