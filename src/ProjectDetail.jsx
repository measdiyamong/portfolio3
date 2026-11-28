import { ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { profile, projects } from './data/portfolio'
import ProjectPreview from './ProjectPreview'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)

  if (!project) {
    return <main className="project-detail project-not-found">
      <h1>Project not found.</h1>
      <Link to="/">Back to portfolio</Link>
    </main>
  }

  const repositories = project.repositories || [{ label: 'GitHub Repository', url: project.repoUrl }]

  return <main className="project-detail dev-case-study">
    <div className="project-detail-nav">
      <Link to="/" className="back-link">← BACK TO SELECTED WORK</Link>
      <span>{project.number} / 03</span>
    </div>

    <header className="project-detail-header">
      <p className="eyebrow">{project.category} — {project.year}</p>
      <h1>{project.title}</h1>
      <p className="project-summary">{project.summary}</p>
      <span className="case-study-type">{project.type}</span>
    </header>

    <section className="case-preview-section" aria-label={`${project.title} project architecture`}>
      <ProjectPreview project={project} />
      <p className="case-preview-caption">PROJECT OVERVIEW · TECHNOLOGIES & ARCHITECTURE</p>
    </section>

    <section className="case-meta-grid">
      <div><span>ROLE</span><strong>{project.role}</strong></div>
      <div><span>PROJECT TYPE</span><strong>{project.type}</strong></div>
      <div><span>CORE TECHNOLOGY</span><strong>{project.technologies.slice(0, 2).join(' · ')}</strong></div>
      <div><span>YEAR</span><strong>{project.year}</strong></div>
    </section>

    <section className="project-detail-section">
      <p className="eyebrow">01 — OVERVIEW</p>
      <h2>About the project</h2>
      <p>{project.overview}</p>
    </section>

    <section className="project-detail-section">
      <p className="eyebrow">02 — CAPABILITIES</p>
      <h2>What it supports</h2>
      <ul className="feature-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
    </section>

    <section className="project-detail-section">
      <p className="eyebrow">03 — ARCHITECTURE</p>
      <h2>How the pieces connect</h2>
      <div className="architecture-flow">
        {project.architecture.map((step, index) => <div className="architecture-step" key={step}><span>0{index + 1}</span><p>{step}</p></div>)}
      </div>
    </section>

    <section className="project-detail-section">
      <p className="eyebrow">04 — TECHNOLOGY</p>
      <h2>Tools & stack</h2>
      <div className="tech-list">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
    </section>

    <section className="project-detail-section">
      <p className="eyebrow">05 — WHAT I LEARNED</p>
      <h2>Building experience</h2>
      <p>{project.learning}</p>
    </section>

    <section className="project-detail-section project-links">
      <p className="eyebrow">06 — SOURCE CODE</p>
      <h2>Explore the repository</h2>
      {repositories.map(repository => <a key={repository.url} href={repository.url} target="_blank" rel="noreferrer">{repository.label} ↗</a>)}
    </section>

    <footer className="project-detail-footer case-footer">
      <Link to="/">← Back to all projects</Link>
      <a href={`mailto:${profile.email}`}>LET'S TALK <ArrowUpRight size={14} /></a>
    </footer>
  </main>
}
