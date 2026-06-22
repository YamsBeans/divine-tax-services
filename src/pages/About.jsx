import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import ProfessionalsCarousel from '../components/ProfessionalsCarousel'
import { locations } from '../siteConfig'
import felixHeadshot from '../images/Felix_Headshot.webp'
import happyHeadshot from '../images/Happy_Headshot.webp'
import './About.css'

const [rutland, utica] = locations

// TODO: confirm names, office assignments, and add Mom's headshot.
const professionals = [
  {
    name: 'Felix',                 // TODO: confirm full name
    title: 'Tax Professional',
    photo: felixHeadshot,
    initials: 'F',
    location: utica,               // TODO: confirm which office
  },
  {
    name: 'Happy',                 // TODO: confirm full name
    title: 'Tax Professional',
    photo: happyHeadshot,
    initials: 'H',
    location: rutland,             // TODO: confirm which office
  },
]

const values = [
  { icon: '🤝', title: 'Integrity', desc: 'We handle your financial information with the highest level of care and honesty.' },
  { icon: '🎯', title: 'Accuracy', desc: 'Every return is carefully reviewed to ensure it is complete, correct, and maximizes your refund.' },
  { icon: '💬', title: 'Personal Touch', desc: 'You are never just a number here. We take time to understand your unique financial situation.' },
  { icon: '🔒', title: 'Confidentiality', desc: 'Your personal and financial information is always kept strictly private and secure.' },
]

export default function About() {
  return (
    <div>
      <Seo
        title="About Us"
        description="Meet Divine Tax Services — a trusted local tax professional with over 10 years of experience helping individuals and businesses navigate the tax system."
      />
      <div className="page-hero">
        <p className="page-hero-label">Our Story</p>
        <h1>About Divine Tax Services</h1>
        <p>A trusted local tax professional dedicated to serving our community with expertise and care.</p>
      </div>

      {/* ─── Story ─── */}
      <section className="section">
        <div className="section-inner about-story">
          <div className="about-story-text">
            <p className="section-label">Our Background</p>
            <h2 className="section-title">Built on Experience,<br />Driven by Service</h2>
            <p className="about-story-body">
              Divine Tax Services was founded with one simple mission: to make professional tax
              preparation accessible, affordable, and stress-free for everyone in our community.
            </p>
            <p className="about-story-body">
              With over a decade of experience in tax law and financial planning, we have helped
              hundreds of individuals and families navigate the complexities of the tax system —
              ensuring they keep more of what they earn.
            </p>
            <p className="about-story-body">
              Whether you are filing for the first time, running a small business, or dealing with
              a complex tax situation, we bring the same level of dedication and attention to every
              client we serve.
            </p>
          </div>
          <div className="about-story-image">
            <ProfessionalsCarousel items={professionals} />
          </div>
        </div>
      </section>

      {/* ─── Values ─── */}
      <section className="section section-alt">
        <div className="section-inner">
          <p className="section-label">What We Stand For</p>
          <h2 className="section-title">Our Core Values</h2>
          <div className="about-values-grid">
            {values.map(({ icon, title, desc }) => (
              <div key={title} className="card about-value-card">
                <div className="about-value-icon" aria-hidden="true">{icon}</div>
                <h3 className="about-value-title">{title}</h3>
                <p className="about-value-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Credentials ─── */}
      <section className="section">
        <div className="section-inner about-credentials">
          <div>
            <p className="section-label">Qualifications</p>
            <h2 className="section-title">Certified & Qualified</h2>
            <p className="section-subtitle">
              Our credentials ensure you are always working with a knowledgeable professional
              who stays current with the latest tax laws and regulations.
            </p>
          </div>
          <ul className="about-cred-list">
            <li className="about-cred-item">
              <span className="about-cred-check" aria-hidden="true">✓</span>
              <div>
                <strong>IRS Certified Tax Professional</strong>
                <p>Licensed to prepare federal and state tax returns</p>
              </div>
            </li>
            <li className="about-cred-item">
              <span className="about-cred-check" aria-hidden="true">✓</span>
              <div>
                <strong>Annual Tax Law Updates</strong>
                <p>Continuing education to stay current with changing tax codes</p>
              </div>
            </li>
            <li className="about-cred-item">
              <span className="about-cred-check" aria-hidden="true">✓</span>
              <div>
                <strong>E-File Authorized</strong>
                <p>Fast, secure electronic filing for faster refunds</p>
              </div>
            </li>
            <li className="about-cred-item">
              <span className="about-cred-check" aria-hidden="true">✓</span>
              <div>
                <strong>10+ Years of Experience</strong>
                <p>Serving individuals and businesses in the local community</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="section section-alt about-cta">
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Ready to Work Together?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 32px' }}>
            Let us take the stress out of tax season. Contact us today for a free consultation.
          </p>
          <Link to="/contact" className="btn-primary">Get in Touch →</Link>
        </div>
      </section>
    </div>
  )
}
