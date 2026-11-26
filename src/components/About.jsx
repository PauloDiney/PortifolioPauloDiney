import { useRef } from 'react'
import {
  SiReact, SiJavascript, SiHtml5, SiCss3, SiThreedotjs, SiGreensock, SiFigma, SiGit, SiLaravel,
} from 'react-icons/si'
import photo from '../assets/img/paulo.webp'
import { education, experience, extras, projects } from '../data/content'
import { gsap, useGSAP } from '../lib/motion'
import './About.css'

const STATEMENT =
  'Sou um desenvolvedor front-end movido pela curiosidade visual. Transformo layouts complexos em interfaces limpas, responsivas e cheias de movimento — e hoje levo o 3D e o scroll cinematográfico para dentro da web.'

const tools = [
  { Icon: SiReact, name: 'React' },
  { Icon: SiJavascript, name: 'JavaScript' },
  { Icon: SiHtml5, name: 'HTML5' },
  { Icon: SiCss3, name: 'CSS3' },
  { Icon: SiGreensock, name: 'GSAP' },
  { Icon: SiThreedotjs, name: 'Three.js' },
  { Icon: SiFigma, name: 'Figma' },
  { Icon: SiGit, name: 'Git' },
  { Icon: SiLaravel, name: 'Laravel' },
]

const stats = [
  { value: projects.length, suffix: '', label: 'Projetos no ar' },
  { value: 1, suffix: 'º', label: 'Lugar no V SIPEC' },
  { value: 2021, suffix: '', label: 'Codando desde' },
]

const About = () => {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Título "PAULO DINEY" sobe por máscara
        gsap.from('.about__name .line-mask > span', {
          yPercent: 110,
          stagger: 0.1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.about__name', start: 'top 85%' },
        })

        // Foto: revela com clip-path e parallax
        gsap.from('.about__photo', {
          clipPath: 'inset(100% 0 0 0)',
          duration: 1.4,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: '.about__photo', start: 'top 85%' },
        })
        gsap.fromTo('.about__photo img', { yPercent: -8 }, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: '.about__photo', start: 'top bottom', end: 'bottom top', scrub: true },
        })

        // Texto acende palavra por palavra conforme o scroll
        gsap.fromTo('.about__statement .w', { opacity: 0.14 }, {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: '.about__statement', start: 'top 78%', end: 'bottom 45%', scrub: true },
        })

        // Contadores
        gsap.utils.toArray('.about__stat b').forEach((el) => {
          const end = Number(el.dataset.value)
          const obj = { v: end > 100 ? end - 40 : 0 }
          gsap.to(obj, {
            v: end,
            duration: 1.8,
            ease: 'power3.out',
            onUpdate: () => (el.textContent = Math.round(obj.v)),
            scrollTrigger: { trigger: el, start: 'top 90%' },
          })
        })

        // Ícones e cards em sequência
        gsap.from('.about__tools li', {
          y: 30,
          autoAlpha: 0,
          stagger: 0.06,
          duration: 0.8,
          ease: 'back.out(1.6)',
          scrollTrigger: { trigger: '.about__tools', start: 'top 88%' },
        })
        gsap.from('.about__card', {
          y: 60,
          autoAlpha: 0,
          stagger: 0.12,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.about__cards', start: 'top 85%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="about section-pad" id="sobre" ref={root}>
      <div className="about__head">
        <span className="eyebrow">02 — Sobre mim</span>
      </div>

      <div className="about__layout">
        <aside className="about__side">
          <div className="about__photo">
            <img src={photo} alt="Retrato de Paulo Diney" width="800" height="800" loading="lazy" />
          </div>
          <p className="about__hello">Olá! Eu sou</p>
          <h2 className="about__name display">
            <span className="line-mask"><span>Paulo</span></span>
            <span className="line-mask"><span>Diney</span></span>
          </h2>
          <div className="about__stats">
            {stats.map((s) => (
              <div className="about__stat" key={s.label}>
                <span>
                  <b data-value={s.value}>{s.value}</b>
                  {s.suffix}
                </span>
                <small>{s.label}</small>
              </div>
            ))}
          </div>
        </aside>

        <div className="about__main">
          <p className="about__statement">
            {STATEMENT.split(' ').map((w, i) => (
              <span className="w" key={i}>
                {w}{' '}
              </span>
            ))}
          </p>

          <h3 className="about__label">Ferramentas</h3>
          <ul className="about__tools">
            {tools.map(({ Icon, name }) => (
              <li key={name} title={name}>
                <Icon aria-hidden="true" />
                <span>{name}</span>
              </li>
            ))}
          </ul>

          <div className="about__cards">
            <article className="about__card">
              <h3 className="about__label">Formação</h3>
              {education.map((e) => (
                <div className="about__item" key={e.title}>
                  <time>{e.period}</time>
                  <strong>{e.title}</strong>
                  <span>{e.place}</span>
                </div>
              ))}
            </article>
            <article className="about__card">
              <h3 className="about__label">Experiência</h3>
              {experience.map((e) => (
                <div className="about__item" key={e.title}>
                  <time>{e.period}</time>
                  <strong>{e.title}</strong>
                  <span>{e.place}</span>
                </div>
              ))}
            </article>
            <article className="about__card about__card--wide">
              <h3 className="about__label">Idiomas &amp; cursos</h3>
              <dl className="about__extras">
                {extras.map((x) => (
                  <div key={x.label}>
                    <dt>{x.label}</dt>
                    <dd>{x.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
