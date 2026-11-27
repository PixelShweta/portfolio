import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Band from './components/Band'
import Projects from './components/Projects'
import Studio from './components/Studio'
import Contact from './components/Contact'
import Terminal from './components/Terminal'
import FunLayer from './components/FunLayer'

export default function App() {
  const [loading, setLoading] = useState(
    () =>
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !new URLSearchParams(window.location.search).has('noboot'),
  )
  const done = useCallback(() => setLoading(false), [])
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 20 })

  // Cursor-follow neon glow
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--my', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" onDone={done} />}</AnimatePresence>

      <motion.div className="progress" style={{ scaleX: progress }} />
      <div className="fx-glow" aria-hidden="true" />
      <div className="fx-scan" aria-hidden="true" />
      <div className="fx-noise" aria-hidden="true" />
      <FunLayer />

      <Nav />
      {!loading && (
        <main>
          <Hero />
          <About />
          <Band />
          <Projects />
          <Studio />
          <Terminal />
          <Contact />
        </main>
      )}
    </>
  )
}
