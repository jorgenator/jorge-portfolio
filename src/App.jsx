import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stack from './components/Stack'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [dark, setDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <>
      <Navbar
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((m) => !m)}
        onCloseMenu={() => setMenuOpen(false)}
      />
      <Hero />
      <Stack />
      <About />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}

export default App
