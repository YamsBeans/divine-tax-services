import { useMemo, useState } from 'react'
import { contact, locations, bookingHours, slotMinutes, bookingWindowDays } from '../siteConfig'
import Seo from '../components/Seo'
import './Book.css'

// Reuses the same Formspree endpoint as the contact form — booking requests
// arrive by email, tagged with a distinct subject so they're easy to triage.
// No backend/calendar integration: this collects a request the office confirms.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpqerbea'

const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const WEEKDAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const CONSULTATION_TYPES = [
  'General Consultation (Free)',
  'Individual Tax Preparation',
  'Self-Employed / Freelancer Taxes',
  'Business Tax Return',
  'Tax Planning & Strategy',
  'IRS Notice / Representation',
  'Other / Not Sure',
]

// ─── Date helpers (operate on local-midnight dates to dodge TZ drift) ───
const atMidnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const startOfMonth = (d) => new Date(d.getFullYear(), d.getMonth(), 1)
const addMonths = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1)
const sameDay = (a, b) => a && b && a.toDateString() === b.toDateString()

function fmtDateLong(d) {
  return `${WEEKDAYS_LONG[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`
}

// Minutes-from-midnight → "1:30 PM"
function fmtTime(mins) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  const ampm = h >= 12 ? 'PM' : 'AM'
  const h12 = ((h + 11) % 12) + 1
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`
}

// Open consultation slots (minutes from midnight) for a given date.
function slotsForDate(date) {
  const hours = bookingHours[date.getDay()]
  if (!hours) return []
  const [open, close] = hours
  const slots = []
  for (let m = open * 60; m + slotMinutes <= close * 60; m += slotMinutes) {
    slots.push(m)
  }
  return slots
}

export default function Book() {
  const today = useMemo(() => atMidnight(new Date()), [])
  const maxDate = useMemo(() => {
    const d = new Date(today)
    d.setDate(d.getDate() + bookingWindowDays)
    return d
  }, [today])

  const [viewMonth, setViewMonth] = useState(() => startOfMonth(today))
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null) // minutes from midnight
  const [step, setStep] = useState('datetime') // datetime | details | success
  const [locationIdx, setLocationIdx] = useState(0)
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: CONSULTATION_TYPES[0], notes: '' })
  const [status, setStatus] = useState('idle') // idle | loading | error

  const selectedLocation = locations[locationIdx]

  const slots = useMemo(() => {
    if (!selectedDate) return []
    const all = slotsForDate(selectedDate)
    // Hide slots already past if the chosen day is today.
    if (sameDay(selectedDate, today)) {
      const now = new Date()
      const nowMins = now.getHours() * 60 + now.getMinutes()
      return all.filter((m) => m > nowMins)
    }
    return all
  }, [selectedDate, today])

  // ─── Calendar grid for the viewed month ───
  const calendarDays = useMemo(() => {
    const first = startOfMonth(viewMonth)
    const leading = first.getDay() // blank cells before day 1
    const daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate()
    const cells = []
    for (let i = 0; i < leading; i++) cells.push(null)
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), day))
    }
    return cells
  }, [viewMonth])

  const canGoPrev = startOfMonth(viewMonth) > startOfMonth(today)
  const canGoNext = startOfMonth(viewMonth) < startOfMonth(maxDate)

  function isDisabledDay(date) {
    if (date < today || date > maxDate) return true
    return bookingHours[date.getDay()] == null // closed day
  }

  function pickDate(date) {
    setSelectedDate(date)
    setSelectedTime(null)
  }

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    const appointment = `${fmtDateLong(selectedDate)} at ${fmtTime(selectedTime)}`
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New consultation booking — ${selectedLocation.label} — ${appointment}`,
          location: `${selectedLocation.label} — ${selectedLocation.address}`,
          appointment,
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: form.service,
          notes: form.notes,
        }),
      })
      if (res.ok) {
        setStep('success')
        setStatus('idle')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  function resetAll() {
    setSelectedDate(null)
    setSelectedTime(null)
    setLocationIdx(0)
    setForm({ name: '', email: '', phone: '', service: CONSULTATION_TYPES[0], notes: '' })
    setStatus('idle')
    setStep('datetime')
    setViewMonth(startOfMonth(today))
  }

  const appointmentLabel = selectedDate && selectedTime != null
    ? `${fmtDateLong(selectedDate)} · ${fmtTime(selectedTime)}`
    : null

  return (
    <div>
      <Seo
        title="Book an Appointment"
        description="Schedule a free consultation with Divine Tax Services. Pick a date and time that works for you and we'll confirm your appointment."
      />
      <div className="page-hero">
        <p className="page-hero-label">Schedule a Visit</p>
        <h1>Book an Appointment</h1>
        <p>Pick a date and time that works for you. Initial consultations are always free — no obligation.</p>
      </div>

      <section className="section">
        <div className="section-inner book-inner">
          {step === 'success' ? (
            <div className="book-success">
              <div className="book-success-icon" aria-hidden="true">📅</div>
              <h2>Appointment Requested!</h2>
              <p className="book-success-when">{appointmentLabel}</p>
              <p className="book-success-where"><span aria-hidden="true">📍</span> {selectedLocation.label} — {selectedLocation.address}</p>
              <p>
                Thanks, {form.name.split(' ')[0] || 'there'}. We've received your request and will
                confirm by email or phone within one business day. If you need to reach us sooner,
                call <a href={selectedLocation.phoneHref}>{selectedLocation.phone.trim()}</a>.
              </p>
              <button className="btn-primary" onClick={resetAll}>Book Another Appointment</button>
            </div>
          ) : (
            <>
              {/* ─── Step indicator ─── */}
              <ol className="book-steps" aria-label="Booking progress">
                <li className={step === 'datetime' ? 'is-active' : 'is-done'}>
                  <span className="book-step-num">1</span> Date &amp; Time
                </li>
                <li className={step === 'details' ? 'is-active' : ''}>
                  <span className="book-step-num">2</span> Your Details
                </li>
              </ol>

              {step === 'datetime' && (
                <div className="book-step1">
                  {/* ─── Location chooser ─── */}
                  <div className="book-locations" role="group" aria-label="Choose a location">
                    {locations.map((loc, i) => (
                      <button
                        key={loc.label}
                        type="button"
                        className={`book-location${locationIdx === i ? ' is-selected' : ''}`}
                        aria-pressed={locationIdx === i}
                        onClick={() => setLocationIdx(i)}
                      >
                        <span className="book-location-icon" aria-hidden="true">📍</span>
                        <span className="book-location-text">
                          <span className="book-location-name">{loc.label}</span>
                          <span className="book-location-addr">{loc.address}</span>
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="book-datetime">
                  {/* Calendar */}
                  <div className="book-calendar" role="group" aria-label="Choose a date">
                    <div className="book-calendar-head">
                      <button
                        type="button"
                        className="book-nav-btn"
                        onClick={() => setViewMonth((m) => addMonths(m, -1))}
                        disabled={!canGoPrev}
                        aria-label="Previous month"
                      >
                        ‹
                      </button>
                      <span className="book-calendar-month">
                        {MONTHS[viewMonth.getMonth()]} {viewMonth.getFullYear()}
                      </span>
                      <button
                        type="button"
                        className="book-nav-btn"
                        onClick={() => setViewMonth((m) => addMonths(m, 1))}
                        disabled={!canGoNext}
                        aria-label="Next month"
                      >
                        ›
                      </button>
                    </div>

                    <div className="book-weekdays" aria-hidden="true">
                      {WEEKDAYS_SHORT.map((d) => <span key={d}>{d}</span>)}
                    </div>

                    <div className="book-grid">
                      {calendarDays.map((date, i) => {
                        if (!date) return <span key={`blank-${i}`} className="book-day book-day--blank" />
                        const disabled = isDisabledDay(date)
                        const selected = sameDay(date, selectedDate)
                        return (
                          <button
                            key={date.toISOString()}
                            type="button"
                            className={`book-day${selected ? ' is-selected' : ''}${sameDay(date, today) ? ' is-today' : ''}`}
                            disabled={disabled}
                            aria-pressed={selected}
                            aria-label={fmtDateLong(date)}
                            onClick={() => pickDate(date)}
                          >
                            {date.getDate()}
                          </button>
                        )
                      })}
                    </div>
                    <p className="book-calendar-note">Closed Sundays. Times shown in your local timezone.</p>
                  </div>

                  {/* Time slots */}
                  <div className="book-times">
                    {!selectedDate ? (
                      <div className="book-times-empty">
                        <span aria-hidden="true">🕐</span>
                        <p>Select a date to see available times.</p>
                      </div>
                    ) : slots.length === 0 ? (
                      <div className="book-times-empty">
                        <span aria-hidden="true">😕</span>
                        <p>No more openings on this date. Please choose another day.</p>
                      </div>
                    ) : (
                      <>
                        <p className="book-times-label">{fmtDateLong(selectedDate)}</p>
                        <div className="book-slots">
                          {slots.map((m) => (
                            <button
                              key={m}
                              type="button"
                              className={`book-slot${selectedTime === m ? ' is-selected' : ''}`}
                              aria-pressed={selectedTime === m}
                              onClick={() => setSelectedTime(m)}
                            >
                              {fmtTime(m)}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          className="btn-primary book-continue"
                          disabled={selectedTime == null}
                          onClick={() => setStep('details')}
                        >
                          Continue →
                        </button>
                      </>
                    )}
                  </div>
                  </div>
                </div>
              )}

              {step === 'details' && (
                <div className="book-details">
                  <div className="book-summary">
                    <div className="book-summary-icon" aria-hidden="true">📅</div>
                    <div>
                      <div className="book-summary-label">Selected time</div>
                      <div className="book-summary-when">{appointmentLabel}</div>
                      <div className="book-summary-loc"><span aria-hidden="true">📍</span> {selectedLocation.label}</div>
                    </div>
                    <button type="button" className="book-change" onClick={() => setStep('datetime')}>
                      Change
                    </button>
                  </div>

                  <form className="book-form" onSubmit={handleSubmit}>
                    <div className="book-form-row">
                      <div className="book-field">
                        <label className="book-label" htmlFor="book-name">Full Name *</label>
                        <input id="book-name" className="book-input" type="text" name="name"
                          value={form.name} onChange={handleChange} placeholder="Jane Smith"
                          autoComplete="name" required />
                      </div>
                      <div className="book-field">
                        <label className="book-label" htmlFor="book-email">Email Address *</label>
                        <input id="book-email" className="book-input" type="email" name="email"
                          value={form.email} onChange={handleChange} placeholder="jane@example.com"
                          autoComplete="email" required />
                      </div>
                    </div>

                    <div className="book-form-row">
                      <div className="book-field">
                        <label className="book-label" htmlFor="book-phone">Phone Number *</label>
                        <input id="book-phone" className="book-input" type="tel" name="phone"
                          value={form.phone} onChange={handleChange} placeholder="(555) 000-0000"
                          autoComplete="tel" required />
                      </div>
                      <div className="book-field">
                        <label className="book-label" htmlFor="book-service">Consultation Type</label>
                        <select id="book-service" className="book-input book-select" name="service"
                          value={form.service} onChange={handleChange}>
                          {CONSULTATION_TYPES.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="book-field">
                      <label className="book-label" htmlFor="book-notes">Anything we should know? (optional)</label>
                      <textarea id="book-notes" className="book-input book-textarea" name="notes"
                        value={form.notes} onChange={handleChange} rows={4}
                        placeholder="Briefly describe what you'd like help with…" />
                    </div>

                    {/* Honeypot — hidden from people; bots that fill it are dropped. */}
                    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true"
                      style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />

                    {status === 'error' && (
                      <p className="book-error">Something went wrong. Please try again or call us at {contact.phone}.</p>
                    )}

                    <div className="book-actions">
                      <button type="button" className="btn-ghost" onClick={() => setStep('datetime')}>← Back</button>
                      <button type="submit" className="btn-primary book-submit" disabled={status === 'loading'}>
                        {status === 'loading' ? 'Booking…' : 'Confirm Booking →'}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}
