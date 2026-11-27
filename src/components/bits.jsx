import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, y = 40, className, as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </M>
  )
}

/* Star burst, sparkle and clover from the template, redrawn as neon SVG. */
export function Symbols({ className = '' }) {
  return (
    <div className={`symbols ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="sym sym-pink">
        <path d="M50 0 L58 34 L90 14 L66 42 L100 50 L66 58 L90 86 L58 66 L50 100 L42 66 L10 86 L34 58 L0 50 L34 42 L10 14 L42 34 Z" />
      </svg>
      <svg viewBox="0 0 100 100" className="sym sym-cyan">
        <path d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0 Z" />
      </svg>
      <svg viewBox="0 0 100 100" className="sym sym-yellow">
        <circle cx="50" cy="26" r="22" />
        <circle cx="26" cy="54" r="22" />
        <circle cx="74" cy="54" r="22" />
        <path d="M44 60 L40 98 L60 98 L56 60 Z" />
      </svg>
    </div>
  )
}

export function Typer({ words, speed = 70, pause = 1400 }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)

  useEffect(() => {
    const word = words[i % words.length]
    let t
    if (!del && text === word) t = setTimeout(() => setDel(true), pause)
    else if (del && text === '') {
      setDel(false)
      setI((n) => n + 1)
    } else {
      t = setTimeout(
        () => setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        del ? speed / 2 : speed,
      )
    }
    return () => clearTimeout(t)
  }, [text, del, i, words, speed, pause])

  return (
    <span className="typer">
      {text}
      <span className="caret">_</span>
    </span>
  )
}

/* Deterministic jagged clip-path for the torn paper edges. */
export function tornPath(seed = 1, n = 48, amp = 22) {
  let s = seed
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  const top = []
  const bottom = []
  for (let k = 0; k <= n; k++) {
    const x = ((k / n) * 100).toFixed(2)
    top.push(`${x}% ${(rnd() * amp).toFixed(1)}px`)
    bottom.push(`${x}% calc(100% - ${(rnd() * amp).toFixed(1)}px)`)
  }
  return `polygon(${top.join(',')},${bottom.reverse().join(',')})`
}

export function SectionLabel({ index, children }) {
  return (
    <div className="section-label">
      <span className="section-index">// {index}</span>
      <span className="section-line" />
      <span>{children}</span>
    </div>
  )
}
