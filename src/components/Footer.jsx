import { Link } from 'react-router-dom'
import { contact, businessHours, locations } from '../siteConfig'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand-name">Divine Tax Services</div>
          <p className="footer-brand-tagline">
            Trusted tax preparation and planning for individuals and businesses.
            Your financial peace of mind is our priority.
          </p>
        </div>

        <div>
          <div className="footer-heading">Quick Links</div>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/book">Book Appointment</Link></li>
            <li><Link to="/upload">Upload Documents</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <div className="footer-heading">Contact</div>
          <div className="footer-contact-item"><span aria-hidden="true">✉️</span> {contact.email}</div>
          {locations.map(({ label, address, mapsHref, phone, phoneHref }) => (
            <div key={label} className="footer-contact-item" style={{ alignItems: 'flex-start' }}>
              <span aria-hidden="true">📍</span>
              <div>
                <div>{label}</div>
                <a href={mapsHref} target="_blank" rel="noopener noreferrer">{address}</a>
                <div><a href={phoneHref}>{phone}</a></div>
              </div>
            </div>
          ))}
          <div className="footer-contact-item"><span aria-hidden="true">🕐</span> Office Hours</div>
          {businessHours.map(({ days, time }) => (
            <div key={days} className="footer-contact-item">{days}: {time}</div>
          ))}
        </div>
      </div>

      <hr className="footer-divider" />
      <p className="footer-bottom">© {year} Divine Tax Services. All rights reserved.</p>
    </footer>
  )
}
