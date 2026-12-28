import Navigation from '../src/components/Navigation.jsx'
import SiteFooter from '../src/components/SiteFooter.jsx'
import About from '../src/sections/About.jsx'
import Contact from '../src/sections/Contact.jsx'
import CurrentlyBuilding from '../src/sections/CurrentlyBuilding.jsx'
import Hero from '../src/sections/Hero.jsx'
import PlannedProjects from '../src/sections/PlannedProjects.jsx'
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
        <CurrentlyBuilding />
        <PlannedProjects />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
