import Navigation from '../src/components/Navigation.jsx'
import SiteFooter from '../src/components/SiteFooter.jsx'
import About from '../src/sections/About.jsx'
import Hero from '../src/sections/Hero.jsx'
import Projects from '../src/sections/Projects.jsx'
import Skills from '../src/sections/Skills.jsx'

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
      </main>
      <SiteFooter />
    </>
  )
}
