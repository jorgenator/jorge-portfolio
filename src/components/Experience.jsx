import { experienceMeta } from '../data'

export default function Experience({ t }) {
  return (
    <section id="experience">
      <h2 className="section-title">{t.experienceTitle}</h2>
      <div className="container">
        {t.experience.map((job, i) => (
          <div className="exp-card" key={i}>
            <div className="exp-head">
              <div className="exp-left">
                <div className="exp-logo" style={{ background: experienceMeta[i].color }}>
                  {experienceMeta[i].initials}
                </div>
                <div>
                  <div className="exp-role">{job.role}</div>
                  <div className="exp-company">{job.company}</div>
                </div>
              </div>
              <div className="exp-meta">{job.period}<br />{job.location}</div>
            </div>
            <p className="exp-desc">{job.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
