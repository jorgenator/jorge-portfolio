import { projectMeta } from '../data'

export default function Projects({ t }) {
  return (
    <section id="projects">
      <h2 className="section-title">{t.projectsTitle}</h2>
      <div className="folders">
        {t.projects.map((project, i) => (
          <a
            className="folder-link"
            href={projectMeta[i].href}
            target="_blank"
            rel="noopener noreferrer"
            key={project.name}
          >
            <div className="folder" style={{ background: projectMeta[i].color }}></div>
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
