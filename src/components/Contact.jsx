import { contactMeta } from '../data'

export default function Contact({ t }) {
  return (
    <section id="contact">
      <h2 className="section-title">{t.contactTitle}</h2>
      <div className="contact-card">
        {t.contacts.map((contact, i) => (
          <div key={contact.tag}>
            <span
              className="contact-tag"
              style={
                contactMeta[i].color
                  ? { background: 'rgba(245,158,11,0.15)', color: contactMeta[i].color }
                  : undefined
              }
            >
              {contact.tag}
            </span>
            <div><a href={`mailto:${contactMeta[i].email}`}>{contactMeta[i].email}</a></div>
          </div>
        ))}
      </div>
    </section>
  )
}
