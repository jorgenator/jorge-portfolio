import { MenuIcon } from './icons'

export default function Navbar({ t, dark, onToggleTheme, lang, onToggleLang, menuOpen, onToggleMenu, onCloseMenu }) {
  return (
    <>
      <nav>
        <span className="brand">Jorge Romero</span>
        <div className="links">
          <div className="desktop-links links">
            {t.nav.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </div>
          <button
            className="lang-toggle"
            onClick={onToggleLang}
            aria-label={t.ariaLabels.toggleLanguage}
          >
            {lang === 'en' ? 'ES' : 'EN'}
          </button>
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={t.ariaLabels.toggleDarkMode}
          >
            {dark ? '☀️' : '🌙'}
          </button>
          <button
            className="menu-btn"
            onClick={onToggleMenu}
            aria-label={t.ariaLabels.openMenu}
          >
            <MenuIcon />
          </button>
        </div>
      </nav>
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {t.nav.map((link) => (
          <a key={link.href} href={link.href} onClick={onCloseMenu}>{link.label}</a>
        ))}
      </div>
    </>
  )
}
