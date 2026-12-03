import {
  AppWindow,
  Code2,
  Database,
  Layers,
  LayoutTemplate,
  Server,
} from 'lucide-react'

const ICONS = {
  code: Code2,
  frontend: LayoutTemplate,
  server: Server,
  desktop: AppWindow,
  tools: Database,
  concepts: Layers,
}

export default function SkillCard({ group, index = 0 }) {
  const Icon = ICONS[group.icon] || Code2

  return (
    <article
      className="skill-card"
      data-reveal
      style={{ '--reveal-delay': `${index * 70}ms` }}
    >
      <span className="skill-icon" aria-hidden="true">
        <Icon size={22} />
      </span>
      <h3>{group.title}</h3>
      <p>{group.description}</p>
      <ul className="tag-list" aria-label={`${group.title} skills`}>
        {group.skills.map((skill) => (
          <li key={skill} className="tag">
            {skill}
          </li>
        ))}
      </ul>
    </article>
  )
}
