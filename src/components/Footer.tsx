import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { center, navLinks } from '../data'

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M14.2 8.3V6.6c0-.8.2-1.2 1.4-1.2h1.6V2.5c-.5-.1-1.5-.2-2.6-.2-2.6 0-4.2 1.5-4.2 4.3v1.7H7.7v3.2h2.7V21h3.8v-9.5h2.8l.4-3.2h-3.2Z" />
    </svg>
  )
}

const programLinks = [
  { label: 'Infants', href: '#programs' },
  { label: 'Toddlers', href: '#programs' },
  { label: 'Pre-K', href: '#programs' },
  { label: 'School age', href: '#programs' },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <a href="#top" className="footer-logo-tile" aria-label="Growing Hearts Childcare — back to top">
            <img
              src="/images/logo.png"
              alt="Growing Hearts Childcare — Love big, Shine bright"
              width="340"
              height="332"
            />
          </a>
          <p>
            Big love for little hearts in the heart of Abilene. A licensed child care
            center for infants through school-age children.
          </p>
          <a
            className="footer-fb"
            href={center.facebook}
            target="_blank"
            rel="noreferrer"
          >
            <FacebookIcon />
            Follow along on Facebook
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <nav className="footer-col" aria-label="Footer navigation">
          <h3>Explore</h3>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href="#enroll">How to enroll</a>
            </li>
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Programs">
          <h3>Programs</h3>
          <ul>
            {programLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <p className="footer-small">
            Licensed for infants, toddlers, preschoolers, and school-age children.
          </p>
        </nav>

        <div className="footer-col footer-contact">
          <h3>Visit &amp; contact</h3>
          <ul>
            <li>
              <MapPin size={17} aria-hidden="true" />
              <span>
                {center.addressLine1}
                <br />
                {center.addressLine2}
              </span>
            </li>
            <li>
              <Phone size={17} aria-hidden="true" />
              <a href={center.phoneHref}>{center.phoneDisplay}</a>
            </li>
            <li>
              <Mail size={17} aria-hidden="true" />
              <a href={`mailto:${center.email}`}>{center.email}</a>
            </li>
            <li>
              <Clock size={17} aria-hidden="true" />
              <span>
                Monday – Friday
                <br />
                6:30 AM – 5:30 PM
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 Growing Hearts Childcare. All rights reserved.</p>
        <p className="footer-license">
          Licensed child care center · Texas HHSC License #1838555
        </p>
        <a className="footer-top-link" href="#top">
          Back to top
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
