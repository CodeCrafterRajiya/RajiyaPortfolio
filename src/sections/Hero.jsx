import {
  ArrowRight,
  Atom,
  Code2,
  Database,
  Download,
  MapPin,
} from 'lucide-react'
import Button from '../components/Button.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import { profile } from '../data/profile.js'

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-content">
          <span
            className="availability"
            data-reveal
            style={{ '--reveal-delay': '0ms' }}
          >
            <span className="pulse-dot" aria-hidden="true" />
            {profile.availability}
          </span>

          <p
            className="hero-kicker"
            data-reveal
            style={{ '--reveal-delay': '60ms' }}
          >
            Hello, I&apos;m <strong>{profile.name}</strong>
          </p>

          <h1
            className="hero-title"
            id="hero-title"
            data-reveal
            style={{ '--reveal-delay': '110ms' }}
          >
            Building reliable{' '}
            <span className="text-gradient">
              web &amp; desktop applications
            </span>{' '}
            with C# and React.
          </h1>

          <p
            className="hero-role"
            data-reveal
            style={{ '--reveal-delay': '160ms' }}
          >
            <span>{profile.title}</span>
            <span className="dot" aria-hidden="true" />
            <span>{profile.experienceLabel}</span>
          </p>

          <p
            className="hero-intro"
            data-reveal
            style={{ '--reveal-delay': '210ms' }}
          >
            {profile.heroIntro}
          </p>

          <div
            className="hero-actions"
            data-reveal
            style={{ '--reveal-delay': '260ms' }}
          >
            <Button href="#projects" icon={<ArrowRight size={18} />}>
              View Projects
            </Button>
            <Button
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              variant="secondary"
              icon={<Download size={17} />}
            >
              Download CV
            </Button>
          </div>

          <div
            className="hero-meta"
            data-reveal
            style={{ '--reveal-delay': '310ms' }}
          >
            <span className="hero-location">
              <MapPin size={16} aria-hidden="true" />
              {profile.location}
            </span>
            <span className="hero-meta-divider" aria-hidden="true" />
            <SocialLinks />
          </div>

          <div
            className="hero-stats"
            data-reveal
            style={{ '--reveal-delay': '360ms' }}
          >
            {profile.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="hero-visual"
          data-reveal
          style={{ '--reveal-delay': '240ms' }}
        >
          <div className="portrait-glow" aria-hidden="true" />
          <div className="portrait-frame">
            <img
              src={profile.photo}
              alt={`${profile.name}, ${profile.title}`}
              width="600"
              height="760"
              fetchPriority="high"
            />
            <div className="portrait-shade" aria-hidden="true" />
            <div className="portrait-caption">
              <span className="portrait-name">{profile.name}</span>
              <span className="portrait-role">
                {profile.title} · {profile.shortLocation}
              </span>
            </div>
          </div>

          <ul className="tech-float" aria-label="Core technologies">
            <li className="tech-chip tech-chip--one">
              <Code2 size={15} aria-hidden="true" />
              C# / .NET
            </li>
            <li className="tech-chip tech-chip--two">
              <Atom size={15} aria-hidden="true" />
              React
            </li>
            <li className="tech-chip tech-chip--three">
              <Database size={15} aria-hidden="true" />
              PostgreSQL
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
