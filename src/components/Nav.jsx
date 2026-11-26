import { useEffect, useRef, useState } from 'react'
import { sections, links } from '../data/content'
import { handleAnchorClick, getLenis } from '../lib/motion'
import './Nav.css'

const Nav = () => {
  const [active, setActive] = useState(0)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const progressRef = useRef(null)

  useEffect(() => {
    let lastY = window.scrollY
    let raf = 0

    const update = () => {
      raf = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progressRef.current) progressRef.current.style.transform = `scaleY(${max > 0 ? y / max : 0})`

      setScrolled(y > 40)
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > window.innerHeight * 0.6)
        lastY = y
      }

      // Seção ativa = última cujo topo já passou do meio da tela
      const mid = window.innerHeight * 0.5
      let current = 0
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= mid) current = i
      })
      setActive(current)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Menu mobile trava o scroll
  useEffect(() => {
    const lenis = getLenis()
    if (open) lenis?.stop()
    else lenis?.start()
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])

  const go = (e) => {
    // Libera o scroll antes de navegar (o menu aberto trava o Lenis)
    document.documentElement.style.overflow = ''
    getLenis()?.start()
    setOpen(false)
    handleAnchorClick(e)
  }

  return (
    <>
      <header className={`nav ${open ? 'is-open' : ''} ${hidden && !open ? 'is-hidden' : ''} ${scrolled && !open ? 'is-scrolled' : ''}`}>
        <a href="#inicio" className="nav__logo" onClick={go} aria-label="Paulo Diney — início">
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <path d="M14 14h20a14 14 0 0 1 0 28h-8v8H14z" fill="currentColor" />
            <circle cx="33" cy="28" r="5" fill="#000" />
          </svg>
          <span>PAULO.DINEY</span>
        </a>

        <nav className="nav__tabs" aria-label="Seções">
          {sections.slice(1).map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={go}
              className={active === i + 1 ? 'is-active' : ''}
              aria-current={active === i + 1 ? 'true' : undefined}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <a className="nav__cv" href={links.cv} download>
          Currículo <span aria-hidden="true">↓</span>
        </a>

        <button
          className={`nav__burger ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          <i />
          <i />
        </button>
      </header>

      <div id="mobile-menu" className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <ul>
          {sections.map((s, i) => (
            <li key={s.id} style={{ '--i': i }}>
              <a href={`#${s.id}`} onClick={go} tabIndex={open ? 0 : -1}>
                <small>0{i + 1}</small>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="menu__cv" href={links.cv} download tabIndex={open ? 0 : -1}>
          Baixar currículo ↓
        </a>
      </div>

      <aside className="rail" aria-hidden="true">
        <span className="rail__num">0{active + 1}</span>
        <div className="rail__track">
          <i ref={progressRef} />
        </div>
        <span className="rail__label">{sections[active].label}</span>
      </aside>
    </>
  )
}

export default Nav
