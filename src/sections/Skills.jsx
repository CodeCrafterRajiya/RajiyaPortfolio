import SectionHeading from '../components/SectionHeading.jsx'
import SkillCard from '../components/SkillCard.jsx'
import { skillGroups } from '../data/skills.js'

export default function Skills() {
  return (
    <section
      id="skills"
      className="section section--tint"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          id="skills-title"
          align="center"
          title="The toolkit behind the work"
          description="From C# on the server to React on the front end, here are the technologies I use to build and ship applications."
        />

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <SkillCard key={group.id} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
