import { useEffect, useRef, useState } from 'react'
import type { JerseyDesign } from '../lib/jersey/design'
import { loadMap } from '../lib/jersey/maps'
import { drawPrint, paintJersey, printFont, type Side } from '../lib/jersey/paint'

type Props = { design: JerseyDesign; side: Side; label: string; className?: string }

let scratch: HTMLCanvasElement | undefined // canvas de rascunho do nome e número, reaproveitado

/** Um lado da camisa: a foto real recolorida com a estampa, as cores e (nas costas) o nome e o número. */
export function JerseyPhoto({ design, side, label, className }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    Promise.all([loadMap(side), document.fonts.load(printFont(design)).catch(() => {})]).then(([map]) => {
      if (cancelled || !canvas.current) return
      const ctx = canvas.current.getContext('2d')!
      const out = ctx.createImageData(map.width, map.height)
      let print: ImageData | undefined
      if (side === 'back') {
        scratch ??= document.createElement('canvas')
        scratch.width = map.width
        scratch.height = map.height
        print = drawPrint(scratch, design)
      }
      paintJersey(out, map, design, side, print)
      ctx.putImageData(out, 0, 0)
      setReady(true)
    })
    return () => {
      cancelled = true
    }
  }, [design, side])

  return <canvas ref={canvas} className={className} width={752} height={848} role="img" aria-label={label} data-ready={ready} />
}
