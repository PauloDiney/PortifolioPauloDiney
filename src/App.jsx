import { useEffect, useState } from 'react'
import { initSmoothScroll, getLenis, ScrollTrigger } from './lib/motion'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    return initSmoothScroll()
  }, [])

  // Trava o scroll enquanto o loader está na tela
  useEffect(() => {
    const lenis = getLenis()
    document.body.classList.toggle('is-loading', !ready)
    if (ready) {
      lenis?.start()
      // Recalcula posições depois que fontes e imagens assentaram
      document.fonts?.ready.then(() => ScrollTrigger.refresh())
    } else {
      lenis?.stop()
    }
  }, [ready])

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <Cursor />
      <Nav />
      <main>
        <Hero ready={ready} />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  )
}

export default App
