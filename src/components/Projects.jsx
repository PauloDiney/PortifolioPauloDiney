import { useRef, useState } from 'react'
import { SiGithub } from 'react-icons/si'
import { projects, links } from '../data/content'
import { gsap, useGSAP } from '../lib/motion'
import './Projects.css'

const pad = (n) => String(n).padStart(2, '0')

// Posição de cada projeto no mosaico (ver grid-template-areas no CSS)
const layout = [
  { area: 'a', size: 'big' },
  { area: 'b', size: 'big' },
  { area: 'c', size: 'tall' },
  { area: 'd', size: 'tall' },
  { area: 'e', size: 'wide' },
  { area: 'f', size: 'big' },
  { area: 'g', size: 'small' },
  { area: 'h', size: 'small' },
  { area: 'i', size: 'small' },
]

// De qual lado os quadros entram: 'left' (esquerda → direita) ou 'right' (direita → esquerda)
const FROM = 'left'
const DIR = FROM === 'left' ? -1 : 1

// Coluna inicial de cada área, usada para definir a ordem de encaixe
const areaColumn = { a: 1, b: 4, c: 6, d: 1, e: 2, f: 4, g: 6, h: 2, i: 3, x: 6 }

const Projects = () => {
  const root = useRef(null)
  const [landed, setLanded] = useState(0)
  const landedRef = useRef(0)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Desktop: a seção trava e os quadros voam de um lado até grudarem no mosaico
      mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
        const tiles = gsap.utils.toArray('.tile', root.current)
        // O lado de onde vêm encaixa primeiro
        const order = [...tiles].sort((t1, t2) => {
          const c1 = areaColumn[t1.dataset.area]
          const c2 = areaColumn[t2.dataset.area]
          return (DIR === 1 ? c2 - c1 : c1 - c2) || t1.offsetTop - t2.offsetTop
        })
        const total = projects.length

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.projects__pin',
            start: 'top top',
            end: '+=220%',
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // Contador: quantos projetos já encaixaram
              const n = Math.min(total, Math.round(gsap.utils.mapRange(0, 0.82, 0, total, self.progress)))
              if (n !== landedRef.current) {
                landedRef.current = n
                setLanded(n)
              }
              gsap.set('.projects__bar i', { scaleX: self.progress })
            },
          },
        })

        const mosaic = root.current.querySelector('.mosaic')

        order.forEach((tile, i) => {
          tl.fromTo(
            tile,
            {
              // começa fora da tela, do lado escolhido, solto e girado
              x: () => {
                const left = mosaic.getBoundingClientRect().left + tile.offsetLeft
                const extra = 40 + gsap.utils.random(0, 260)
                return DIR === 1
                  ? window.innerWidth - left + extra
                  : -(left + tile.offsetWidth + extra)
              },
              y: () => gsap.utils.random(-160, 160),
              rotate: () => gsap.utils.random(-14, 14),
              scale: 0.82,
            },
            { x: 0, y: 0, rotate: 0, scale: 1, duration: 1, ease: 'power3.out' },
            i * 0.32,
          )
          // "Encaixe": a imagem dá um pequeno tranco ao grudar
          tl.fromTo(tile.querySelector('img'), { scale: 1.35 }, { scale: 1, duration: 0.6, ease: 'power2.out' }, i * 0.32 + 0.6)
        })

        // Respiro no final para ver o mosaico completo antes de seguir
        tl.to({}, { duration: 0.6 })

        gsap.to('.projects__bg', {
          xPercent: -35 * DIR,
          ease: 'none',
          scrollTrigger: { trigger: '.projects__pin', start: 'top top', end: '+=220%', scrub: true },
        })
      })

      // Celular: cada quadro desliza do mesmo lado ao entrar na tela
      mm.add('(max-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.tile', root.current).forEach((tile, i) => {
          gsap.fromTo(
            tile,
            { xPercent: (i % 2 ? 70 : 45) * DIR, rotate: 6 * DIR, autoAlpha: 0 },
            {
              xPercent: 0,
              rotate: 0,
              autoAlpha: 1,
              ease: 'power3.out',
              scrollTrigger: { trigger: tile, start: 'top 98%', end: 'top 70%', scrub: 0.8 },
            },
          )
        })
        setLanded(projects.length)
      })

      mm.add('(prefers-reduced-motion: reduce)', () => setLanded(projects.length))

      // Cabeçalho da seção
      gsap.from('.projects__title .line-mask > span', {
        yPercent: 110,
        stagger: 0.1,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.projects__head', start: 'top 80%' },
      })
    },
    { scope: root },
  )

  return (
    <section className="projects" id="projetos" ref={root}>
      <div className="projects__pin">
        <span className="projects__bg display" aria-hidden="true">
          Recap · Projetos · 2026 · Recap · Projetos · 2026
        </span>

        <header className="projects__head section-pad">
          <div>
            <span className="eyebrow">03 — Projetos</span>
            <h2 className="projects__title display">
              <span className="line-mask">
                <span>
                  Recap Projetos <em>2026</em>
                </span>
              </span>
            </h2>
          </div>
          <div className="projects__counter" aria-hidden="true">
            <b>{pad(landed)}</b>
            <span>/ {pad(projects.length)}</span>
          </div>
        </header>

        <ul className="mosaic section-pad">
          {projects.map((p, i) => {
            const { area, size } = layout[i] ?? { area: 'auto', size: 'small' }
            return (
              <li key={p.title} className={`tile tile--${size}`} data-area={area}>
                <img src={p.image} alt="" loading="lazy" width="1600" height="800" />
                <a
                  className="tile__link"
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="VER SITE"
                  aria-label={`${p.title} — abrir site`}
                />
                <span className="tile__index" aria-hidden="true">{pad(i + 1)}</span>
                {p.featured && <span className="tile__badge">Novo</span>}
                <div className="tile__info">
                  <p className="tile__kicker">{p.kicker}</p>
                  <h3 className="tile__title">{p.title}</h3>
                  {size === 'big' && <p className="tile__desc">{p.description}</p>}
                  <div className="tile__foot">
                    <ul className="tile__tags">
                      {p.tags.slice(0, size === 'small' ? 2 : 4).map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <a
                      className="tile__gh"
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Código de ${p.title} no GitHub`}
                    >
                      <SiGithub />
                    </a>
                  </div>
                </div>
              </li>
            )
          })}

          <li className="tile tile--cta" data-area="x">
            <a href={links.github} target="_blank" rel="noopener noreferrer" data-cursor="GITHUB">
              <span className="tile__kicker">Fim da fase</span>
              <strong className="display">
                Mais no
                <br />
                GitHub ↗
              </strong>
            </a>
          </li>
        </ul>

        <div className="projects__bar section-pad" aria-hidden="true">
          <span>Role para montar</span>
          <div>
            <i />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
