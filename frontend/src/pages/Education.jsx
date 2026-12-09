import { BookOpen, GraduationCap } from 'lucide-react'
import PageIntro from '../components/PageIntro.jsx'
import Timeline from '../components/Timeline.jsx'
import { education } from '../data/portfolio.js'

function Education() {
  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow="Learning never stops"
        title={<>A foundation for<br /><span>what comes next.</span></>}
        description="A mix of structured study, hands-on projects, and the curiosity to keep learning long after class is over."
      />
      <section className="timeline-section">
        <div className="timeline-section__heading"><GraduationCap size={24} /><div><p className="eyebrow">Education</p><h2>Where I learned to build.</h2></div></div>
        <Timeline items={education} />
      </section>
      <section className="learning-card">
        <div className="learning-card__icon"><BookOpen size={24} /></div>
        <div><p className="eyebrow">Outside the classroom</p><h2>Learning by making.</h2><p>Open-source contributions, personal builds, good documentation, and generous people have all been part of my education.</p></div>
      </section>
    </div>
  )
}

export default Education
