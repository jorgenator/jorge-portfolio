import profileImg from '../assets/profile-headshot.png'

export default function About({ t }) {
  return (
    <section id="about">
      <h2 className="section-title">{t.about.title}</h2>
      <div className="container about-grid">
        <div className="about-photo">
          <img src={profileImg} alt="Jorge Romero" className="about-photo-img" />
        </div>
        <div className="about-text">
          {t.about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
