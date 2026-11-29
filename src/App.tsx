import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import CoreValues from './components/CoreValues'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProgrammePage from './components/ProgrammePage'
import { programmeHref, programmes } from './data/programmes'
import './App.css'

function App() {
  const [hash, setHash] = useState(window.location.hash)
  const mainRef = useRef<HTMLElement>(null)
  const isProgrammeRoute = hash.startsWith('#/programmes/')
  const programme = programmes.find((item) => programmeHref(item.slug) === hash)

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.title = programme
      ? `${programme.title} | Utthan Foundation`
      : isProgrammeRoute ? 'Programme not found | Utthan Foundation' : 'Utthan Foundation'
    if (isProgrammeRoute) {
      mainRef.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    } else if (hash) {
      const target = document.getElementById(hash.slice(1))
      target?.scrollIntoView()
      target?.focus({ preventScroll: true })
    }
  }, [hash, isProgrammeRoute, programme])

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault()
        mainRef.current?.focus({ preventScroll: true })
        mainRef.current?.scrollIntoView()
      }}>Skip to content</a>
      <Navbar />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        {isProgrammeRoute ? (
          programme ? <ProgrammePage programme={programme} /> : (
            <div className="programme-page programme-container">
              <h1>Programme not found</h1>
              <p>This programme link is not available. <a href="#programs">Explore our programmes</a>.</p>
            </div>
          )
        ) : (
          <>
            <Hero />
            <About />
            <Programs />
            <CoreValues />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
