import Navigation from '../src/components/Navigation.jsx'
import SiteFooter from '../src/components/SiteFooter.jsx'

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation />
      <main id="main-content" />
      <SiteFooter />
    </>
  )
}
