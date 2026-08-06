import { LinkedInIcon, GitHubIcon, EmailIcon, ArrowUpIcon } from './icons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer>
      <span>© {year} Jorge Romero</span>
      <div className="fsocials">
        <a href="#" aria-label="LinkedIn"><LinkedInIcon /></a>
        <a href="#" aria-label="GitHub"><GitHubIcon /></a>
        <a href="mailto:jorge@example.com" aria-label="Email"><EmailIcon /></a>
        <button
          className="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <ArrowUpIcon />
        </button>
      </div>
    </footer>
  )
}
