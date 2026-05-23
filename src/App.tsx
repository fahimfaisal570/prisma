import { Analytics } from '@vercel/analytics/react'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Strengths from './sections/Strengths'
import Contact from './sections/Contact'

function App() {
  return (
    <main className="min-h-screen bg-black">
      <section id="home">
        <Hero />
      </section>
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Strengths />
      <Contact />
      <Analytics />
    </main>
  )
}

export default App
