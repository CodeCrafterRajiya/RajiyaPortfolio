import { BookOpen, Database, Layers, Smartphone } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { learning } from '../data/learning.js'

const ICONS = {
  mobile: Smartphone,
  stack: Layers,
  database: Database,
}

export default function Learning() {
  return (
    <section
      id="learning"
      className="section section--tint"
      aria-labelledby="learning-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Currently Learning"
          id="learning-title"
          align="center"
          title="What I'm learning now"
          description={learning.intro}
        />

        <div
          className="learning-updated"
          data-reveal
          style={{ '--reveal-delay': '80ms' }}
        >
          <span className="pulse-dot" aria-hidden="true" />
          Updated {learning.updated}
        </div>

        <div className="learning-grid">
          {learning.items.map((item, index) => {
            const Icon = ICONS[item.icon] || BookOpen

            return (
              <article
                className="learning-card"
                key={item.id}
                data-reveal
                style={{ '--reveal-delay': `${index * 70}ms` }}
              >
                <div className="learning-top">
                  <span className="learning-icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="learning-status">{item.stage}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="tag-list" aria-label={`${item.title} topics`}>
                  {item.topics.map((topic) => (
                    <li key={topic} className="tag">
                      {topic}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
