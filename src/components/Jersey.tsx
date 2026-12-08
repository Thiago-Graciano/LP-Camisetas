import type { CSSProperties } from 'react'
import { images } from '../content'
import s from './Jersey.module.css'

export type Custom = { name: string; number: string; font: string }

/** Costas da camisa com nome e número desenhados por cima da foto lisa, em tempo real. */
export function JerseyBack({ name, number, font, className = '' }: Custom & { className?: string }) {
  return (
    <div className={`${s.jersey} ${className}`} data-font={font} style={{ backgroundImage: `url(${images.costasLisa})` } as CSSProperties}>
      <span className={s.name}>{name}</span>
      <span className={s.number}>{number}</span>
    </div>
  )
}

/** Card com frente e costas para o giro 3D (rotateY) do hero. */
export function JerseyFlip(custom: Custom) {
  return (
    <div data-flip className={s.flip}>
      <img className={`${s.face} ${s.front}`} src={images.frente} alt="Camisa retrô listrada, vista de frente" fetchPriority="high" />
      <JerseyBack {...custom} className={`${s.face} ${s.back}`} />
    </div>
  )
}
