import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <div>
      <Seo title="Page Not Found" noIndex />
      <div className="page-hero">
        <p className="page-hero-label">404</p>
        <h1>Page Not Found</h1>
        <p>The page you are looking for doesn't exist or may have moved.</p>
      </div>

      <section className="section">
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <p className="section-subtitle" style={{ margin: '0 auto 32px' }}>
            Let's get you back on track — head home or reach out and we'll help.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn-primary">Back to Home →</Link>
            <Link to="/contact" className="btn-ghost">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
