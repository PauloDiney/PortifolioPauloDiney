import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import './Cursor.css'

/** Cursor customizado: ponto vermelho + anel que segue com atraso. Só em mouse. */
const Cursor = () => {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine || prefersReducedMotion()) return

    document.documentElement.classList.add('has-cursor')
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })

    let px = -100
    let py = -100

    const move = (e) => {
      px = e.clientX
      py = e.clientY
      dx(px)
      dy(py)
      rx(px)
      ry(py)
    }

    const over = (e) => {
      const target = e.target?.closest?.('[data-cursor], a, button, input, textarea, label')
      const text = target?.dataset?.cursor
      ring.current.classList.toggle('is-hover', !!target)
      ring.current.classList.toggle('is-label', !!text)
      label.current.textContent = text || ''
    }

    // O conteúdo se move sob o mouse durante o scroll: reavalia o alvo
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const el = document.elementFromPoint(px, py)
        if (el) over({ target: el })
      })
    }

    const leave = () => gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.2 })
    const enter = () => gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.2 })

    window.addEventListener('pointermove', move)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', leave)
    document.documentElement.addEventListener('pointerenter', enter)

    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
      document.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
      document.documentElement.removeEventListener('pointerenter', enter)
    }
  }, [])

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor__ring" ref={ring}>
        <span ref={label} />
      </div>
      <div className="cursor__dot" ref={dot} />
    </div>
  )
}

export default Cursor
