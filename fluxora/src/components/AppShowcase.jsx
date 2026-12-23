import './AppShowcase.css'

const apps = {
  lawyer: {
    number: '04 / 05',
    eyebrow: 'LEGAL TECHNOLOGY PLATFORM',
    title: 'My Lawyer.',
    accent: 'Justice,',
    subtitle: 'Connected.',
    description:
      'A smarter way to access legal services. Connect with verified lawyers, manage your cases, exchange documents and communicate through one secure digital platform.',
    video: '/my-lawyer.mp4',
    features: [
      ['01', 'Lawyer Matching', 'Connect with suitable legal professionals.'],
      ['02', 'Case Management', 'Organize cases, documents and progress.'],
      ['03', 'Secure Communication', 'Keep conversations and case information in one place.'],
      ['04', 'Offers & Payments', 'Review lawyer offers and manage service payments.'],
    ],
    footer: 'LEGAL SERVICES · CASE MANAGEMENT · SECURE ACCESS',
  },
  guard: {
    number: '05 / 05',
    eyebrow: 'SMART SECURITY MANAGEMENT',
    title: 'Guard Manager.',
    accent: 'Security,',
    subtitle: 'Intelligently Managed.',
    description:
      'A unified management platform for security and guarding organizations. Coordinate personnel, shifts, reports and operational workflows with clarity and control.',
    video: '/guard-manager.mp4',
    features: [
      ['01', 'Personnel Management', 'Manage guard profiles and workforce information.'],
      ['02', 'Shift Scheduling', 'Organize shifts and monitor attendance.'],
      ['03', 'Reports & Requests', 'Track operational reports and personnel requests.'],
      ['04', 'Management Control', 'Give management a clearer view of daily operations.'],
    ],
    footer: 'PERSONNEL · OPERATIONS · SMART SECURITY',
  },
}

export default function AppShowcase({ type = 'lawyer' }) {
  const app = apps[type] || apps.lawyer

  return (
    <section className={`app-showcase app-showcase--${type}`}>
      <div className="app-showcase__media">
        <video
          className="app-showcase__video"
          src={app.video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      </div>

      <div className="app-showcase__overlay" />

      <div className="app-showcase__content">
        <div className="app-showcase__hero">
          <div className="app-showcase__copy">
            <span className="app-showcase__eyebrow">{app.eyebrow}</span>

            <h1 className="app-showcase__title">
              {app.title}
              <br />
              <span>{app.accent}</span>
              <br />
              {app.subtitle}
            </h1>

            <p className="app-showcase__description">{app.description}</p>

            <div className="app-showcase__signature">
              <span>DESIGNED & ENGINEERED BY SOTNEX</span>
              <span>{app.number}</span>
            </div>
          </div>

          <div className="app-showcase__mark" aria-hidden="true">
            <div className="app-showcase__orbit app-showcase__orbit--one" />
            <div className="app-showcase__orbit app-showcase__orbit--two" />
            <div className="app-showcase__core">
              <span>{type === 'lawyer' ? 'ML' : 'GM'}</span>
            </div>
          </div>
        </div>

        <div className="app-showcase__features">
          {app.features.map(([number, title, description]) => (
            <article className="app-showcase__feature" key={number}>
              <span className="app-showcase__feature-number">{number}</span>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <footer className="app-showcase__footer">
          <span>{app.footer}</span>
          <span>POWERED BY SOTNEX</span>
        </footer>
      </div>
    </section>
  )
}
