import { useRef } from 'react'
import { skills } from '../data/content'
import { gsap, useGSAP, ScrollTrigger } from '../lib/motion'
import './Skills.css'

const ribbonA = ['HTML5', 'CSS3', 'JavaScript', 'React', 'GSAP', 'Three.js', 'Figma', 'UI/UX']
const ribbonB = ['Interfaces', 'Animação', 'Experiências 3D', 'Responsivo', 'Scroll', 'Design']

const Ribbon = ({ items, className }) => (
  <div className={`ribbon ${className}`} aria-hidden="true">
    <div className="ribbon__inner">
      {[0, 1].map((k) => (
        <div className="ribbon__set" key={k}>
          {items.map((t) => (
            <span key={t}>
              {t}
              <i>✦</i>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
)

const SEGMENTS = 10

const Skills = () => {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Faixas infinitas em direções opostas; aceleram com a velocidade do scroll
        const loops = gsap.utils.toArray('.ribbon__inner').map((el, i) =>
          gsap.fromTo(el, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 28, ease: 'none', repeat: -1 }),
        )

        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 7)
            loops.forEach((l) => {
              gsap.to(l, { timeScale: boost, duration: 0.2, overwrite: true })
              gsap.to(l, { timeScale: 1, duration: 1.2, delay: 0.2 })
            })
          },
        })

        // Faixas giram levemente com o scroll
        gsap.fromTo('.ribbon--a', { rotate: -6 }, {
          rotate: -2,
          ease: 'none',
          scrollTrigger: { trigger: '.skills__ribbons', start: 'top bottom', end: 'bottom top', scrub: true },
        })
        gsap.fromTo('.ribbon--b', { rotate: 6 }, {
          rotate: 2,
          ease: 'none',
          scrollTrigger: { trigger: '.skills__ribbons', start: 'top bottom', end: 'bottom top', scrub: true },
        })

        gsap.from('.skills__title .line-mask > span', {
          yPercent: 110,
          stagger: 0.1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.skills__title', start: 'top 85%' },
        })

        // Barras de "atributos" enchem segmento por segmento
        gsap.utils.toArray('.stat').forEach((row) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 90%' } })
          tl.from(row, { autoAlpha: 0, x: -30, duration: 0.7, ease: 'power3.out' })
            .from(row.querySelectorAll('.stat__seg.is-on'), {
              scaleY: 0,
              stagger: 0.05,
              duration: 0.25,
              ease: 'back.out(3)',
            }, '-=0.3')
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="skills" id="habilidades" ref={root}>
      <div className="skills__ribbons">
        <Ribbon items={ribbonA} className="ribbon--a" />
        <Ribbon items={ribbonB} className="ribbon--b" />
      </div>

      <div className="skills__content section-pad">
        <div className="skills__intro">
          <span className="eyebrow">04 — Habilidades</span>
          <h2 className="skills__title display">
            <span className="line-mask"><span>Atributos</span></span>
            <span className="line-mask"><span>do jogador</span></span>
          </h2>
          <p>
            Tecnologias e ferramentas que uso no dia a dia para tirar ideias do Figma e colocá-las em movimento no
            navegador.
          </p>
        </div>

        <ul className="skills__list">
          {skills.map((s) => {
            const on = Math.round((s.value / 100) * SEGMENTS)
            return (
              <li className="stat" key={s.name}>
                <div className="stat__head">
                  <strong>{s.name}</strong>
                  <span>{s.level}</span>
                </div>
                <div className="stat__bar" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={s.value} aria-label={`${s.name}: ${s.level}`}>
                  {Array.from({ length: SEGMENTS }, (_, i) => (
                    <i key={i} className={`stat__seg ${i < on ? 'is-on' : ''}`} />
                  ))}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Skills
