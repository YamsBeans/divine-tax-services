import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import './Services.css'

const services = [
  {
    icon: '📋',
    title: 'Individual Tax Preparation',
    desc: 'Accurate and thorough federal and state tax return preparation for W-2 employees, retirees, students, and more. We ensure you receive every deduction and credit you are entitled to.',
    details: ['W-2 & 1099 income', 'Itemized deductions', 'Investment income', 'Rental income', 'Student loan interest', 'Education credits'],
  },
  {
    icon: '💼',
    title: 'Self-Employed & Freelancers',
    desc: 'Specialized preparation for independent contractors, gig workers, and sole proprietors. We handle Schedule C filings, quarterly estimates, and deduction optimization.',
    details: ['Schedule C filing', 'Quarterly estimated taxes', 'Home office deduction', 'Vehicle & mileage', 'Business expense deductions', 'Self-employment tax'],
  },
  {
    icon: '🏢',
    title: 'Business Tax Returns',
    desc: 'Full-service tax filing for small businesses, LLCs, S-Corporations, and partnerships. We keep your business compliant and your tax burden minimized.',
    details: ['LLC tax returns', 'S-Corp (Form 1120-S)', 'Partnership (Form 1065)', 'Payroll tax compliance', 'Business deductions', 'Entity structure advice'],
  },
  {
    icon: '📊',
    title: 'Tax Planning & Strategy',
    desc: 'Year-round proactive planning to reduce your tax liability before filing season arrives. Stop reacting to your tax bill and start strategizing.',
    details: ['Income projection & planning', 'Retirement contribution strategies', 'Tax loss harvesting', 'Deduction timing', 'Business structure optimization', 'Year-end planning'],
  },
  {
    icon: '📁',
    title: 'Bookkeeping',
    desc: 'Clean, organized financial records are the foundation of smart tax planning. We offer monthly bookkeeping services to keep your finances in order all year.',
    details: ['Monthly bank reconciliation', 'Income & expense tracking', 'Profit & loss statements', 'Financial reports', 'QuickBooks support', 'Tax-ready financials'],
  },
  {
    icon: '⚖️',
    title: 'IRS Representation',
    desc: 'Received a notice from the IRS? Do not face it alone. We communicate directly with the IRS on your behalf and work to resolve issues efficiently.',
    details: ['IRS notice response', 'Audit representation', 'Installment agreements', 'Penalty abatement requests', 'Back tax resolution', 'Offer in compromise'],
  },
]

export default function Services() {
  return (
    <div>
      <Seo
        title="Our Services"
        description="Individual and business tax preparation, self-employed filings, tax planning, bookkeeping, and IRS representation — all with transparent flat-rate pricing."
      />
      <div className="page-hero">
        <p className="page-hero-label">What We Offer</p>
        <h1>Our Services</h1>
        <p>Comprehensive tax services tailored to individuals, families, and businesses of all sizes.</p>
      </div>

      <section className="section">
        <div className="section-inner">
          <div className="services-grid">
            {services.map(({ icon, title, desc, details }) => (
              <div key={title} className="card services-card">
                <div className="services-card-icon" aria-hidden="true">{icon}</div>
                <h3 className="services-card-title">{title}</h3>
                <p className="services-card-desc">{desc}</p>
                <ul className="services-card-details">
                  {details.map(d => (
                    <li key={d}>
                      <span className="services-check" aria-hidden="true">✓</span> {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Pricing note ─── */}
      <section className="section section-alt">
        <div className="section-inner services-pricing">
          <div>
            <p className="section-label">Pricing</p>
            <h2 className="section-title">Transparent, Flat-Rate Pricing</h2>
            <p className="section-subtitle">
              No surprise fees. We quote you upfront based on your situation before we begin any work.
              Contact us for a free consultation and custom quote.
            </p>
            <Link to="/contact" className="btn-primary" style={{ marginTop: '28px' }}>
              Get a Free Quote →
            </Link>
          </div>
          <div className="services-pricing-cards">
            <div className="services-price-card">
              <div className="services-price-label">Starting at</div>
              <div className="services-price-value">$75</div>
              <div className="services-price-type">Individual Returns</div>
            </div>
            <div className="services-price-card services-price-card--featured">
              <div className="services-price-label">Starting at</div>
              <div className="services-price-value">$150</div>
              <div className="services-price-type">Business Returns</div>
            </div>
            <div className="services-price-card">
              <div className="services-price-label">Custom</div>
              <div className="services-price-value">Free</div>
              <div className="services-price-type">Consultation</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
