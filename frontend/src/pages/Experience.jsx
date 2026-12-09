import { BriefcaseBusiness } from 'lucide-react'
import PageIntro from '../components/PageIntro.jsx'
import Timeline from '../components/Timeline.jsx'
import { experience } from '../data/portfolio.js'

function Experience() {
  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow="Learning by building"
        title={<>Growing through<br /><span>hands-on projects.</span></>}
        description="I’m developing my skills through hands-on projects, building frontend and backend applications with modern web technologies."
      />
      <section className="timeline-section">
        <div className="timeline-section__heading"><BriefcaseBusiness size={22} /><div><p className="eyebrow">Hands-on experience</p><h2>Learning through project work.</h2></div></div>
        <Timeline items={experience} />
      </section>
      <div className="experience-footnote"><span>01</span><p>Interested in full-stack development, problem-solving, and writing clean, maintainable code.</p></div>
      <p className="content-note">This section describes personal project practice, not professional employment.</p>
    </div>
  )
}

export default Experience
