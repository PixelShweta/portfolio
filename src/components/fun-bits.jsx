import { motion, useMotionValue, useSpring } from 'framer-motion'

/* Draggable sticker. Fling it around. */
export function Sticker({ children, className = '', style, rotate = -8, delay = 0 }) {
  return (
    <motion.div
      className={`sticker ${className}`}
      style={style}
      drag
      dragElastic={0.35}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 12 }}
      initial={{ scale: 0, rotate: rotate - 40 }}
      whileInView={{ scale: 1, rotate }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.1, rotate: rotate + 8 }}
      whileDrag={{ scale: 1.18, cursor: 'grabbing' }}
      transition={{ type: 'spring', stiffness: 260, damping: 13, delay }}
    >
      {children}
    </motion.div>
  )
}

/* Circular spinning "available for work" badge. */
export function SpinBadge({ text = 'AVAILABLE FOR WORK • OPEN TO INTERNSHIPS • ' }) {
  return (
    <div className="spin-badge">
      <svg viewBox="0 0 200 200">
        <defs>
          <path id="circ" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text>
          <textPath href="#circ">{text}</textPath>
        </text>
      </svg>
      <span>★</span>
    </div>
  )
}

/* Letters that jump when you hover them. */
export function WaveText({ text, className = '' }) {
  return (
    <span className={`wave ${className}`} aria-label={text}>
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          whileHover={{ y: -18, rotate: i % 2 ? 8 : -8, color: ['var(--pink)', 'var(--cyan)', 'var(--yellow)'][i % 3] }}
          transition={{ type: 'spring', stiffness: 500, damping: 9 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

/* Pulls its child toward the cursor. */
export function Magnetic({ children, strength = 0.35 }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 14 })
  const sy = useSpring(y, { stiffness: 220, damping: 14 })
  return (
    <motion.div
      className="magnetic"
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}
