import { Lock } from 'lucide-react'
import ProjectCard from '../components/ProjectCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <section
      id="projects"
      className="section"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <div className="projects-head">
          <SectionHeading
            eyebrow="Projects"
            id="projects-title"
            title="Enterprise work, built end to end"
            description="A selection of web and desktop applications I have built at Fact Finding Tech. These are internal products, so source code and public demos are not available."
          />
          <p
            className="projects-note"
            data-reveal
            style={{ '--reveal-delay': '120ms' }}
          >
            <Lock size={14} aria-hidden="true" />
            Walkthroughs on request
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
