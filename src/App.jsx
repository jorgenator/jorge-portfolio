import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stack from './components/Stack'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { translations } from './i18n'

function App() {
  const [dark, setDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState('en')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const t = translations[lang]

  return (
    <>
      <Navbar
        t={t}
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'es' : 'en'))}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((m) => !m)}
        onCloseMenu={() => setMenuOpen(false)}
      />
      <Hero t={t} />
      <Stack t={t} />
      <About t={t} />
      <Experience t={t} />
      <Projects t={t} />
      <Contact t={t} />
      <Footer t={t} />
    </>
  )
}

export default App
