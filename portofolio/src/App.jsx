import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Stack from './components/Stack'
import Contact from './components/Contact'
import Feedback from './components/Feedback'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import useReveal from './hooks/useReveal'
import { LanguageProvider } from './i18n/LanguageContext'

function App() {
  useReveal()

  return (
    <LanguageProvider>
      <div id="top">
        <Cursor />
        <Nav />

        {/* Capa fixa sob a página */}
        <Hero />
        {/* Espaço que a capa ocupa antes da folha subir */}
        <div className="hero-spacer" aria-hidden="true" />

        {/* Folha escura/clara que desliza sobre a capa */}
        <main className="sheet">
          <Projects />
          <Stack />
          <Contact />
          <Feedback />
          <Footer />
        </main>
      </div>
    </LanguageProvider>
  )
}

export default App
