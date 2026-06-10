import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Resets scroll to the top on every route change. Without this, navigating
// from a scrolled-down page lands you mid-page on the next one. Renders nothing.
export default function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}
