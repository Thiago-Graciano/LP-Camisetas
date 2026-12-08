import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP)

// As mesmas curvas das specs do Figma: "zoom" para movimentos grandes, "enter" para entradas.
CustomEase.create('zoom', '0.7,0,0.2,1')
CustomEase.create('enter', '0.16,1,0.3,1')

/** Condições para gsap.matchMedia(). Toda animação de scroll fica dentro de `motion`. */
export const MEDIA = {
  motion: '(prefers-reduced-motion: no-preference)',
  desktop: '(min-width: 900px)',
} as const

// Medidas e posições dependem da fonte final: recalcula sempre que uma fonte termina de carregar.
document.fonts.addEventListener('loadingdone', () => ScrollTrigger.refresh())

export const prefersMotion = () => matchMedia(MEDIA.motion).matches

export { gsap, ScrollTrigger, useGSAP }
