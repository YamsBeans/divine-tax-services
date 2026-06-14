import { useState } from 'react'

export default function ThemeSwitcher() {
  const [mode, setMode] = useState(
    () => document.documentElement.getAttribute('data-mode') || 'light'
  )

  function toggleMode() {
    const next = mode === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-mode', next)
    localStorage.setItem('dts-mode', next)
    setMode(next)
  }

  return (
    <button
      type="button"
      className="theme-mode-toggle"
      onClick={toggleMode}
      aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={mode === 'dark'}
    >
      {mode === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}
