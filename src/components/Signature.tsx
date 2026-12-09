import { useRef } from 'react'
import { gsap, MEDIA, ScrollTrigger, useGSAP } from '../lib/motion'
import { hideSignature, writeSignature, type SignatureData } from '../lib/signature'

type Props = {
  data: SignatureData
  label: string
  className?: string
  /** Escreve sozinha ao entrar na tela. Sem isso, quem usa chama writeSignature quando quiser. */
  autoWrite?: boolean
}

/** Assinatura em SVG. Sem animação (prefers-reduced-motion), aparece pronta. */
export function Signature({ data, label, className, autoWrite = false }: Props) {
  const svg = useRef<SVGSVGElement>(null)

  useGSAP(() => {
    if (!autoWrite) return
    gsap.matchMedia().add(MEDIA.motion, () => {
      hideSignature(svg.current!)
      ScrollTrigger.create({ trigger: svg.current, start: 'top 85%', once: true, onEnter: () => writeSignature(svg.current!) })
    })
  }, { scope: svg })

  return (
    <svg ref={svg} className={className} viewBox={data.viewBox} role="img" aria-label={label}>
      {data.strokes.map((d, i) => <path key={i} data-stroke d={d} />)}
      <circle data-pen r="1.7" opacity="0" />
    </svg>
  )
}
