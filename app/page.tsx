import Navigation from '../src/components/Navigation'
import SiteFooter from '../src/components/SiteFooter'
import About from '../src/sections/About'
import Contact from '../src/sections/Contact'
import CurrentlyBuilding from '../src/sections/CurrentlyBuilding'
import Hero from '../src/sections/Hero'
import PlannedProjects from '../src/sections/PlannedProjects'
import Projects from '../src/sections/Projects'
import Skills from '../src/sections/Skills'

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
        <CurrentlyBuilding />
        <PlannedProjects />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
