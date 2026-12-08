import type { FormEvent } from 'react'
import { JerseyBack, type Custom } from '../components/Jersey'
import { brand, product } from '../content'
import { whatsappLink } from '../lib/whatsapp'
import s from './Personalizer.module.css'

export type Order = Custom & { size: string }
type Props = { order: Order; onChange: (o: Order) => void }

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

/** Formulário controlado: o nome e o número aparecem nas costas da camisa enquanto a pessoa digita. */
export function Personalizer({ order, onChange }: Props) {
  const set = (patch: Partial<Order>) => onChange({ ...order, ...patch })

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const font = product.fonts.find((f) => f.id === order.font)?.label
    const text = `Oi! Quero a ${product.name}, tamanho ${order.size}, com o nome ${order.name} e o número ${order.number} (fonte ${font}).`
    window.open(whatsappLink(brand.whatsapp, text), '_blank', 'noopener')
  }

  return (
    <div className={s.wrap}>
      <div data-preview className={s.preview}><JerseyBack {...order} /></div>
      <form className={s.panel} onSubmit={onSubmit} aria-labelledby="personalizar-title">
        <h2 id="personalizar-title" className={`display ${s.title}`}>{product.name}</h2>
        <p className={s.price}>
          <strong className="display">{brl.format(product.price)}</strong>
          ou {product.installments}x de {brl.format(product.price / product.installments)} sem juros
        </p>
        <hr className={s.rule} />
        <div className={s.row}>
          <label className={s.field}>
            Nome nas costas
            <span className={s.box}>
              <input
                value={order.name}
                onChange={(e) => set({ name: e.target.value.toUpperCase().replace(/[^A-ZÀ-Ú ]/g, '') })}
                maxLength={product.maxName}
                required
                autoComplete="off"
              />
              <small>{order.name.length} de {product.maxName}</small>
            </span>
          </label>
          <label className={`${s.field} ${s.small}`}>
            Número
            <span className={s.box}>
              <input
                value={order.number}
                onChange={(e) => set({ number: e.target.value.replace(/\D/g, '').slice(0, 2) })}
                inputMode="numeric"
                required
              />
            </span>
          </label>
        </div>
        <fieldset className={s.choices}>
          <legend>Tamanho</legend>
          {product.sizes.map((size) => (
            <label key={size} className={s.chip}>
              <input type="radio" name="size" checked={order.size === size} onChange={() => set({ size })} />
              {size}
            </label>
          ))}
        </fieldset>
        <fieldset className={s.choices}>
          <legend>Fonte da estampa</legend>
          {product.fonts.map((f) => (
            <label key={f.id} className={s.chip}>
              <input type="radio" name="font" checked={order.font === f.id} onChange={() => set({ font: f.id })} />
              {f.label}
            </label>
          ))}
        </fieldset>
        <button className="btn" data-variant="ink" type="submit">Comprar pelo WhatsApp</button>
        <p className={s.note}>Personalização inclusa no preço. Envio em até 3 dias úteis.</p>
      </form>
    </div>
  )
}
