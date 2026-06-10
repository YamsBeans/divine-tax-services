import { useState, useId } from 'react'
import { Link } from 'react-router-dom'
import { businessHours } from '../siteConfig'
import Seo from '../components/Seo'
import './FAQ.css'

const faqs = [
  {
    q: 'What documents do I need to bring for my tax appointment?',
    a: 'For most individuals, you will need your W-2s or 1099s, Social Security numbers for yourself and any dependents, last year\'s tax return, any receipts for deductions you plan to claim, bank account information for direct deposit of your refund, and a government-issued photo ID.',
  },
  {
    q: 'How long does it take to prepare my tax return?',
    a: 'Most individual returns are completed within 1–3 business days after we receive all your documents. More complex returns — such as those with business income, rental properties, or multiple states — may take up to 5 business days. We will give you an estimated timeline at the start.',
  },
  {
    q: 'How much does it cost to have my taxes prepared?',
    a: 'Our pricing is transparent and flat-rate, starting at $75 for basic individual returns. The final price depends on the complexity of your return. We always quote you upfront before any work begins — no hidden fees, ever.',
  },
  {
    q: 'Do you offer year-round services or just during tax season?',
    a: 'We are available year-round. Tax planning is most effective when done throughout the year, not just at filing time. We are always available for consultations, bookkeeping, amended returns, IRS correspondence, and tax strategy questions.',
  },
  {
    q: 'Can you help me if I haven\'t filed taxes in several years?',
    a: 'Yes. We regularly help clients who have not filed for multiple years. We will work with you to get your back taxes filed, minimize penalties where possible, and create a plan to stay current going forward. The IRS has programs to help people in this situation — we can guide you through them.',
  },
  {
    q: 'What if I get audited after you prepare my return?',
    a: 'We stand behind our work. If you are audited on a return we prepared, we will represent you before the IRS and help resolve the situation. We will review all correspondence and communicate with the IRS on your behalf.',
  },
  {
    q: 'Can you file taxes for people who are self-employed or run a business?',
    a: 'Absolutely. We specialize in self-employed individuals, freelancers, and small business owners. We handle Schedule C, quarterly estimated taxes, business deductions, payroll tax filings, and all business entity returns (LLC, S-Corp, partnership, etc.).',
  },
  {
    q: 'Is my personal information secure?',
    a: 'Yes — protecting your personal and financial information is a top priority. We use secure, encrypted software for all document storage and transmission, and we never share your information with any third parties. Your privacy is our commitment.',
  },
  {
    q: 'Do I need to come in person, or can I file remotely?',
    a: 'We offer both options. You can drop off or mail your documents, or we can work with you entirely online via secure document upload and e-signature. Many of our clients prefer the convenience of remote filing.',
  },
  {
    q: 'When is the tax filing deadline?',
    a: 'The federal tax filing deadline is typically April 15. If you need more time, we can file an extension giving you until October 15 — but note that an extension to file is not an extension to pay. Any taxes owed are still due by April 15. We can help you estimate what you owe to avoid penalties.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  return (
    <div className={`faq-item${open ? ' faq-item--open' : ''}`}>
      <button
        className="faq-question"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-controls={panelId}
      >
        <span>{q}</span>
        <span className="faq-chevron" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      {open && <div className="faq-answer" id={panelId} role="region">{a}</div>}
    </div>
  )
}

export default function FAQ() {
  return (
    <div>
      <Seo
        title="Frequently Asked Questions"
        description="Answers about tax preparation pricing, required documents, filing deadlines, audits, and working with Divine Tax Services."
      />
      <div className="page-hero">
        <p className="page-hero-label">Common Questions</p>
        <h1>Frequently Asked Questions</h1>
        <p>Everything you need to know about working with Divine Tax Services.</p>
      </div>

      <section className="section">
        <div className="section-inner faq-inner">
          <div className="faq-list">
            {faqs.map(({ q, a }) => (
              <FAQItem key={q} q={q} a={a} />
            ))}
          </div>

          <div className="faq-sidebar">
            <div className="card faq-cta-card">
              <div className="faq-cta-icon" aria-hidden="true">💬</div>
              <h3>Still have questions?</h3>
              <p>We are happy to answer any questions you have before you commit to working with us.</p>
              <Link to="/contact" className="btn-primary faq-cta-btn">Contact Us</Link>
            </div>

            <div className="card faq-hours-card">
              <h3>Office Hours</h3>
              <ul className="faq-hours-list">
                {businessHours.map(({ days, time }) => (
                  <li key={days}><span>{days}</span><span>{time}</span></li>
                ))}
              </ul>
              <p className="faq-hours-note">Extended hours available during tax season (Jan–Apr).</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
