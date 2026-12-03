import { ArrowUpRight, Lock } from 'lucide-react'
import { profile } from '../data/profile.js'

export default function ProjectCard({ project, index = 0 }) {
  const walkthroughLink = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Walkthrough request: ${project.name}`,
  )}`

  return (
    <article
      className="project-card"
      data-reveal
      style={{ '--reveal-delay': `${index * 80}ms` }}
    >
      <div className="project-media">
        <img
          src={project.image}
          alt={project.imageAlt}
          width="800"
          height="520"
          loading="lazy"
          decoding="async"
        />
        <div className="project-badges">
          <span className="badge badge--category">{project.category}</span>
          {project.confidential && (
            <span className="badge badge--lock">
              <Lock size={12} aria-hidden="true" />
              Enterprise
            </span>
          )}
        </div>
        <span className="project-index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="project-body">
        <h3>{project.name}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>

        <ul
          className="tag-list"
          aria-label={`${project.name} technologies`}
        >
          {project.technologies.map((technology) => (
            <li key={technology} className="tag">
              {technology}
            </li>
          ))}
        </ul>

        <div className="project-footer">
          <span className="project-note">
            <Lock size={14} aria-hidden="true" />
            Internal product
          </span>
          <a className="text-link" href={walkthroughLink}>
            Request a walkthrough
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
