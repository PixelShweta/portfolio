import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { tornPath } from './bits'

const Spark = () => (
  <svg viewBox="0 0 100 100" className="band-spark" aria-hidden="true">
    <path d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0 Z" />
  </svg>
)

function Row() {
  return (
    <div className="band-row">
      {Array.from({ length: 4 }).map((_, i) => (
        <span key={i} className="band-chunk">
          SHWETA UBALE <Spark /> FRONTEND <Spark /> UI/UX <Spark />
        </span>
      ))}
    </div>
  )
}

export default function Band() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['-25%', '0%'])
  const imgY = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section className="band" ref={ref} style={{ clipPath: tornPath(7) }}>
      <motion.div className="band-track" style={{ x }}>
        <Row />
      </motion.div>
      <motion.div className="band-track band-track-ghost" style={{ x: x2 }}>
        <Row />
      </motion.div>

      <motion.div className="band-portrait" style={{ y: imgY }}>
        <div className="band-portrait-back" />
        <img src="/img/portrait.jpg" alt="Portrait of Shweta in a leather jacket" />
        <span className="band-sticker">EST. PUNE</span>
      </motion.div>
    </section>
  )
}
