import { useRef, useState } from 'react'
import { SiGithub } from 'react-icons/si'
import { projects, links } from '../data/content'
import { gsap, useGSAP } from '../lib/motion'
import './Projects.css'

const pad = (n) => String(n).padStart(2, '0')

const Projects = () => {
  const root = useRef(null)
  const track = useRef(null)
  const [current, setCurrent] = useState(1)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const el = track.current
        const distance = () => el.scrollWidth - window.innerWidth
        const skewTo = gsap.quickTo('.pcard', 'skewX', { duration: 0.6, ease: 'power3' })

        // Scroll vertical → trilha horizontal
        const horizontal = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.projects__pin',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set('.projects__bar i', { scaleX: self.progress })
              // Inclina os cards conforme a velocidade do scroll
              const skew = gsap.utils.clamp(-6, 6, self.getVelocity() / -400)
              skewTo(skew)
            },
          },
        })

        // Parallax da imagem dentro de cada card + título por máscara
        gsap.utils.toArray('.pcard').forEach((card, i) => {
          gsap.fromTo(card.querySelector('.pcard__media img'), { xPercent: -9 }, {
            xPercent: 9,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontal,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          })

          gsap.from(card.querySelectorAll('.pcard__title .line-mask > span, .pcard__meta, .pcard__desc, .pcard__foot'), {
            yPercent: 100,
            autoAlpha: 0,
            stagger: 0.07,
            duration: 1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontal,
              start: 'left 85%',
              toggleActions: 'play none none reverse',
            },
          })

          gsap.from(card.querySelector('.pcard__media'), {
            clipPath: 'inset(0 0 0 100%)',
            duration: 1.3,
            ease: 'expo.inOut',
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontal,
              start: 'left 95%',
              toggleActions: 'play none none reverse',
            },
          })

          // Contador "01 / 09"
          gsap.to({}, {
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontal,
              start: 'left center',
              end: 'right center',
              onToggle: (self) => self.isActive && setCurrent(i + 1),
            },
          })
        })

        // Texto gigante de fundo desliza mais devagar (profundidade)
        gsap.to('.projects__bg', {
          xPercent: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: '.projects__pin',
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
      })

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
              <span className="line-mask"><span>Recap</span></span>
              <span className="line-mask"><span>Projetos <em>2026</em></span></span>
            </h2>
          </div>
          <div className="projects__counter" aria-live="polite">
            <b>{pad(current)}</b>
            <span>/ {pad(projects.length)}</span>
          </div>
        </header>

        <div className="projects__viewport">
          <ol className="projects__track" ref={track}>
            {projects.map((p, i) => (
              <li className={`pcard ${p.featured ? 'pcard--featured' : ''}`} key={p.title}>
                <a
                  className="pcard__media"
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="VER SITE"
                  aria-label={`Abrir ${p.title} (site)`}
                >
                  <img src={p.image} alt={`Tela do projeto ${p.title}`} loading="lazy" width="1600" height="800" />
                  <span className="pcard__index">{pad(i + 1)}</span>
                  {p.featured && <span className="pcard__badge">Novo</span>}
                </a>

                <div className="pcard__body">
                  <p className="pcard__meta">
                    <span>{p.kicker}</span>
                    <span>{p.year}</span>
                  </p>
                  <h3 className="pcard__title">
                    <span className="line-mask"><span>{p.title}</span></span>
                  </h3>
                  <p className="pcard__desc">{p.description}</p>
                  <div className="pcard__foot">
                    <ul className="pcard__tags">
                      {p.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <div className="pcard__links">
                      <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`Código de ${p.title} no GitHub`}>
                        <SiGithub />
                      </a>
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="pcard__live">
                        Ver site ↗
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            ))}

            <li className="pend">
              <p className="eyebrow">Fim da fase</p>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="pend__link display" data-cursor="GITHUB">
                Mais no
                <br />
                GitHub ↗
              </a>
            </li>
          </ol>
        </div>

        <div className="projects__bar section-pad" aria-hidden="true">
          <span>Role para navegar</span>
          <div>
            <i />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
