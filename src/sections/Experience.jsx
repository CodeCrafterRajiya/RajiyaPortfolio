import SectionHeading from '../components/SectionHeading.jsx'
import { experience } from '../data/profile.js'

export default function Experience() {
  return (
    <section
      id="experience"
      className="section section--tint"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <div className="experience-grid">
          <div className="experience-intro">
            <SectionHeading
              eyebrow="Experience"
              id="experience-title"
              title="Three years of building and shipping"
              description="From telecom record platforms to desktop tools, here is where I have been putting my time."
            />

            <div
              className="experience-summary"
              data-reveal
              style={{ '--reveal-delay': '100ms' }}
            >
              <span className="summary-number">3</span>
              <p>
                Years building web, desktop and data applications at Fact
                Finding Tech.
              </p>
            </div>
          </div>

          <div className="timeline">
            {experience.map((job) => (
              <article className="timeline-item" key={job.id}>
                <span className="timeline-dot" aria-hidden="true" />
                <div
                  className="timeline-card"
                  data-reveal
                  style={{ '--reveal-delay': '80ms' }}
                >
                  <div className="timeline-head">
                    <span className="company-mark" aria-hidden="true">
                      {job.companyMark}
                    </span>
                    <div>
                      <h3>{job.role}</h3>
                      <p>
                        {job.company} · {job.location}
                      </p>
                    </div>
                    <span className="timeline-date">{job.duration}</span>
                  </div>

                  <p className="timeline-summary">{job.summary}</p>

                  <ul className="timeline-list">
                    {job.highlights.map((highlight) => (
                      <li key={highlight.slice(0, 48)}>{highlight}</li>
                    ))}
                  </ul>

                  <ul
                    className="tag-list"
                    aria-label="Technologies used in this role"
                  >
                    {job.technologies.map((technology) => (
                      <li key={technology} className="tag">
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
