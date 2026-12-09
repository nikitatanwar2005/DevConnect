import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ApiFeedback from '../components/ApiFeedback.jsx'
import useApiResource from '../hooks/useApiResource.js'
import { projects } from '../data/portfolio.js'
import { projectApi } from '../services/api.js'
import { mapProjectsResponse } from '../services/portfolioAdapters.js'

function Projects() {
  const projectResource = useApiResource(
    projectApi.list,
    projects,
    mapProjectsResponse,
    'projects',
  )

  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow="Selected work"
        title={<>A few things<br /><span>out in the world.</span></>}
        description="Every project starts with a person and a problem. Here are a few ideas I’ve helped turn into something real."
      />
      <ApiFeedback
        error={projectResource.error}
        isLoading={projectResource.isLoading}
        isUsingSampleData={projectResource.isUsingSampleData}
        resourceName="projects"
      />
      <div className="project-grid project-grid--all">
        {projectResource.data.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
      <section className="project-cta">
        <div><p className="eyebrow">Have a good one?</p><h2>Your idea could be next.</h2></div>
        <Link to="/contact" className="button">Tell me about it <ArrowUpRight size={16} /></Link>
      </section>
    </div>
  )
}

export default Projects
