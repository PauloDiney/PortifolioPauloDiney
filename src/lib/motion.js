import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis = null

/** Cria o scroll suave e o sincroniza com o ScrollTrigger. Retorna a função de limpeza. */
export function initSmoothScroll() {
  if (prefersReducedMotion()) return () => {}

  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export const getLenis = () => lenis

/** Rola até um seletor/elemento usando Lenis quando disponível. */
export function scrollToTarget(target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (el == null) return
  if (lenis) {
    lenis.scrollTo(el, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4), ...opts })
  } else if (typeof el === 'number') {
    window.scrollTo({ top: el, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
}

/** Intercepta cliques em links âncora (#id) para usar o scroll suave. */
export function handleAnchorClick(e) {
  const href = e.currentTarget.getAttribute('href')
  if (!href || !href.startsWith('#')) return
  e.preventDefault()
  scrollToTarget(href === '#top' || href === '#inicio' ? 0 : href)
}
