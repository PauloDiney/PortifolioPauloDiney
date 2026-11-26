import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { SiGithub, SiInstagram, SiWhatsapp } from 'react-icons/si'
import { FaLinkedinIn, FaEnvelope } from 'react-icons/fa6'
import photo from '../assets/img/paulo.webp'
import { links } from '../data/content'
import { gsap, useGSAP } from '../lib/motion'
import './Contact.css'

const EMAILJS = {
  service: 'service_e8fhaso',
  template: 'template_02on144',
  publicKey: 'w1u3j5MMjRTaX4fVn',
}

const socials = [
  { Icon: SiGithub, label: 'GitHub', handle: '/PauloDiney', href: links.github },
  { Icon: FaLinkedinIn, label: 'LinkedIn', handle: '/in/paulodiney', href: links.linkedin },
  { Icon: SiInstagram, label: 'Instagram', handle: '@paulodiney', href: links.instagram },
  { Icon: SiWhatsapp, label: 'WhatsApp', handle: '(18) 98110-4236', href: links.whatsapp },
  { Icon: FaEnvelope, label: 'E-mail', handle: links.email, href: `mailto:${links.email}` },
]

const empty = { name: '', contactMethod: 'email', emailOrPhone: '', message: '' }

const Contact = () => {
  const root = useRef(null)
  const [form, setForm] = useState(empty)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // "OBRIGADO" preenche de vermelho e desliza com o scroll
        gsap.fromTo('.contact__big', { backgroundPositionX: '100%', xPercent: 8 }, {
          backgroundPositionX: '0%',
          xPercent: -8,
          ease: 'none',
          scrollTrigger: { trigger: '.contact__big', start: 'top bottom', end: 'bottom 30%', scrub: true },
        })
        gsap.from('.contact__year', {
          autoAlpha: 0,
          y: 30,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.contact__big', start: 'top 70%' },
        })
        gsap.from('.contact__social li', {
          autoAlpha: 0,
          x: -30,
          stagger: 0.07,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.contact__social', start: 'top 85%' },
        })
        gsap.from('.contact__form .field, .contact__form .contact__submit', {
          autoAlpha: 0,
          y: 30,
          stagger: 0.08,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.contact__form', start: 'top 85%' },
        })
        gsap.from('.contact__avatar', {
          scale: 0,
          rotate: -30,
          duration: 1.2,
          ease: 'back.out(1.6)',
          scrollTrigger: { trigger: '.contact__avatar', start: 'top 90%' },
        })
      })
    },
    { scope: root },
  )

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setStatus(null)
    const { name, contactMethod, emailOrPhone, message } = form

    if (contactMethod === 'whatsapp') {
      const text = encodeURIComponent(`*Nome:* ${name}\n*Contato:* ${emailOrPhone}\n*Mensagem:* ${message}`)
      window.open(`https://wa.me/${links.whatsappNumber}?text=${text}`, '_blank', 'noopener')
      setForm(empty)
      setSending(false)
      return
    }

    try {
      await emailjs.send(
        EMAILJS.service,
        EMAILJS.template,
        { from_name: name, from_email: emailOrPhone, message, to_name: 'Paulo Diney' },
        EMAILJS.publicKey,
      )
      setStatus('success')
      setForm(empty)
    } catch (err) {
      console.error('Erro ao enviar email:', err)
      setStatus('error')
    } finally {
      setSending(false)
      setTimeout(() => setStatus(null), 6000)
    }
  }

  const isEmail = form.contactMethod === 'email'

  return (
    <section className="contact" id="contato" ref={root}>
      <div className="contact__hero section-pad">
        <span className="eyebrow">05 — Contato</span>
        <h2 className="contact__big display" aria-label="Obrigado, 2026">
          Obrigado
        </h2>
        <span className="contact__year display" aria-hidden="true">2026</span>
      </div>

      <div className="contact__layout section-pad">
        <aside className="contact__side">
          <div className="contact__me">
            <img className="contact__avatar" src={photo} alt="" width="120" height="120" loading="lazy" />
            <div>
              <p className="contact__lead">Bora criar algo juntos?</p>
              <p className="contact__sub">Respondo rápido por e-mail ou WhatsApp.</p>
            </div>
          </div>

          <ul className="contact__social">
            {socials.map(({ Icon, label, handle, href }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  <span className="contact__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="contact__net">{label}</span>
                  <span className="contact__handle">{handle}</span>
                  <span className="contact__go" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <form className="contact__form" onSubmit={onSubmit}>
          <div className="field">
            <input id="name" name="name" value={form.name} onChange={onChange} placeholder=" " required disabled={sending} autoComplete="name" />
            <label htmlFor="name">Seu nome</label>
          </div>

          <fieldset className="field field--choice" disabled={sending}>
            <legend>Prefiro resposta por</legend>
            {[
              { v: 'email', l: 'E-mail' },
              { v: 'whatsapp', l: 'WhatsApp' },
            ].map((o) => (
              <label key={o.v} className={form.contactMethod === o.v ? 'is-active' : ''}>
                <input type="radio" name="contactMethod" value={o.v} checked={form.contactMethod === o.v} onChange={onChange} />
                {o.l}
              </label>
            ))}
          </fieldset>

          <div className="field">
            <input
              id="emailOrPhone"
              name="emailOrPhone"
              type={isEmail ? 'email' : 'tel'}
              value={form.emailOrPhone}
              onChange={onChange}
              placeholder=" "
              required
              disabled={sending}
              autoComplete={isEmail ? 'email' : 'tel'}
            />
            <label htmlFor="emailOrPhone">{isEmail ? 'Seu e-mail' : 'Seu telefone'}</label>
          </div>

          <div className="field">
            <textarea id="message" name="message" rows="5" value={form.message} onChange={onChange} placeholder=" " required disabled={sending} />
            <label htmlFor="message">Sua mensagem</label>
          </div>

          <button type="submit" className="contact__submit" disabled={sending} data-cursor="ENVIAR">
            <span>{sending ? 'Enviando…' : isEmail ? 'Enviar mensagem' : 'Abrir WhatsApp'}</span>
            <i aria-hidden="true">→</i>
          </button>

          <p className={`contact__status ${status ? `is-${status}` : ''}`} role="status" aria-live="polite">
            {status === 'success' && 'Mensagem enviada! Respondo em breve.'}
            {status === 'error' && 'Não foi possível enviar agora. Tente de novo ou me chame no WhatsApp.'}
          </p>
        </form>
      </div>
    </section>
  )
}

export default Contact
