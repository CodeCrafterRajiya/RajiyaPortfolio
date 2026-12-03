import { BookOpen, GraduationCap, School } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { education } from '../data/profile.js'

const EDUCATION_ICONS = {
  degree: GraduationCap,
  diploma: BookOpen,
  school: School,
}

export default function Education() {
  return (
    <section
      id="education"
      className="section"
      aria-labelledby="education-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Education"
          id="education-title"
          align="center"
          title="The foundation behind the work"
          description="A computer science background built through a diploma, a degree and a lot of practical work."
        />

        <div className="education-grid">
          {education.map((item, index) => {
            const Icon = EDUCATION_ICONS[item.icon] || GraduationCap

            return (
              <article
                className={`education-card ${
                  item.featured ? 'education-card--featured' : ''
                }`.trim()}
                key={item.id}
                data-reveal
                style={{ '--reveal-delay': `${index * 70}ms` }}
              >
                <div className="education-top">
                  <span className="education-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="education-year">{item.year}</span>
                </div>
                <h3>{item.degree}</h3>
                <p className="education-institution">{item.institution}</p>
                <p className="education-location">{item.location}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
