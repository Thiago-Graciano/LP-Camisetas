import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'
import { gsap, prefersMotion, ScrollTrigger } from './motion'

/** Scroll suave (Lenis) movido pelo ticker do GSAP, para o ScrollTrigger ler a mesma posição. */
export function useSmoothScroll() {
  useEffect(() => {
    if (!prefersMotion()) return
    const lenis = new Lenis({ anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])
}
