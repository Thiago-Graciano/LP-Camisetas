import { useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent } from 'react'
import { JerseyCard } from '../components/JerseyCard'
import { brand, legends, product } from '../content'
import { COLORS, MAX_NAME, PATTERNS, sanitizeName, sanitizeNumber, type JerseyDesign, type Pattern } from '../lib/jersey/design'
import { turnCard } from '../lib/jersey/turn'
import { whatsappLink } from '../lib/whatsapp'
import s from './Personalizer.module.css'

export type Order = JerseyDesign & { size: string }
export type Side = 'front' | 'back'
type Props = {
  order: Order
  onChange: (o: Order) => void
  /** Pede para a camisa do hero virar (frente ao mexer no modelo, costas ao mexer no nome). */
  onSide?: (side: Side) => void
}

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const colorName = (hex: string) => COLORS.find((c) => c.hex === hex)?.label ?? hex

/** Miniatura CSS de cada estampa, já nas cores escolhidas. */
const patternPreview = (p: Pattern, a: string, b: string): CSSProperties => ({
  background: {
    stripes: `repeating-linear-gradient(90deg, ${a} 0 5px, ${b} 5px 10px)`,
    hoops: `repeating-linear-gradient(0deg, ${a} 0 6px, ${b} 6px 12px)`,
    sash: `linear-gradient(135deg, ${a} 38%, ${b} 38% 62%, ${a} 62%)`,
    halves: `linear-gradient(90deg, ${b} 50%, ${a} 50%)`,
    plain: a,
  }[p],
})

