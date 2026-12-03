import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { navItems } from '../data/navigation.js'
import { profile } from '../data/profile.js'
import SocialLinks from './SocialLinks.jsx'

const footerLinks = [{ id: 'home', label: 'Home' }, ...navItems]

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a
              className="brand"
              href="#home"
              aria-label={`${profile.name} — back to top`}
            >
              <span className="brand-mark" aria-hidden="true">
                {profile.initials}
              </span>
              <span className="brand-name">{profile.name}</span>
            </a>
            <p>
              {profile.title} building reliable web and desktop applications
              with C# and React.
            </p>
            <SocialLinks />
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <h3>Explore</h3>
            <ul>
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact">
            <h3>Get in touch</h3>
            <a href={`mailto:${profile.email}`}>
              <Mail size={15} aria-hidden="true" />
              {profile.email}
            </a>
            <a href={`tel:${profile.phoneHref}`}>
              <Phone size={15} aria-hidden="true" />
              {profile.phone}
            </a>
            <span>
              <MapPin size={15} aria-hidden="true" />
              {profile.shortLocation}
            </span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <div className="footer-meta">
            <span>Built with React &amp; Vite</span>
            <button
              type="button"
              className="back-to-top"
              onClick={scrollToTop}
            >
              <ArrowUp size={15} aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
