import { socials } from '../data'
import { LinkedInIcon, GitHubIcon, EmailIcon, ChevronDownIcon } from './icons'

const iconByLabel = {
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  Email: EmailIcon,
}

export default function Hero() {
  return (
    <header className="hero" id="top">
      <h1 className="mono">Jorge Romero<span className="cursor">_</span></h1>
      <p className="subtitle">Systems Engineer &amp; Business Student<br />Universidad Tecnológica de Panamá</p>
      <div className="socials">
        {socials.map((social) => {
          const Icon = iconByLabel[social.label]
          return (
            <a key={social.label} href={social.href} aria-label={social.label} title={social.label}>
              <Icon />
            </a>
          )
        })}
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll down">
        <ChevronDownIcon />
      </a>
    </header>
  )
}
