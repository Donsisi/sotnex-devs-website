import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import CustomSoftware from './components/CustomSoftware.jsx'
import AppShowcase from './components/AppShowcase.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  const pages = {
    '/about': <About />,
    '/custom-software': <CustomSoftware />,
    '/my-lawyer': <AppShowcase type="lawyer" />,
    '/guard-manager': <AppShowcase type="guard" />,
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        {pages[path] || <Hero />}
      </main>

      <Footer />
    </>
  )
}
