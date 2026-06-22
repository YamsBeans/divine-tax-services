import { useState, useRef } from 'react'
import './ProfessionalsCarousel.css'

/**
 * Swipeable image stack of tax professionals. Each item:
 *   { name, title, photo, initials, location: { label, mapsHref } }
 * Swipe on touch, click the arrows/dots, or use the dots for keyboard.
 */
export default function ProfessionalsCarousel({ items }) {
  const [index, setIndex] = useState(0)
  const startX = useRef(null)
  const count = items.length

  const go = (i) => setIndex((i + count) % count)

  function onTouchStart(e) { startX.current = e.touches[0].clientX }
  function onTouchEnd(e) {
    if (startX.current === null) return
    const dx = e.changedTouches[0].clientX - startX.current
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
    startX.current = null
  }

  return (
    <div className="pro-carousel">
      <div
        className="pro-carousel-viewport"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        role="group"
        aria-roledescription="carousel"
        aria-label="Our tax professionals"
      >
        <div className="pro-carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {items.map((p, i) => (
            // Off-screen slides are inert: removed from tab order + a11y tree.
            <figure className="pro-slide" key={p.name} inert={i !== index}>
              {p.photo ? (
                <img className="pro-photo" src={p.photo} alt={`${p.name}, ${p.title}`} />
              ) : (
                <div className="pro-photo pro-photo--placeholder" aria-hidden="true">
                  <span>{p.initials}</span>
                </div>
              )}
              <figcaption className="pro-caption">
                <div className="pro-name">{p.name}</div>
                <div className="pro-title">{p.title}</div>
                <a
                  className="pro-location"
                  href={p.location.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span aria-hidden="true">📍</span> {p.location.label}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>

        {count > 1 && (
          <>
            <button type="button" className="pro-nav pro-nav--prev" onClick={() => go(index - 1)} aria-label="Previous professional">‹</button>
            <button type="button" className="pro-nav pro-nav--next" onClick={() => go(index + 1)} aria-label="Next professional">›</button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="pro-dots">
          {items.map((p, i) => (
            <button
              type="button"
              key={p.name}
              className={`pro-dot${i === index ? ' is-active' : ''}`}
              onClick={() => go(i)}
              aria-label={`Show ${p.name}`}
              aria-current={i === index}
            />
          ))}
        </div>
      )}
    </div>
  )
}
