import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Work } from './components/Work'
import { Skills } from './components/Skills'
import { Experience } from './components/Experience'
import { Collaborate } from './components/Collaborate'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Experience />
        <Collaborate />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
