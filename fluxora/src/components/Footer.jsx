import './Footer.css'

const contacts = [
  {
    label: 'General inquiries',
    value: 'sotnexdevs@gmail.com',
    href: 'mailto:sotnexdevs@gmail.com',
  },
  {
    label: 'Phone & WhatsApp',
    value: '+98 938 520 5800',
    href: 'https://wa.me/989385205800',
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__main">

          <div className="site-footer__brand">
            <a className="site-footer__wordmark" href="/" aria-label="Sotnex home">
              <img src="/favicon.svg" alt="" />
              <span>SOTNEX</span>
            </a>

            <p>
              We build thoughtful digital products, custom software, and
              intelligent systems that move businesses forward.
            </p>
          </div>

          <div className="site-footer__contact">
            <h2>Get in touch</h2>

            {contacts.map((contact) => (
              <a
                className="site-footer__contact-link"
                href={contact.href}
                key={contact.label}
                target={contact.href.startsWith('https:') ? '_blank' : undefined}
                rel={contact.href.startsWith('https:') ? 'noopener noreferrer' : undefined}
              >
                <span className="site-footer__contact-label">
                  {contact.label}
                </span>
                <span>{contact.value}</span>
              </a>
            ))}
          </div>

          <div className="site-footer__founder">
            <h2>Founder</h2>

            <p className="site-footer__founder-name">
              Siavash Sotoudehnia
            </p>

            <a href="mailto:siavashsotoudehnia@gmail.com">
              siavashsotoudehnia@gmail.com
            </a>
          </div>

        </div>

        <div className="site-footer__bottom">
          <span>
            © {year} Sotnex. All rights reserved.
          </span>

          <span>
            Designed & developed by SotnexStudio.
          </span>
        </div>
      </div>
    </footer>
  )
}
