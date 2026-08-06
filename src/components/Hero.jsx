import { socialHrefs } from '../data'
import { LinkedInIcon, GitHubIcon, EmailIcon, ChevronDownIcon } from './icons'

export default function Hero({ t }) {
  return (
    <header className="hero" id="top">
      <h1 className="mono">Jorge Romero<span className="cursor">_</span></h1>
      <p className="subtitle">{t.hero.subtitleLine1}<br />{t.hero.subtitleLine2}</p>
      <div className="socials">
        <a href={socialHrefs.linkedin} aria-label={t.ariaLabels.linkedin} title={t.ariaLabels.linkedin}>
          <LinkedInIcon />
        </a>
        <a href={socialHrefs.github} aria-label={t.ariaLabels.github} title={t.ariaLabels.github}>
          <GitHubIcon />
        </a>
        <a href={socialHrefs.email} aria-label={t.ariaLabels.email} title={t.ariaLabels.email}>
          <EmailIcon />
        </a>
      </div>
      <a href="#about" className="scroll-hint" aria-label={t.ariaLabels.scrollDown}>
        <ChevronDownIcon />
      </a>
    </header>
  )
}