// O personalizador só tem a própria camisa quando não divide o palco com a do hero:
// no celular e sem animação (nesses casos ele fica abaixo do hero, longe da outra camisa).
const OWN_PREVIEW = '(max-width: 899px), (prefers-reduced-motion: reduce)'
const subscribe = (cb: () => void) => {
  const mq = matchMedia(OWN_PREVIEW)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const useOwnPreview = () => useSyncExternalStore(subscribe, () => matchMedia(OWN_PREVIEW).matches)

/**
 * Personalizador em duas abas: "Modelo" (estampa e cores) e "Nome e número". Tudo é controlado
 * pelo pai, então a camisa 3D (do hero e do último armário) muda enquanto a pessoa escolhe.
 */
export function Personalizer({ order, onChange, onSide }: Props) {
  const [tab, setTab] = useState<Side>('front')
  const ownPreview = useOwnPreview()
  const preview = useRef<HTMLDivElement>(null)

  const face = (side: Side) => {
    turnCard(preview.current, side)
    onSide?.(side)
  }
  const set = (patch: Partial<Order>, side: Side) => {
    onChange({ ...order, ...patch })
    face(side)
  }
  const openTab = (side: Side) => {
    setTab(side)
    face(side)
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const pattern = PATTERNS.find((p) => p.id === order.pattern)?.label.toLowerCase()
    const font = product.fonts.find((f) => f.id === order.font)?.label
    const text =
      `Oi! Quero uma camisa ${pattern}, ${colorName(order.primary).toLowerCase()} com ${colorName(order.secondary).toLowerCase()}, ` +
      `tamanho ${order.size}, com o nome ${order.name.trim()} e o número ${order.number} (fonte ${font}).`
    window.open(whatsappLink(brand.whatsapp, text), '_blank', 'noopener')
  }

  return (
    <div className={s.wrap}>
      {ownPreview && (
        <div ref={preview} className={s.preview}>
          <JerseyCard design={order} className={s.jersey} />
          <div className={s.sides} role="group" aria-label="Ver a camisa">
            <button type="button" onClick={() => face('front')}>Frente</button>
            <button type="button" onClick={() => face('back')}>Costas</button>
          </div>
        </div>
      )}

      <form className={s.panel} onSubmit={onSubmit} aria-labelledby="personalizar-title">
        <h2 id="personalizar-title" className={`display ${s.title}`}>Monte a sua camisa</h2>
        <p className={s.price}>
          <strong className="display">{brl.format(product.price)}</strong>
          ou {product.installments}x de {brl.format(product.price / product.installments)} sem juros
        </p>

        <div className={s.kits} role="group" aria-label="Kits prontos">
          <span className={s.label}>Kits prontos</span>
          {legends.map((l) => (
            <button
              key={l.name}
              type="button"
              className={s.kit}
              onClick={() => set({ pattern: l.kit.pattern, primary: l.kit.primary, secondary: l.kit.secondary, font: l.kit.font }, 'front')}
            >
              <i style={patternPreview(l.kit.pattern, l.kit.primary, l.kit.secondary)} />
              {l.product}
            </button>
          ))}
        </div>

        <div className={s.tabs} role="tablist" aria-label="Personalização">
          {(['front', 'back'] as const).map((side) => (
            <button
              key={side}
              type="button"
              role="tab"
              id={`tab-${side}`}
              aria-controls={`painel-${side}`}
              aria-selected={tab === side}
              className={s.tab}
              onClick={() => openTab(side)}
            >
              {side === 'front' ? 'Modelo' : 'Nome e número'}
            </button>
          ))}
        </div>

        <div id="painel-front" role="tabpanel" aria-labelledby="tab-front" className={s.tabPanel} hidden={tab !== 'front'}>
          <fieldset className={s.choices}>
            <legend>Estampa</legend>
            {PATTERNS.map((p) => (
              <label key={p.id} className={`${s.chip} ${s.patternChip}`}>
                <input type="radio" name="pattern" checked={order.pattern === p.id} onChange={() => set({ pattern: p.id }, 'front')} />
                <i style={patternPreview(p.id, order.primary, order.secondary)} />
                {p.label}
              </label>
            ))}
          </fieldset>
          {(['primary', 'secondary'] as const).map((key) => (
            <fieldset key={key} className={s.swatches}>
              <legend>{key === 'primary' ? 'Cor principal' : 'Cor de detalhe'}<span>{colorName(order[key])}</span></legend>
              {COLORS.map((c) => (
                <label key={c.hex} className={s.swatch} style={{ '--c': c.hex } as CSSProperties} title={c.label}>
                  <input type="radio" name={key} checked={order[key] === c.hex} onChange={() => set({ [key]: c.hex }, 'front')} aria-label={c.label} />
                </label>
              ))}
            </fieldset>
          ))}
        </div>

        <div id="painel-back" role="tabpanel" aria-labelledby="tab-back" className={s.tabPanel} hidden={tab !== 'back'}>
          <div className={s.row}>
            <label className={s.field}>
              Nome nas costas
              <span className={s.box}>
                <input
                  value={order.name}
                  onChange={(e) => set({ name: sanitizeName(e.target.value) }, 'back')}
                  onFocus={() => face('back')}
                  maxLength={MAX_NAME}
                  required
                  autoComplete="off"
                />
                <small>{order.name.length} de {MAX_NAME}</small>
              </span>
            </label>
            <label className={`${s.field} ${s.small}`}>
              Número
              <span className={s.box}>
                <input
                  value={order.number}
                  onChange={(e) => set({ number: sanitizeNumber(e.target.value) }, 'back')}
                  onFocus={() => face('back')}
                  inputMode="numeric"
                  required
                />
              </span>
            </label>
          </div>
          <p className={s.help}>Nomes longos diminuem para caber entre os ombros, como na camisa de verdade.</p>
          <fieldset className={s.choices}>
            <legend>Fonte da estampa</legend>
            {product.fonts.map((f) => (
              <label key={f.id} className={s.chip}>
                <input type="radio" name="font" checked={order.font === f.id} onChange={() => set({ font: f.id }, 'back')} />
                {f.label}
              </label>
            ))}
          </fieldset>
        </div>

        <fieldset className={s.choices}>
          <legend>Tamanho</legend>
          {product.sizes.map((size) => (
            <label key={size} className={s.chip}>
              <input type="radio" name="size" checked={order.size === size} onChange={() => onChange({ ...order, size })} />
              {size}
            </label>
          ))}
        </fieldset>
        <button className="btn" data-variant="ink" type="submit">Comprar pelo WhatsApp</button>
        <p className={s.note}>Personalização inclusa no preço. Envio em até 3 dias úteis.</p>
      </form>
    </div>
  )
}
