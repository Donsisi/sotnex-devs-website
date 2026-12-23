import { useEffect, useState } from 'react'
import { Chevron, Close, Menu } from './icons.jsx'
import './Navbar.css'

const links = [
  { label: 'Mobile Apps', hasMenu: true },
  { label: 'Websites', href: '#main' },
  { label: 'Custom Software', href: '/custom-software' },
  { label: 'Our Approach', href: '#main' },
  { label: 'About Sotnex', href: '/about' },
]

const mobileApps = [
  {
    label: 'My Lawyer',
    description: 'LegalTech Application',
    href: '/my-lawyer',
  },
  {
    label: 'Guard Manager',
    description: 'Smart Security Management',
    href: '/guard-manager',
  },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [appsOpen, setAppsOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const closeMenu = () => {
    setOpen(false)
    setAppsOpen(false)
  }

  return (
    <header className="nav">
      <a className="nav__brand" href="/" aria-label="Sotnex Devs home">
        <img className="nav__logo" src="/favicon.svg" alt="" />
        <span className="nav__brand-copy">
          <span className="nav__brand-name">sotnex-devs</span>
          <span className="nav__brand-credit">
            powered by siavash sotoudehnia
          </span>
        </span>
      </a>

      <nav className="nav__pill" aria-label="Primary">
        <ul>
          {links.map((link) => (
            <li
              className={link.hasMenu ? 'nav__dropdown' : ''}
              key={link.label}
            >
              {link.hasMenu ? (
                <>
                  <button
                    className="nav__dropdown-trigger"
                    type="button"
                    aria-expanded={appsOpen}
                    onClick={() => setAppsOpen((value) => !value)}
                  >
                    {link.label}
                    <Chevron
                      className={`nav__chev ${appsOpen ? 'nav__chev--open' : ''}`}
                    />
                  </button>

                  {appsOpen && (
                    <div className="nav__dropdown-menu">
                      <span className="nav__dropdown-heading">
                        OUR MOBILE APPLICATIONS
                      </span>
                      {mobileApps.map((app) => (
                        <a
                          className="nav__app-link"
                          href={app.href}
                          key={app.label}
                          onClick={() => setAppsOpen(false)}
                        >
                          <span className="nav__app-name">{app.label}</span>
                          <span className="nav__app-description">
                            {app.description}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a href={link.href}>{link.label}</a>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="nav__actions">
        <a className="btn btn--light nav__cta" href="#main">
          Start a Project
        </a>

        <button
          className="nav__burger"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="nav__sheet">
          <ul>
            {links.map((link) => (
              <li key={link.label}>
                {link.hasMenu ? (
                  <>
                    <button
                      className="nav__mobile-apps-trigger"
                      type="button"
                      aria-expanded={appsOpen}
                      onClick={() => setAppsOpen((value) => !value)}
                    >
                      {link.label}
                      <Chevron
                        className={`nav__chev ${appsOpen ? 'nav__chev--open' : ''}`}
                      />
                    </button>

                    {appsOpen && (
                      <div className="nav__mobile-apps">
                        {mobileApps.map((app) => (
                          <a
                            href={app.href}
                            key={app.label}
                            onClick={closeMenu}
                          >
                            <span className="nav__app-name">{app.label}</span>
                            <span className="nav__app-description">
                              {app.description}
                            </span>
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a href={link.href} onClick={closeMenu}>
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          <a
            className="btn btn--flame nav__sheet-cta"
            href="#main"
            onClick={closeMenu}
          >
            Start a Project
          </a>
        </div>
      )}
    </header>
  )
}
