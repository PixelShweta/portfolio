import { useEffect, useRef, useState } from 'react'
import { Reveal, SectionLabel } from './bits'
import { education, experience, profile, projects, skillGroups } from '../data'
import { cycleTheme, party, setTheme } from '../theme'

const HELP = [
  'available commands:',
  '  whoami       who is this person?',
  '  skills       the toolbox',
  '  projects     things I built',
  '  experience   where I worked',
  '  education    where I studied',
  '  contact      how to reach me',
  '  cv           download my CV',
  '  theme        switch colour theme',
  '  party        do not type this',
  '  coffee       refuel',
  '  ls / clear / date / echo',
]

const QUICK = ['help', 'whoami', 'projects', 'party', 'coffee', 'sudo hire-me']

function run(raw) {
  const input = raw.trim()
  const [cmd, ...rest] = input.split(/\s+/)
  const arg = rest.join(' ')
  switch (cmd.toLowerCase()) {
    case '':
      return []
    case 'help':
      return HELP
    case 'whoami':
    case 'about':
      return [`${profile.name}: frontend developer & UI/UX designer, ${profile.location}.`, 'designs it in Figma, ships it in React. likes real-time things.']
    case 'skills':
      return skillGroups.flatMap((g) => [`[${g.label}]`, `  ${g.items}`])
    case 'projects':
    case 'ls projects':
      return projects.flatMap((p) => [`${p.no}  ${p.title}`, `    ${p.kind} · ${p.stack.slice(0, 4).join(', ')}`])
    case 'experience':
      return experience.flatMap((x) => [`${x.when}  ${x.role}`, `  @ ${x.org}`])
    case 'education':
      return education.flatMap((e) => [`${e.degree}`, `  ${e.school} · ${e.when}`])
    case 'contact':
    case 'socials':
      return [`email     ${profile.email}`, `linkedin  ${profile.linkedin.replace('https://www.', '')}`]
    case 'cv': {
      const a = document.createElement('a')
      a.href = profile.cv
      a.download = ''
      a.click()
      return ['downloading Shweta_Ubale_CV.pdf ... done ✓']
    }
    case 'hire':
      return ["excellent taste. try: sudo hire-me"]
    case 'sudo':
      if (/hire/.test(arg)) {
        setTimeout(() => (window.location.href = `mailto:${profile.email}?subject=Let's%20work%20together`), 900)
        return ['[sudo] password for recruiter: ********', 'access granted ✓ opening mail client...', 'P.S. great decision.']
      }
      return ['nice try. you are not in the sudoers file.', 'this incident will be reported. :)']
    case 'theme': {
      const t = arg ? (setTheme(arg), arg) : cycleTheme()
      return [`theme → ${t}`]
    }
    case 'matrix':
      setTheme('matrix')
      return ['wake up, visitor...', 'follow the green rabbit.']
    case 'party':
      party()
      return ['✦ ✷ ♣  party mode engaged  ♣ ✷ ✦']
    case 'coffee':
      return ['   ( (', '    ) )', '  ........', '  |      |]', '  \\      /', "   `----'", 'brewing... done. productivity +42%']
    case 'ls':
      return ['about.txt   projects/   studio/   cv.pdf   secrets.txt']
    case 'cat':
      if (arg === 'secrets.txt') return ['psst. try the konami code: ↑ ↑ ↓ ↓ ← → ← → B A', "or just type 'shweta' anywhere on the page."]
      if (arg === 'about.txt') return run('whoami')
      if (arg === 'cv.pdf') return ['%PDF-1.7 ... binary noise. try: cv']
      return [`cat: ${arg || '?'}: no such file`]
    case 'date':
      return [new Date().toString()]
    case 'echo':
      return [arg]
    case 'exit':
      return ['there is no escape. (try scrolling)']
    case 'rm':
      return ['rm: permission denied. the portfolio stays.']
    default:
      return [{ err: true, text: `command not found: ${cmd}. type 'help'` }]
  }
}

export default function Terminal() {
  const [lines, setLines] = useState([
    { sys: true, text: 'SSU-OS v2026.11 — type "help" to start, or tap a command below.' },
  ])
  const [value, setValue] = useState('')
  const [hist, setHist] = useState([])
  const [hIdx, setHIdx] = useState(-1)
  const out = useRef(null)
  const inp = useRef(null)

  useEffect(() => {
    if (out.current) out.current.scrollTop = out.current.scrollHeight
  }, [lines])

  const exec = (cmd) => {
    if (cmd.trim().toLowerCase() === 'clear') {
      setLines([])
    } else {
      const res = run(cmd).map((r) => (typeof r === 'string' ? { text: r } : r))
      setLines((l) => [...l, { cmd: true, text: cmd }, ...res])
    }
    if (cmd.trim()) setHist((h) => [cmd, ...h].slice(0, 30))
    setHIdx(-1)
    setValue('')
  }

  const onKey = (e) => {
    if (e.key === 'Enter') exec(value)
    else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const i = Math.min(hIdx + 1, hist.length - 1)
      if (hist[i] !== undefined) {
        setHIdx(i)
        setValue(hist[i])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const i = hIdx - 1
      setHIdx(Math.max(i, -1))
      setValue(i < 0 ? '' : hist[i])
    }
  }

  return (
    <section className="terminal-sec" id="terminal">
      <SectionLabel index="05">talk to the machine</SectionLabel>
      <Reveal>
        <h2 className="big-head glitch-hover" data-text="TERMINAL">
          TERMINAL
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="term" onClick={() => inp.current?.focus({ preventScroll: true })}>
          <div className="term-bar">
            <i style={{ background: '#ff5f57' }} />
            <i style={{ background: '#febc2e' }} />
            <i style={{ background: '#28c840' }} />
            <span>shweta@portfolio: ~</span>
          </div>
          <div className="term-out" ref={out}>
            {lines.map((l, i) => (
              <div key={i} className={l.cmd ? 'tl-cmd' : l.err ? 'tl-err' : l.sys ? 'tl-sys' : 'tl-out'}>
                {l.cmd && <span className="tl-prompt">➜ ~ </span>}
                {l.text}
              </div>
            ))}
            <div className="term-input">
              <span className="tl-prompt">➜ ~ </span>
              <input
                ref={inp}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={onKey}
                spellCheck="false"
                autoComplete="off"
                autoCapitalize="off"
                aria-label="Terminal input"
                placeholder="type a command…"
              />
            </div>
          </div>
        </div>
        <div className="term-quick">
          {QUICK.map((q) => (
            <button key={q} onClick={() => exec(q)}>
              {q}
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
