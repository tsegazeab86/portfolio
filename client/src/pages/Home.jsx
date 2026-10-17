import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import PageTransition from '../components/PageTransition.jsx'
import About from '../sections/About.jsx'
import Contact from '../sections/Contact.jsx'
import Education from '../sections/Education.jsx'
import Experience from '../sections/Experience.jsx'
import Hero from '../sections/Hero.jsx'
import Projects from '../sections/Projects.jsx'
import Services from '../sections/Services.jsx'
import Skills from '../sections/Skills.jsx'

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return undefined
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 450)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <PageTransition>
      <Hero />
    
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Services />
  
      <Contact />
    </PageTransition>
  )
}
