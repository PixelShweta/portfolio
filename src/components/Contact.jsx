import { useState } from 'react'
import { Reveal, SectionLabel, Symbols } from './bits'
import { Magnetic, Sticker } from './fun-bits'
import { profile } from '../data'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="contact" id="contact">
      <SectionLabel index="06">open channel</SectionLabel>
      <Reveal>
        <h2 className="contact-head">
          LET'S BUILD
          <br />
          <span className="glitch-hover" data-text="SOMETHING">
            SOMETHING
          </span>
          <span className="contact-dot">.</span>
        </h2>
      </Reveal>
      <Sticker className="st-hi" style={{ right: 'var(--pad)', top: '150px' }} rotate={-8}>
        SAY HI!
      </Sticker>

      <Reveal delay={0.1} className="contact-row">
        <Magnetic>
          <a className="btn btn-pink" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </Magnetic>
        <Magnetic>
          <button className="btn btn-ghost" onClick={copy}>
            {copied ? 'COPIED ✓' : 'COPY EMAIL'}
          </button>
        </Magnetic>
        <Magnetic>
          <a className="btn btn-cyan" href={profile.linkedin} target="_blank" rel="noreferrer">
            LINKEDIN ↗
          </a>
        </Magnetic>
        <Magnetic>
          <a className="btn btn-yellow" href={profile.cv} download>
            DOWNLOAD CV ↓
          </a>
        </Magnetic>
      </Reveal>

      <footer className="footer">
        <Symbols className="symbols-sm" />
        <span>© 2026 {profile.name.toUpperCase()}</span>
        <span>{profile.location}</span>
        <span className="footer-egg" title="psst">↑ ↑ ↓ ↓ ← → ← → B A</span>
      </footer>
    </section>
  )
}
