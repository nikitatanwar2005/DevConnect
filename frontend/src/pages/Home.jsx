import { ArrowDown, ArrowUpRight, Code2, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ApiFeedback from '../components/ApiFeedback.jsx'
import useApiResource from '../hooks/useApiResource.js'
import { profile, projects, skillGroups } from '../data/portfolio.js'
import { projectApi, skillApi } from '../services/api.js'
import { mapProjectsResponse, mapSkillsResponse } from '../services/portfolioAdapters.js'

function Home() {
  const projectResource = useApiResource(
    projectApi.list,
    projects,
    mapProjectsResponse,
    'projects',
  )
  const skillResource = useApiResource(
    skillApi.list,
    skillGroups,
    mapSkillsResponse,
    'skills',
  )

  return (
    <>
      <section className="hero container">
        <div className="hero__copy">
          <div className="availability"><span /> {profile.availability}</div>
          <p className="eyebrow hero__eyebrow">{profile.role} · B.Tech Computer Science Student</p>
          <h1>Curious by nature.<br /><span>Full stack by choice.</span></h1>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__actions">
            <Button to="/projects">Explore my work</Button>
            <Link to="/about" className="text-link">A little about me <ArrowUpRight size={16} /></Link>
          </div>
          <div className="hero__meta">
            <span><Code2 size={16} /> React.js · Node.js · MongoDB</span>
            <span>C++ · Python · SQL</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Abstract portrait illustration">
          <div className="hero-visual__grid" />
          <div className="portrait">
            <div className="portrait__halo" />
            <div className="portrait__shape">
              <span className="portrait__face" />
              <span className="portrait__neck" />
              <span className="portrait__body" />
              <span className="portrait__hair" />
            </div>
            <span className="portrait__spark portrait__spark--one"><Sparkles size={18} /></span>
            <span className="portrait__spark portrait__spark--two">✳</span>
          </div>
          <div className="hero-note">
            <span className="hero-note__icon"><Code2 size={16} /></span>
            <div><strong>Build with intention</strong><small>Thoughtful, end to end.</small></div>
          </div>
          <div className="hero-sticker">CURIOUS<br />BY DEFAULT <ArrowDown size={16} /></div>
          <span className="hero-visual__index">01 / 06</span>
        </div>
        <a className="scroll-cue" href="#intro"><span>Scroll to explore</span><ArrowDown size={15} /></a>
      </section>

      <section className="intro-band" id="intro">
        <div className="container intro-band__inner">
          <p className="eyebrow">A developer who thinks in systems<br />and sweats the small stuff.</p>
          <p className="intro-band__statement">From the first sketch to the final <span>semicolon</span>, I bring clarity, care, and a little curiosity to every build.</p>
          <Link to="/about" className="circle-link" aria-label={`Read more about ${profile.name}`}><ArrowUpRight size={22} /></Link>
        </div>
      </section>

      <section className="section container">
        <div className="section-topline">
          <SectionHeading eyebrow="A few things I do" title="Ideas, meet execution." description="A little bit of everything, with a lot of care in the details." />
          <Link to="/skills" className="text-link section-topline__link">View all skills <ArrowUpRight size={16} /></Link>
        </div>
        <div className="skill-grid skill-grid--home">
          {skillResource.data.map((group, index) => (
            <article className="mini-skill" key={group.title}>
              <span className="mini-skill__index">0{index + 1}</span>
              <h3>{group.title}</h3>
              <p>{group.note}</p>
            </article>
          ))}
        </div>
        <ApiFeedback
          error={skillResource.error}
          isLoading={skillResource.isLoading}
          isUsingSampleData={skillResource.isUsingSampleData}
          resourceName="skills"
        />
      </section>

      <section className="section section--tinted">
        <div className="container">
          <div className="section-topline">
            <SectionHeading eyebrow="Selected work" title="Made to make a difference." description="A few recent projects, built with purpose and a healthy dose of collaboration." />
            <Link to="/projects" className="text-link section-topline__link">All projects <ArrowUpRight size={16} /></Link>
          </div>
          <ApiFeedback
            error={projectResource.error}
            isLoading={projectResource.isLoading}
            isUsingSampleData={projectResource.isUsingSampleData}
            resourceName="projects"
          />
          <div className="project-grid">
            {projectResource.data.slice(0, 2).map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
