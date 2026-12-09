import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-art ${project.theme}`}>
        <span className="project-art__mark">{project.mark}</span>
        <span className="project-art__orbit project-art__orbit--one" />
        <span className="project-art__orbit project-art__orbit--two" />
        <span className="project-art__caption">Selected work · {project.id}</span>
        <Link className="project-art__open" to="/contact" aria-label={`Ask about ${project.name}`}>
          <ArrowUpRight size={19} />
        </Link>
      </div>
      <div className="project-card__body">
        <div className="project-card__title">
          <div>
            <p className="project-card__category">{project.category}</p>
            <h3>{project.name}</h3>
          </div>
          <ArrowUpRight className="project-card__arrow" size={19} aria-hidden="true" />
        </div>
        <p className="project-card__description">{project.description}</p>
        {(project.liveUrl || project.sourceUrl) && (
          <div className="project-card__links" aria-label={`${project.name} links`}>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                Live site <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {project.sourceUrl && (
              <a href={project.sourceUrl} target="_blank" rel="noreferrer">
                Source code <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
        <div className="tag-list">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
