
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
    if (!hash) return

    const timer = setTimeout(() => {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 450)

    return () => clearTimeout(timer)
  }, [hash])

  return (
    <PageTransition>
      <main className="portfolio-home">
        <div className="portfolio-glow portfolio-glow-one" />
        <div className="portfolio-glow portfolio-glow-two" />

        <section className="portfolio-section portfolio-hero">
          <Hero />
        </section>

        <div className="portfolio-divider" />

        <section className="portfolio-section" id="about">
          <About />
        </section>

        <section className="portfolio-section" id="skills">
          <Skills />
        </section>

        <section className="portfolio-section" id="projects">
          <Projects />
        </section>

        <section className="portfolio-section" id="experience">
          <Experience />
        </section>

        <section className="portfolio-section" id="education">
          <Education />
        </section>

        <section className="portfolio-section" id="services">
          <Services />
        </section>

        <section className="portfolio-section" id="contact">
          <Contact />
        </section>
      </main>
    </PageTransition>
  )
}
