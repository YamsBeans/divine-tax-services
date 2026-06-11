import { useState } from 'react'

// Floating control that lets the client compare palettes and toggle dark mode.
// It writes data-palette / data-mode onto <html>; index.html applies the saved
// values before paint (no flash), and this component keeps them in sync.

const PALETTES = [
  { id: 'classic', label: 'Classic' },
  { id: 'patriot', label: 'Patriot' },
]

function getAttr(name, fallback) {
  return document.documentElement.getAttribute(name) || fallback
}

export default function ThemeSwitcher() {
  const [palette, setPalette] = useState(() => getAttr('data-palette', 'classic'))
  const [mode, setMode] = useState(() => getAttr('data-mode', 'light'))

  function applyPalette(id) {
    document.documentElement.setAttribute('data-palette', id)
    localStorage.setItem('dts-palette', id)
    setPalette(id)
  }

  function toggleMode() {
    const next = mode === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-mode', next)
    localStorage.setItem('dts-mode', next)
    setMode(next)
  }

  return (
    <div className="theme-switcher" role="group" aria-label="Theme settings">
      <span className="theme-switcher-label">Theme</span>

      <div className="theme-switcher-palettes">
        {PALETTES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={`theme-chip${palette === id ? ' is-active' : ''}`}
            onClick={() => applyPalette(id)}
            aria-pressed={palette === id}
          >
            <span className={`theme-dot theme-dot--${id}`} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="theme-mode-toggle"
        onClick={toggleMode}
        aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={mode === 'dark'}
      >
        {mode === 'dark' ? '☀️' : '🌙'}
      </button>
    </div>
  )
}
