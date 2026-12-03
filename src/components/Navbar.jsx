import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navItems } from '../data/navigation.js'
import { profile } from '../data/profile.js'
import useActiveSection from '../hooks/useActiveSection.js'
import Button from './Button.jsx'
import SocialLinks from './SocialLinks.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const SECTION_IDS = ['home', ...navItems.map((item) => item.id)]

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 901px)')
    const closeOnDesktop = (event) => {
      if (event.matches) setMenuOpen(false)
    }

    desktopQuery.addEventListener('change', closeOnDesktop)
    return () => desktopQuery.removeEventListener('change', closeOnDesktop)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header
        className={`navbar ${isScrolled ? 'is-scrolled' : ''} ${
          menuOpen ? 'is-menu-open' : ''
        }`.trim()}
      >
        <div className="container navbar-inner">
          <a
            className="brand"
            href="#home"
            aria-label={`${profile.name} — home`}
            onClick={closeMenu}
          >
            <span className="brand-mark" aria-hidden="true">
              {profile.initials}
            </span>
            <span className="brand-name">{profile.name}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                className={`nav-link ${
                  activeSection === item.id ? 'is-active' : ''
                }`}
                href={`#${item.id}`}
                aria-current={
                  activeSection === item.id ? 'page' : undefined
                }
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <Button
              className="nav-resume"
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              size="sm"
              icon={<Download size={15} />}
            >
              Resume
            </Button>
            <button
              type="button"
              className="icon-button menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? (
                <X size={19} aria-hidden="true" />
              ) : (
                <Menu size={19} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <nav
            className="container mobile-nav"
            aria-label="Mobile navigation"
          >
            {navItems.map((item, index) => (
              <a
                key={item.id}
                className={`mobile-nav-link ${
                  activeSection === item.id ? 'is-active' : ''
                }`}
                href={`#${item.id}`}
                onClick={closeMenu}
                aria-current={
                  activeSection === item.id ? 'page' : undefined
                }
              >
                <span className="mobile-nav-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.label}
              </a>
            ))}

            <div className="mobile-menu-actions">
              <Button
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                icon={<Download size={16} />}
              >
                Download CV
              </Button>
              <SocialLinks size={19} />
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
