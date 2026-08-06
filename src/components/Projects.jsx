import { projects } from '../data'

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">Projects</h2>
      <div className="folders">
        {projects.map((project) => (
          <a className="folder-link" href={project.href} target="_blank" rel="noopener noreferrer" key={project.name}>
            <div className="folder" style={{ background: project.color }}></div>
            <div className="folder-label">
              <div className="name">{project.name}</div>
              <div className="sub">{project.tagline}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
