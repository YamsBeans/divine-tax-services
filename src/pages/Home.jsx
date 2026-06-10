import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import './Home.css'

const stats = [
  { value: '10+', label: 'Years of Experience' },
  { value: '500+', label: 'Clients Served' },
  { value: '100%', label: 'Confidential & Secure' },
  { value: '$0', label: 'Hidden Fees' },
]

const featuredServices = [
  {
    icon: '📋',
    title: 'Individual Tax Preparation',
    desc: 'Accurate, stress-free filing for W-2 employees, freelancers, and self-employed individuals.',
  },
  {
    icon: '🏢',
    title: 'Business Tax Returns',
    desc: 'Full-service tax preparation for LLCs, S-Corps, partnerships, and sole proprietors.',
  },
  {
    icon: '📊',
    title: 'Tax Planning & Strategy',
    desc: 'Year-round planning to minimize your tax liability and keep more money in your pocket.',
  },
]

export default function Home() {
  return (
    <div className="home">
      <Seo
        title="Professional Tax Preparation & Planning"
        description="Affordable, professional tax preparation and planning for individuals and businesses. We make tax season simple — free consultations and no hidden fees."
      />
      {/* ─── Hero ─── */}
      <section className="home-hero">
        <div className="home-hero-inner">
          <p className="home-hero-label">Divine Tax Services</p>
          <h1 className="home-hero-title">
            Your Taxes,<br />Done <span className="home-hero-accent">Right.</span>
          </h1>
          <p className="home-hero-sub">
            Professional, affordable tax preparation and planning for individuals and businesses.
            We make tax season simple — so you can focus on what matters most.
          </p>
          <div className="home-hero-actions">
            <Link to="/contact" className="btn-primary">Get Started →</Link>
            <Link to="/services" className="btn-ghost">Our Services</Link>
          </div>
        </div>
      </section>

      {/* ─── Stats strip ─── */}
      <section className="home-stats">
        <div className="home-stats-inner">
          {stats.map(({ value, label }) => (
            <div key={label} className="home-stat">
              <div className="home-stat-value">{value}</div>
              <div className="home-stat-label">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Featured services ─── */}
      <section className="section">
        <div className="section-inner">
          <p className="section-label">What We Do</p>
          <h2 className="section-title">Comprehensive Tax Services</h2>
          <p className="section-subtitle">
            From simple returns to complex business filings, we have the expertise to handle it all.
          </p>

          <div className="home-services-grid">
            {featuredServices.map(({ icon, title, desc }) => (
              <div key={title} className="card home-service-card">
                <div className="home-service-icon" aria-hidden="true">{icon}</div>
                <h3 className="home-service-title">{title}</h3>
                <p className="home-service-desc">{desc}</p>
              </div>
            ))}
          </div>

          <div className="home-services-cta">
            <Link to="/services" className="btn-ghost">See All Services →</Link>
          </div>
        </div>
      </section>

      {/* ─── Why choose us ─── */}
      <section className="section section-alt">
        <div className="section-inner home-why">
          <div className="home-why-text">
            <p className="section-label">Why Divine Tax Services</p>
            <h2 className="section-title">Experienced, Trusted, and Personal</h2>
            <p className="section-subtitle">
              Unlike big chain tax offices, we take the time to understand your unique situation
              and provide personalized attention every step of the way.
            </p>
            <ul className="home-why-list">
              <li><span aria-hidden="true">✓</span> IRS-certified tax professionals</li>
              <li><span aria-hidden="true">✓</span> Year-round support — not just tax season</li>
              <li><span aria-hidden="true">✓</span> Maximum refund guaranteed</li>
              <li><span aria-hidden="true">✓</span> Transparent, flat-rate pricing</li>
              <li><span aria-hidden="true">✓</span> Secure and confidential handling of your documents</li>
            </ul>
            <Link to="/about" className="btn-primary" style={{ marginTop: '32px' }}>
              Learn About Us →
            </Link>
          </div>
          <div className="home-why-image">
            <div className="home-why-placeholder" aria-hidden="true">
              <span>📑</span>
              <p>Professional & Reliable</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA banner ─── */}
      <section className="home-cta-banner">
        <div className="home-cta-inner">
          <h2>Ready to get your taxes done right?</h2>
          <p>Contact us today — consultations are always free.</p>
          <Link to="/contact" className="btn-primary home-cta-btn">Schedule a Consultation →</Link>
        </div>
      </section>
    </div>
  )
}
