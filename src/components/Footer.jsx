import { useRef } from 'react'
import { sections, links } from '../data/content'
import { gsap, useGSAP, handleAnchorClick } from '../lib/motion'
import './Footer.css'

const Footer = () => {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.footer__word .ch', {
          yPercent: 100,
          stagger: 0.035,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.footer__word', start: 'top 95%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <footer className="footer section-pad" ref={root}>
      <div className="footer__top">
        <nav aria-label="Rodapé">
          <ul className="footer__links">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={handleAnchorClick}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="footer__links">
          <li><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href={links.cv} download>Currículo</a></li>
        </ul>
        <a href="#top" className="footer__top-btn" onClick={handleAnchorClick} data-cursor="TOPO">
          Voltar ao topo ↑
        </a>
      </div>

      <p className="footer__word display" aria-hidden="true">
        {'PAULO DINEY'.split('').map((c, i) => (
          <span className="ch-mask" key={i}>
            <span className="ch">{c === ' ' ? ' ' : c}</span>
          </span>
        ))}
      </p>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Paulo Diney</span>
        <span>Desenvolvedor Front-end &amp; UI/UX</span>
        <span>Feito com React + GSAP</span>
      </div>
    </footer>
  )
}

export default Footer
