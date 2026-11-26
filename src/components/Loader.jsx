import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import './Loader.css'

const Loader = ({ onDone }) => {
  const root = useRef(null)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set(root.current, { autoAlpha: 0 })
        doneRef.current()
        return
      }

      const counter = { v: 0 }
      const num = root.current.querySelector('.loader__num')
      const tl = gsap.timeline()

      tl.from('.loader__brand span', { yPercent: 110, stagger: 0.04, duration: 0.8, ease: 'power4.out' })
        .to(
          counter,
          {
            v: 100,
            duration: 1.8,
            ease: 'power2.inOut',
            onUpdate: () => (num.textContent = String(Math.round(counter.v)).padStart(3, '0')),
          },
          0.1,
        )
        .to('.loader__bar i', { scaleX: 1, duration: 1.8, ease: 'power2.inOut' }, 0.1)
        .to('.loader__inner', { yPercent: -30, autoAlpha: 0, duration: 0.6, ease: 'power3.in' })
        .add(() => doneRef.current(), '-=0.1')
        .to('.loader__panel', {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 1,
          ease: 'expo.inOut',
          stagger: 0.08,
        }, '-=0.2')
        .set(root.current, { display: 'none' })
    },
    { scope: root },
  )

  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="loader__panel loader__panel--red" />
      <div className="loader__panel loader__panel--black">
        <div className="loader__inner">
          <p className="loader__brand display">
            {'PAULO.DINEY'.split('').map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </p>
          <div className="loader__meta">
            <span>CARREGANDO PORTFÓLIO 2026</span>
            <span className="loader__num">000</span>
          </div>
          <div className="loader__bar">
            <i />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Loader
