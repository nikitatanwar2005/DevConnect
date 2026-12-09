import { ArrowUpRight } from 'lucide-react'

function SkillCard({ group, index }) {
  return (
    <article className="skill-card">
      <div className="skill-card__topline">
        <span className="skill-card__number">0{index + 1}</span>
        <ArrowUpRight size={18} aria-hidden="true" />
      </div>
      <h3>{group.title}</h3>
      <p>{group.note}</p>
      <div className="tag-list">
        {group.skills.map((skill) => (
          <span className="tag tag--light" key={skill}>{skill}</span>
        ))}
      </div>
    </article>
  )
}

export default SkillCard
