import FluidCanvas from './components/FluidCanvas'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Cursor from './components/Cursor'

export default function App() {
  return (
    <>
      <FluidCanvas />
      <div className="min-h-screen" style={{ position: 'relative', zIndex: 1 }}>
        <Nav />
        <main>
          <Hero />
          <Projects />
          <Resume />
          <About />
          <Skills />
          <Contact />
        </main>
      </div>
      <Cursor />
    </>
  )
}
