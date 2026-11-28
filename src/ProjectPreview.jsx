import { ArrowDownRight, ArrowUpRight, Braces, Database, Globe2, Server } from 'lucide-react'

const icons = [Globe2, Server, Braces, Database]

export default function ProjectPreview({ project, mode = 'architecture' }) {
  if (mode === 'cover') {
    return <div className={`project-image project-cover project-cover-${project.preview}`}>
      <img src={project.image} alt={`Illustrative photo for ${project.title}, not a screenshot of the project`} loading="lazy" />
      <span className="image-index">{project.number} / 03</span>
      <span className="image-caption">REPRESENTATIVE IMAGE · NOT AN APP SCREEN</span>
    </div>
  }

  return <div className={`preview-stage dev-preview dev-preview-${project.preview}`} aria-hidden="true">
    <div className="dev-window">
      <div className="dev-window-bar">
        <div className="window-dots"><i /><i /><i /></div>
        <span>{project.slug}.dev / project overview</span>
        <ArrowUpRight size={13} />
      </div>
      <div className="dev-project-head">
        <span>{project.category}</span>
        <b>{project.title}<i>.</i></b>
        <small>{project.type} <span>·</span> {project.year}</small>
      </div>
      <div className="dev-architecture">
        {project.architecture.map((item, index) => {
          const Icon = icons[Math.min(index, icons.length - 1)]
          return <div className="dev-architecture-step" key={item}>
            <Icon size={16} strokeWidth={1.5} />
            <span>{item}</span>
            {index < project.architecture.length - 1 && <ArrowDownRight className="architecture-arrow" size={14} />}
          </div>
        })}
      </div>
      <div className="dev-stack">
        <span>TECH STACK</span>
        <div>{project.technologies.slice(0, 5).map(tech => <i key={tech}>{tech}</i>)}</div>
        <Braces className="dev-stack-mark" size={28} strokeWidth={1.2} />
      </div>
    </div>
  </div>
}
