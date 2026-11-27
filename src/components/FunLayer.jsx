import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { party } from '../theme'

const COLORS = ['var(--pink)', 'var(--cyan)', 'var(--yellow)']
const GLYPHS = ['✦', '✷', '♣', '★', '+', '◆']
const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a']
const HOVERABLE = 'a,button,input,[data-hover],.polaroid,.tile,.sticker'

export default function FunLayer() {
  const fine = useMemo(() => window.matchMedia('(pointer: fine)').matches, [])
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 600, damping: 38 })
  const ry = useSpring(y, { stiffness: 600, damping: 38 })
  const [hover, setHover] = useState(false)
  const [bursts, setBursts] = useState([])
  const [partyOn, setPartyOn] = useState(false)

  // cursor + click bursts
  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHover(!!e.target.closest?.(HOVERABLE))
    }
    const down = (e) => {
      if (e.target.closest?.('input,.polaroid,.sticker')) return
      const id = performance.now() + Math.random()
      const parts = Array.from({ length: 10 }, (_, i) => ({
        a: (i / 10) * Math.PI * 2 + Math.random() * 0.5,
        d: 45 + Math.random() * 55,
        g: GLYPHS[i % GLYPHS.length],
        c: COLORS[i % COLORS.length],
      }))
      setBursts((b) => [...b, { id, x: e.clientX, y: e.clientY, parts }])
      setTimeout(() => setBursts((b) => b.filter((q) => q.id !== id)), 800)
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
    }
  }, [x, y])

  // easter eggs: konami code or typing "shweta"
  useEffect(() => {
    let keys = []
    const onKey = (e) => {
      if (e.target.closest?.('input,textarea')) return
      keys = [...keys, e.key.toLowerCase()].slice(-10)
      const typed = keys.filter((k) => k.length === 1).join('')
      if (keys.join() === KONAMI.join() || typed.endsWith('shweta')) {
        keys = []
        party()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // party mode
  useEffect(() => {
    let t
    const on = () => {
      setPartyOn(true)
      document.documentElement.classList.add('party')
      clearTimeout(t)
      t = setTimeout(() => {
        setPartyOn(false)
        document.documentElement.classList.remove('party')
      }, 6500)
    }
    window.addEventListener('ssu:party', on)
    return () => {
      window.removeEventListener('ssu:party', on)
      clearTimeout(t)
    }
  }, [])

  const rain = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        left: Math.random() * 100,
        size: 18 + Math.random() * 34,
        delay: Math.random() * 2.5,
        dur: 2.4 + Math.random() * 2.4,
        g: GLYPHS[i % GLYPHS.length],
        c: COLORS[i % COLORS.length],
      })),
    [],
  )

  return (
    <>
      {fine && (
        <motion.div className={`cursor-ring ${hover ? 'hover' : ''}`} style={{ x: rx, y: ry }} aria-hidden="true" />
      )}

      <div className="burst-layer" aria-hidden="true">
        {bursts.map((b) =>
          b.parts.map((p, i) => (
            <motion.span
              key={`${b.id}-${i}`}
              className="burst"
              style={{ left: b.x, top: b.y, color: p.c }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
              animate={{ x: Math.cos(p.a) * p.d, y: Math.sin(p.a) * p.d, opacity: 0, scale: 0.3, rotate: 200 }}
              transition={{ duration: 0.75, ease: [0.1, 0.8, 0.3, 1] }}
            >
              {p.g}
            </motion.span>
          )),
        )}
      </div>

      <AnimatePresence>
        {partyOn && (
          <motion.div className="party-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden="true">
            {rain.map((r, i) => (
              <motion.span
                key={i}
                className="rain"
                style={{ left: `${r.left}%`, fontSize: r.size, color: r.c }}
                initial={{ y: '-10vh', rotate: 0 }}
                animate={{ y: '110vh', rotate: 360 }}
                transition={{ duration: r.dur, delay: r.delay, ease: 'linear', repeat: 1 }}
              >
                {r.g}
              </motion.span>
            ))}
            <motion.div
              className="party-toast"
              initial={{ y: -80, rotate: -6 }}
              animate={{ y: 0, rotate: -3 }}
              transition={{ type: 'spring', stiffness: 300, damping: 12 }}
            >
              ✦ PARTY MODE UNLOCKED ✦
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
