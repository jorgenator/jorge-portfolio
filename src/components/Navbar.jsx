import { navLinks } from '../data'
import { MenuIcon } from './icons'

export default function Navbar({ dark, onToggleTheme, menuOpen, onToggleMenu, onCloseMenu }) {
  return (
    <>
      <nav>
        <span className="brand">Jorge Romero</span>
        <div className="links">
          <div className="desktop-links links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </div>
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
          >
            {dark ? '☀️' : '🌙'}
          </button>
          <button
            className="menu-btn"
            onClick={onToggleMenu}
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>
        </div>
      </nav>
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={onCloseMenu}>{link.label}</a>
        ))}
      </div>
    </>
  )
}
