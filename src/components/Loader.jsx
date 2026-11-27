import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const LINES = [
  '> BOOT SEQUENCE // SSU-2026',
  '> loading react.runtime ......... OK',
  '> mounting ui.layer ............. OK',
  '> calibrating neon .............. OK',
  '> hiding easter eggs ............ OK',
  '> welcome, visitor',
]

export default function Loader({ onDone }) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (shown < LINES.length) {
      const t = setTimeout(() => setShown((n) => n + 1), 230)
      return () => clearTimeout(t)
    }
    const t = setTimeout(onDone, 450)
    return () => clearTimeout(t)
  }, [shown, onDone])

  return (
    <motion.div
      className="loader"
      onClick={onDone}
      exit={{ clipPath: 'inset(50% 0 50% 0)', opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.7, 0, 0.3, 1] }}
    >
      <div className="loader-box">
        {LINES.slice(0, shown).map((l, i) => (
          <div key={i} className={i === LINES.length - 1 ? 'loader-last' : ''}>
            {l}
          </div>
        ))}
        <div className="loader-bar">
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: `${(shown / LINES.length) * 100}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>
        <div className="loader-skip">click to skip</div>
      </div>
    </motion.div>
  )
}
