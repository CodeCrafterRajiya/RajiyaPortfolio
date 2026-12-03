import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import { profile } from '../data/profile.js'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef(0)

  useEffect(() => {
    return () => window.clearTimeout(timeoutRef.current)
  }, [])

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = profile.email
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }

      setCopied(true)
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      setCopied(false)
    }
  }

  return (
    <section
      id="contact"
      className="section section--tint"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="contact-grid">
          <div className="contact-copy">
            <SectionHeading
              eyebrow="Contact"
              id="contact-title"
              title="Let's build something together"
              description="I'm open to .NET and full-stack opportunities. The fastest way to reach me is email — I'll get back to you as soon as I can."
            />

            <div
              className="availability-card"
              data-reveal
              style={{ '--reveal-delay': '80ms' }}
            >
              <span className="pulse-dot" aria-hidden="true" />
              <div>
                <strong>{profile.availability}</strong>
                <p>Based in Lucknow, India · Open to remote and on-site roles.</p>
              </div>
            </div>

            <div
              className="contact-socials"
              data-reveal
              style={{ '--reveal-delay': '140ms' }}
            >
              <span>Find me on</span>
              <SocialLinks size={19} />
            </div>
          </div>

          <div className="contact-cards">
            <div
              className="contact-card contact-card--wide"
              data-reveal
              style={{ '--reveal-delay': '80ms' }}
            >
              <span className="contact-icon" aria-hidden="true">
                <Mail size={19} />
              </span>
              <div className="contact-details">
                <span>Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
              <button
                type="button"
                className="copy-button"
                onClick={copyEmail}
                aria-label={
                  copied ? 'Email address copied' : 'Copy email address'
                }
              >
                {copied ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <a
              className="contact-card"
              href={`tel:${profile.phoneHref}`}
              data-reveal
              style={{ '--reveal-delay': '120ms' }}
            >
              <span className="contact-icon" aria-hidden="true">
                <Phone size={19} />
              </span>
              <div className="contact-details">
                <span>Phone</span>
                <strong>{profile.phone}</strong>
              </div>
            </a>

            <div
              className="contact-card"
              data-reveal
              style={{ '--reveal-delay': '160ms' }}
            >
              <span className="contact-icon" aria-hidden="true">
                <MapPin size={19} />
              </span>
              <div className="contact-details">
                <span>Location</span>
                <strong>{profile.shortLocation}</strong>
              </div>
            </div>

            <div
              className="contact-card contact-card--wide contact-card--socials"
              data-reveal
              style={{ '--reveal-delay': '200ms' }}
            >
              <span className="contact-icon" aria-hidden="true">
                <LinkedinIcon size={19} />
              </span>
              <div className="contact-details">
                <span>Connect</span>
                <strong>LinkedIn &amp; GitHub</strong>
              </div>
              <div className="contact-social-actions">
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-mini-link"
                >
                  LinkedIn
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-mini-link"
                >
                  <GithubIcon size={14} />
                  GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
