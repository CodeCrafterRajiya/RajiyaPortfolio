import { AppWindow, Database, Globe2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { learning } from '../data/learning.js'
import { profile } from '../data/profile.js'

const FOCUS_ICONS = {
  web: Globe2,
  desktop: AppWindow,
  data: Database,
}

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div className="about-copy">
            <SectionHeading
              eyebrow="About"
              id="about-title"
              title="Turning complex data into software that feels simple."
              description="A little context on how I work and what I build."
            />

            <p
              className="about-lead"
              data-reveal
              style={{ '--reveal-delay': '60ms' }}
            >
              {profile.about.intro}
            </p>

            {profile.about.body.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 40)}
                data-reveal
                style={{ '--reveal-delay': `${100 + index * 40}ms` }}
              >
                {paragraph}
              </p>
            ))}

            <div className="about-focus">
              {profile.about.focus.map((item, index) => {
                const Icon = FOCUS_ICONS[item.icon] || Globe2

                return (
                  <article
                    className="focus-card"
                    key={item.title}
                    data-reveal
                    style={{ '--reveal-delay': `${index * 80}ms` }}
                  >
                    <span className="focus-icon" aria-hidden="true">
                      <Icon size={19} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                )
              })}
            </div>
          </div>

          <aside className="about-aside">
            <div
              className="quick-facts"
              data-reveal
              style={{ '--reveal-delay': '120ms' }}
            >
              <h3>Quick facts</h3>
              <dl>
                {profile.quickFacts.map((fact) => (
                  <div className="quick-fact" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div
              className="currently-card"
              data-reveal
              style={{ '--reveal-delay': '180ms' }}
            >
              <span className="currently-label">
                <span className="pulse-dot" aria-hidden="true" />
                Currently
              </span>
              <p>{learning.summary}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
