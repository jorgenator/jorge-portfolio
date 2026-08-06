import { contacts } from '../data'

export default function Contact() {
  return (
    <section id="contact">
      <h2 className="section-title">Contact me</h2>
      <div className="contact-card">
        {contacts.map((contact) => (
          <div key={contact.tag}>
            <span
              className="contact-tag"
              style={
                contact.color
                  ? { background: 'rgba(245,158,11,0.15)', color: contact.color }
                  : undefined
              }
            >
              {contact.tag}
            </span>
            <div><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
          </div>
        ))}
      </div>
    </section>
  )
}
