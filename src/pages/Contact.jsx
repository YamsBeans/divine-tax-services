import { useState, Fragment } from 'react'
import { contact, businessHours, locations } from '../siteConfig'
import Seo from '../components/Seo'
import './Contact.css'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpqerbea'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', phone: '', service: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div>
      <Seo
        title="Contact Us"
        description="Get in touch with Divine Tax Services for a free consultation. Professional tax preparation and planning for individuals and businesses."
      />
      <div className="page-hero">
        <p className="page-hero-label">Reach Out</p>
        <h1>Contact Us</h1>
        <p>Ready to get started? We would love to hear from you. Consultations are always free.</p>
      </div>

      <section className="section">
        <div className="section-inner contact-inner">
          {/* ─── Form ─── */}
          <div>
            <p className="section-label">Send a Message</p>
            <h2 className="section-title" style={{ marginBottom: '28px' }}>Let's Talk</h2>

            {status === 'success' ? (
              <div className="contact-success">
                <div className="contact-success-icon" aria-hidden="true">✅</div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We will get back to you within one business day.</p>
                <button className="btn-primary" onClick={() => setStatus('idle')}>Send Another Message</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label className="contact-label" htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      className="contact-input"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      autoComplete="name"
                      required
                    />
                  </div>
                  <div className="contact-field">
                    <label className="contact-label" htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      className="contact-input"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label className="contact-label" htmlFor="contact-phone">Phone Number</label>
                    <input
                      id="contact-phone"
                      className="contact-input"
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(555) 000-0000"
                      autoComplete="tel"
                    />
                  </div>
                  <div className="contact-field">
                    <label className="contact-label" htmlFor="contact-service">Service Needed</label>
                    <select
                      id="contact-service"
                      className="contact-input contact-select"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option value="">Select a service…</option>
                      <option>Individual Tax Preparation</option>
                      <option>Self-Employed / Freelancer Taxes</option>
                      <option>Business Tax Return</option>
                      <option>Tax Planning & Strategy</option>
                      <option>Bookkeeping</option>
                      <option>IRS Representation</option>
                      <option>Other / Not Sure</option>
                    </select>
                  </div>
                </div>

                <div className="contact-field">
                  <label className="contact-label" htmlFor="contact-message">Message *</label>
                  <textarea
                    id="contact-message"
                    className="contact-input contact-textarea"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us a little about your situation and what you need help with…"
                    required
                    rows={5}
                  />
                </div>

                {/* Honeypot: hidden from humans; bots that fill it are silently
                    discarded by Formspree. Not part of form state on purpose. */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
                />

                {status === 'error' && (
                  <p className="contact-error">Something went wrong. Please try again or call us directly.</p>
                )}

                <button className="btn-primary contact-submit" type="submit" disabled={status === 'loading'}>
                  {status === 'loading' ? 'Sending…' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>

          {/* ─── Info sidebar ─── */}
          <aside className="contact-info">
            <p className="section-label">Contact Information</p>
            <h2 className="section-title" style={{ marginBottom: '28px' }}>Get in Touch</h2>

            <div className="contact-info-item">
              <div className="contact-info-icon" aria-hidden="true">✉️</div>
              <div>
                <div className="contact-info-label">Email</div>
                <a href={contact.emailHref} className="contact-info-value">
                  {contact.email}
                </a>
              </div>
            </div>

            {locations.map(({ label, address, mapsHref, phone, phoneHref }) => (
              <div key={label} className="contact-info-item">
                <div className="contact-info-icon" aria-hidden="true">📍</div>
                <div>
                  <div className="contact-info-label">{label}</div>
                  <a
                    href={mapsHref}
                    className="contact-info-value"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {address}
                  </a>
                  <div className="contact-info-value">
                    <a href={phoneHref}>{phone}</a>
                  </div>
                </div>
              </div>
            ))}

            <div className="contact-info-item">
              <div className="contact-info-icon" aria-hidden="true">🕐</div>
              <div>
                <div className="contact-info-label">Office Hours</div>
                <div className="contact-info-value">
                  {businessHours.map(({ days, time }, i) => (
                    <Fragment key={days}>
                      {days}: {time}
                      {i < businessHours.length - 1 && <br />}
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>

            <div className="contact-note">
              <strong>Tax Season Hours (Jan–Apr):</strong> Extended hours available.
              Contact us for scheduling during peak season.
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
