import { socialHrefs } from '../data'
import { LinkedInIcon, GitHubIcon, EmailIcon, ArrowUpIcon } from './icons'

export default function Footer({ t }) {
  const year = new Date().getFullYear()

  return (
    <footer>
      <span>© {year} Jorge Romero</span>
      <div className="fsocials">
        <a href={socialHrefs.linkedin} aria-label={t.ariaLabels.linkedin}><LinkedInIcon /></a>
        <a href={socialHrefs.github} aria-label={t.ariaLabels.github}><GitHubIcon /></a>
        <a href={socialHrefs.email} aria-label={t.ariaLabels.email}><EmailIcon /></a>
        <button
          className="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t.ariaLabels.backToTop}
        >
          <ArrowUpIcon />
        </button>
      </div>
    </footer>
  )
}
