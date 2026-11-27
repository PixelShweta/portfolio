import { useEffect, useState } from 'react'
import { cycleTheme, getTheme } from '../theme'

const LINKS = [
  ['about', 'About'],
  ['projects', 'Projects'],
  ['studio', 'Studio'],
  ['terminal', 'Terminal'],
  ['contact', 'Contact'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [theme, setThemeLabel] = useState(getTheme)

  useEffect(() => {
    const on = (e) => setThemeLabel(e.detail)
    window.addEventListener('ssu:theme', on)
    return () => window.removeEventListener('ssu:theme', on)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav-solid' : ''}`}>
      <a href="#top" className="nav-logo" aria-label="Back to top">
        SSU<span>.dev</span>
      </a>
      <nav className={`nav-links ${open ? 'open' : ''}`}>
        {LINKS.map(([id, label], i) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            <span>0{i + 1}</span>
            {label}
          </a>
        ))}
      </nav>
      <button className="nav-theme" onClick={cycleTheme} aria-label="Switch colour theme">
        ◐ {theme}
      </button>
      <div className="nav-status">
        <i /> ONLINE · PUNE
      </div>
      <button className="nav-burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
        {open ? '×' : '≡'}
      </button>
    </header>
  )
}
