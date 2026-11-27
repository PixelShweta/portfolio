import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Reveal, SectionLabel } from './bits'
import { Sticker } from './fun-bits'
import { projects } from '../data'

function TiltCard({ p, i }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 180, damping: 16 })
  const sry = useSpring(ry, { stiffness: 180, damping: 16 })

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 8)
    rx.set((0.5 - py) * 8)
    e.currentTarget.style.setProperty('--gx', `${px * 100}%`)
    e.currentTarget.style.setProperty('--gy', `${py * 100}%`)
  }
  const reset = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.article
      className={`proj proj-${p.accent}`}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1100 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="proj-glare" aria-hidden="true" />
      <div className="proj-head">
        <span className="proj-no">{p.no}</span>
        <span className="proj-tag">{p.tag}</span>
      </div>

      <div className="proj-body">
        <div>
          <h3 className="proj-title">{p.title}</h3>
          <p className="proj-kind">{p.kind}</p>
          <ul className="proj-points">
            {p.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
        <div className="proj-stat">
          <span className="proj-stat-v">{p.stat.value}</span>
          <span className="proj-stat-l">{p.stat.label}</span>
        </div>
      </div>

      <div className="proj-stack">
        {p.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <i className="corner c2" />
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <SectionLabel index="03">selected work</SectionLabel>
      <Reveal>
        <h2 className="big-head glitch-hover" data-text="PROJECTS">
          PROJECTS
        </h2>
      </Reveal>
      <Sticker className="st-bugs" style={{ right: 'var(--pad)', top: '130px' }} rotate={7}>
        NO BUGS*
        <small>*mostly</small>
      </Sticker>

      <div className="proj-list">
        {projects.map((p, i) => (
          <TiltCard key={p.no} p={p} i={i} />
        ))}
      </div>
    </section>
  )
}
