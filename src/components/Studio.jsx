import { motion } from 'framer-motion'
import { useRef } from 'react'
import { Reveal, SectionLabel, tornPath } from './bits'
import { gallery } from '../data'

export default function Studio() {
  const area = useRef(null)

  return (
    <section className="studio" id="studio" style={{ clipPath: tornPath(23, 48, 18) }}>
      <SectionLabel index="04">off the clock</SectionLabel>
      <Reveal>
        <h2 className="big-head studio-head">
          THE STU<span className="outline">DIO</span>
        </h2>
        <p className="studio-hint">drag the photos around ↯</p>
      </Reveal>

      <div className="polaroids" ref={area}>
        {gallery.map((g, i) => (
          <motion.figure
            key={g.src}
            className="polaroid"
            drag
            dragConstraints={area}
            dragElastic={0.2}
            initial={{ opacity: 0, y: 80, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: g.rot }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.08, type: 'spring', stiffness: 120, damping: 14 }}
            whileHover={{ rotate: 0, scale: 1.04, zIndex: 20 }}
            whileDrag={{ scale: 1.08, zIndex: 30, cursor: 'grabbing' }}
          >
            <img src={g.src} alt={g.caption} draggable="false" />
            <figcaption>{g.caption}</figcaption>
            <span className="tape" />
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
