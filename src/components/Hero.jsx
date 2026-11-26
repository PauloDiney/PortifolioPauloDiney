import { useRef } from 'react'
import { SiGithub, SiInstagram } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa6'
import photo from '../assets/img/paulo.webp'
import { links } from '../data/content'
import { gsap, useGSAP, handleAnchorClick } from '../lib/motion'
import './Hero.css'

const TITLE = 'PORTFÓLIO'

const menu = [
  { href: '#sobre', label: 'Iniciar' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#contato', label: 'Contato' },
]

const Hero = ({ ready }) => {
  const root = useRef(null)

  useGSAP(
    () => {
      if (!ready) {
        gsap.set('.hero__stage', { autoAlpha: 0 })
        return
      }

      const mm = gsap.matchMedia()

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          reduce: '(prefers-reduced-motion: reduce)',
        },
        (ctx) => {
          if (ctx.conditions.reduce) return

          // Intro: a "tela de start" monta peça por peça
          const intro = gsap.timeline({ defaults: { ease: 'expo.out' } })
          intro
            .from('.hero__shape', { scaleX: 0, transformOrigin: 'left center', duration: 1.3 })
            .from('.hero__photo', { clipPath: 'inset(0 100% 0 0)', duration: 1.4 }, 0.15)
            .from('.hero__photo img', { scale: 1.4, duration: 1.8 }, 0.15)
            .from('.hero__title .ch', { yPercent: 115, rotate: 8, stagger: 0.045, duration: 1.2 }, 0.35)
            .from('.hero__year', { autoAlpha: 0, x: -20, duration: 1 }, 0.9)
            .from('.hero__role', { autoAlpha: 0, y: 14, duration: 1 }, 1)
            .from('.hero__menu li', { autoAlpha: 0, x: -24, stagger: 0.08, duration: 0.9 }, 1.05)
            .from('.hero__bottom > *', { autoAlpha: 0, y: 16, stagger: 0.08, duration: 0.9 }, 1.2)

          // Scroll: o Hero fica preso e se desmancha enquanto o "Sobre" sobe por cima
          const out = gsap.timeline({
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: '+=100%',
              pin: true,
              pinSpacing: false,
              scrub: 0.8,
            },
          })

          out
            .to('.hero__title .ch', {
              y: (i) => -60 - Math.abs(i - 4) * 38,
              rotate: (i) => (i - 4) * 4,
              autoAlpha: 0,
              stagger: { each: 0.03, from: 'center' },
              ease: 'none',
            }, 0)
            .to('.hero__visual', { scale: 1.18, yPercent: -8, autoAlpha: 0.15, ease: 'none' }, 0)
            .to('.hero__shape', { scaleX: 1.6, ease: 'none' }, 0)
            .to('.hero__info', { y: -80, autoAlpha: 0, ease: 'none' }, 0)
            .to('.hero__bottom', { autoAlpha: 0, ease: 'none' }, 0)
            .to('.hero__glow', { scale: 1.6, autoAlpha: 0.2, ease: 'none' }, 0)
        },
      )
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  )

  // Leve parallax do visual seguindo o mouse
  const onMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const { innerWidth: w, innerHeight: h } = window
    const x = (e.clientX / w - 0.5) * 2
    const y = (e.clientY / h - 0.5) * 2
    gsap.to('.hero__photo img', { x: x * -14, y: y * -10, duration: 1.2, ease: 'power3' })
    gsap.to('.hero__shape', { x: x * 10, y: y * 6, duration: 1.4, ease: 'power3' })
  }

  return (
    <section className="hero" id="inicio" ref={root} onPointerMove={onMove}>
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__stage">
        <div className="hero__visual">
          <div className="hero__shape" aria-hidden="true" />
          <div className="hero__photo">
            <img src={photo} alt="Paulo Diney" width="800" height="800" />
          </div>
        </div>

        <div className="hero__info">
          <h1 className="hero__heading">
            <span className="hero__title display" aria-label="Portfólio">
              {TITLE.split('').map((c, i) => (
                <span className="ch-mask" key={i} aria-hidden="true">
                  <span className="ch">{c}</span>
                </span>
              ))}
            </span>
            <span className="hero__year display">2026</span>
          </h1>

          <p className="hero__role">
            <span className="hero__check" aria-hidden="true" />
            Paulo Diney · Desenvolvedor Front-end &amp; UI/UX Designer
          </p>

          <nav aria-label="Menu inicial">
            <ul className="hero__menu">
              {menu.map((m) => (
                <li key={m.href}>
                  <a href={m.href} onClick={handleAnchorClick}>
                    <span className="hero__arrow" aria-hidden="true">▸</span>
                    {m.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="hero__bottom">
          <span className="hero__crumb">PAULO DINEY / 001</span>
          <a href="#sobre" className="hero__scroll" onClick={handleAnchorClick}>
            Role para explorar
            <i aria-hidden="true" />
          </a>
          <div className="hero__social">
            <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <SiGithub />
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <SiInstagram />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
