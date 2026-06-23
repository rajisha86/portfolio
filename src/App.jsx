import './App.css'
import About from './components/About'
import CareerObjective from './components/CareerObjective'
import Contact from './components/Contact'
import Education from './components/Education'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'

function App() {
  return (
    <>
      <header className="page-header">
        <div className="brand">Rajisha M V</div>
        <nav className="top-nav" aria-label="Primary navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main className="page-main">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <CareerObjective />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
