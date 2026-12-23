import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import CustomSoftware from './components/CustomSoftware.jsx'

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const isAbout = path === '/about'
  const isCustomSoftware = path === '/custom-software'

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        {isAbout ? (
          <About />
        ) : isCustomSoftware ? (
          <CustomSoftware />
        ) : (
          <Hero />
        )}
      </main>
    </>
  )
}
