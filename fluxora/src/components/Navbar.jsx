import { useEffect, useState } from 'react'
import { Chevron, Close, Menu } from './icons.jsx'
import './Navbar.css'

const links = [
  { label: 'Mobile Apps', hasMenu: true },
  { label: 'Websites' },
  { label: 'Custom Software' },
  { label: 'Our Approach' },
  { label: 'About Sotnex' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="nav">
      <a className="nav__brand" href="/" aria-label="Sotnex Devs home">
        <img className="nav__logo" src="/favicon.svg" alt="" />
        <span className="nav__brand-copy">
          <span className="nav__brand-name">sotnex-devs</span>
          <span className="nav__brand-credit">powered by siavash sotoudehnia</span>
        </span>
      </a>

      <nav className="nav__pill" aria-label="Primary">
        <ul>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.label === "About Sotnex" ? "/about" : link.label === "Custom Software" ? "/custom-software" : "#main"}>
                {link.label}
                {link.hasMenu && <Chevron className="nav__chev" />}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="nav__actions">
        <a className="btn btn--light nav__cta" href="#main">Start a Project</a>
        <button
          className="nav__burger"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="nav__sheet">
          <ul>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.label === "About Sotnex" ? "/about" : link.label === "Custom Software" ? "/custom-software" : "#main"} onClick={() => setOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn--flame nav__sheet-cta" href="#main" onClick={() => setOpen(false)}>
            Start a Project
          </a>
        </div>
      )}
    </header>
  )
}
