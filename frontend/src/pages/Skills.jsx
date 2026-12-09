import { Code2, Database, PanelsTopLeft } from 'lucide-react'
import PageIntro from '../components/PageIntro.jsx'
import SkillCard from '../components/SkillCard.jsx'
import ApiFeedback from '../components/ApiFeedback.jsx'
import useApiResource from '../hooks/useApiResource.js'
import { skillGroups } from '../data/portfolio.js'
import { skillApi } from '../services/api.js'
import { mapSkillsResponse } from '../services/portfolioAdapters.js'

const icons = [PanelsTopLeft, Database, Code2]

function Skills() {
  const skillResource = useApiResource(
    skillApi.list,
    skillGroups,
    mapSkillsResponse,
    'skills',
  )

  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow="My toolkit"
        title={<>The right tool<br /><span>for the right job.</span></>}
        description="A flexible set of skills for building and shipping thoughtful digital products, from the first component to the final deployment."
      />
      <ApiFeedback
        error={skillResource.error}
        isLoading={skillResource.isLoading}
        isUsingSampleData={skillResource.isUsingSampleData}
        resourceName="skills"
      />
      <div className="skill-grid skill-grid--full">
        {skillResource.data.map((group, index) => {
          const Icon = icons[index % icons.length]
          return (
            <div className="skill-card-wrap" key={group.title}>
              <Icon className="skill-card-wrap__icon" size={23} aria-hidden="true" />
              <SkillCard group={group} index={index} />
            </div>
          )
        })}
      </div>
      <section className="skills-note">
        <span className="skills-note__symbol">+</span>
        <div><p className="eyebrow">Always learning</p><h2>The web never sits still. Neither do I.</h2></div>
        <p>I’m currently exploring design systems, performance patterns, and the little ways AI can make our tools more human.</p>
      </section>
    </div>
  )
}

export default Skills
