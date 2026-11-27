export const THEMES = ['neon', 'matrix', 'vapor']

export const getTheme = () => document.documentElement.dataset.theme || 'neon'

export function setTheme(t) {
  document.documentElement.dataset.theme = t
  try {
    localStorage.setItem('ssu-theme', t)
  } catch {
    /* storage blocked: theme just won't persist */
  }
  window.dispatchEvent(new CustomEvent('ssu:theme', { detail: t }))
}

export function cycleTheme() {
  const next = THEMES[(THEMES.indexOf(getTheme()) + 1) % THEMES.length]
  setTheme(next)
  return next
}

export function initTheme() {
  try {
    const t = localStorage.getItem('ssu-theme')
    if (THEMES.includes(t)) document.documentElement.dataset.theme = t
  } catch {
    /* ignore */
  }
}

/* Party mode is triggered from anywhere (terminal, easter eggs) via an event. */
export const party = () => window.dispatchEvent(new Event('ssu:party'))
