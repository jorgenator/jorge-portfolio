import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience">
      <h2 className="section-title">Experience</h2>
      <div className="container">
        {experience.map((job, i) => (
          <div className="exp-card" key={i}>
            <div className="exp-head">
              <div className="exp-left">
                <div className="exp-logo" style={{ background: job.color }}>{job.initials}</div>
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
