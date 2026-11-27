import { motion } from 'framer-motion'
import { Reveal } from './bits'
import { Sticker, WaveText } from './fun-bits'
import { bio, education, experience, skillGroups, skillTiles } from '../data'

export default function About() {
  return (
    <section className="about" id="about">
      <Reveal className="about-photo">
        <div className="sel-box">
          <span className="sel-name">shweta.png</span>
          <img src="/img/photo2.jpg" alt="Shweta standing in a neon-lit club" />
          {['tl', 'tm', 'tr', 'ml', 'mr', 'bl', 'bm', 'br'].map((h) => (
            <i key={h} className={`handle h-${h}`} />
          ))}
          <span className="sel-size">340 × 560</span>
          <Sticker className="st-figma" style={{ right: '-34px', bottom: '18%' }} rotate={-12}>
            FIGMA ⇄ CODE
          </Sticker>
        </div>
      </Reveal>

      <div className="about-main">
        <Reveal>
          <h2 className="big-head">
            <WaveText text="HELLO" />
          </h2>
          <p className="hi">Hi, I'm Shweta Ubale.</p>
          {bio.map((p, i) => (
            <p key={i} className="body">
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="mid-head">EDUCATION</h3>
          {education.map((e) => (
            <div key={e.degree} className="edu">
              <b>{e.degree}</b>
              <span>
                {e.school} | {e.when}
              </span>
            </div>
          ))}
        </Reveal>
      </div>

      <div className="about-side">
        <Reveal delay={0.1}>
          <h3 className="mid-head">SKILLS</h3>
          <div className="tiles">
            {skillTiles.map((s, i) => (
              <motion.div
                key={s.abbr}
                className="tile"
                style={{ '--c': s.color }}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.04, type: 'spring', stiffness: 260, damping: 18 }}
                whileHover={{ y: -6, rotate: -6, scale: 1.08 }}
                whileTap={{ rotate: 360, scale: 0.8 }}
                title={s.name}
              >
                {s.abbr}
                <span className="tile-tip">{s.name}</span>
              </motion.div>
            ))}
          </div>
          <dl className="skill-groups">
            {skillGroups.map((g) => (
              <div key={g.label}>
                <dt>{g.label}</dt>
                <dd>{g.items}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.2}>
          <h3 className="mid-head">EXPERIENCE</h3>
          {experience.map((x) => (
            <div key={x.role} className="exp">
              <span className="exp-when">{x.when}</span>
              <b>{x.role}</b>
              <span className="exp-org">{x.org}</span>
              <ul>
                {x.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
