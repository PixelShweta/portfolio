import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Symbols, Typer } from './bits'
import { SpinBadge, Sticker } from './fun-bits'

const PICS = [
  { src: '/img/selfie.jpg', pos: '50% 42%' },
  { src: '/img/photo1.jpg', pos: '50% 52%' },
  { src: '/img/portrait.jpg', pos: '50% 35%' },
  { src: '/img/photo2.jpg', pos: '28% 52%' },
  { src: '/img/neon.jpg', pos: '50% 55%' },
]

const WORDS = ['pixel-perfect UI', 'real-time systems', 'React interfaces', 'Figma → production code', 'accessible products']

export default function Hero() {
  const [pic, setPic] = useState(0)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 14 })
  const sy = useSpring(my, { stiffness: 120, damping: 14 })
  const rotate = useTransform(sx, [-1, 1], [-8, 8])
  const ox = useTransform(sx, [-1, 1], [-10, 10])
  const oy = useTransform(sy, [-1, 1], [-8, 8])

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
    my.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }

  const up = { hidden: { y: '110%' }, show: { y: 0 } }

  return (
    <section className="hero" id="top" onMouseMove={onMove}>
      <div className="hero-head">
        <motion.div
          className="hero-top"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <span>FRONTEND DEV / UI·UX DESIGNER</span>
          <span>2026</span>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.12, delayChildren: 0.1 }}
          aria-label="Portfolio"
        >
          <span className="mask">
            <motion.span className="glitch" data-text="PORTF" variants={up} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
              PORTF
            </motion.span>
          </span>
          <motion.button
            type="button"
            className="hero-o"
            variants={{ hidden: { scale: 0, rotate: -90 }, show: { scale: 1, rotate: 0 } }}
            transition={{ type: 'spring', stiffness: 160, damping: 13 }}
            style={{ x: ox, y: oy, rotate }}
            whileTap={{ scale: 0.85 }}
            onClick={() => setPic((p) => (p + 1) % PICS.length)}
            aria-label="Show another photo of Shweta"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={pic}
                src={PICS[pic].src}
                alt=""
                style={{ objectPosition: PICS[pic].pos }}
                initial={{ opacity: 0, scale: 1.6, rotate: 40 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.5, rotate: -40 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              />
            </AnimatePresence>
          </motion.button>
          <span className="mask">
            <motion.span className="glitch" data-text="LIO" variants={up} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
              LIO
            </motion.span>
          </span>
        </motion.h1>

        <motion.div
          className="hero-note"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <svg viewBox="0 0 60 80" aria-hidden="true">
            <motion.path
              d="M30 76 C 10 60, 8 36, 26 20 C 30 16, 32 10, 30 4 M 22 12 L 30 4 L 36 13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.2, duration: 0.9 }}
            />
          </svg>
          <span>
            that's me, Shweta
            <br />
            <em>(click me!)</em>
          </span>
        </motion.div>
      </div>

      <Symbols />

      <motion.p className="hero-term" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
        <span className="prompt">shweta@pune:~$</span> building <Typer words={WORDS} />
      </motion.p>

      <Sticker className="st-human hide-sm" style={{ left: '7%', top: '22%' }} rotate={-10} delay={1.4}>
        100% HUMAN-MADE
      </Sticker>
      <Sticker className="st-hire" style={{ right: '8%', top: '18%' }} rotate={9} delay={1.6}>
        HIRE ME ★
      </Sticker>
      <Sticker className="st-badge hide-sm" style={{ right: '9%', bottom: '10%' }} rotate={0} delay={1.8}>
        <SpinBadge />
      </Sticker>

      <a href="#about" className="scroll-cue" aria-label="Scroll down">
        <span>SCROLL</span>
        <i />
      </a>
    </section>
  )
}
