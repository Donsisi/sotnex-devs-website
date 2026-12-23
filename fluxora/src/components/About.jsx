import { useEffect, useRef, useState } from 'react'
import './About.css'

export default function About() {
  const videoRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const play = video.play()
    if (play?.catch) play.catch(() => {})
  }, [])

  return (
    <section className="about" id="about-sotnex">
      <div className="about__media" aria-hidden="true">
        <video
          ref={videoRef}
          className={`about__video ${ready ? 'is-ready' : ''}`}
          src="/vidu-video-3606961797590014.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setReady(true)}
        />
        <div className="about__overlay" />
      </div>

      <div className="about__content">
        <p className="about__eyebrow">ABOUT SOTNEX DEVS</p>

        <h2 className="about__title">
          We turn ideas into
          <em> digital products.</em>
        </h2>

        <p className="about__intro">
          Sotnex Devs is a software and technology studio focused on
          designing and building mobile applications, websites, and
          custom digital solutions.
        </p>

        <div className="about__line" />

        <div className="about__principles">
          <article>
            <span>01</span>
            <h3>Understand the purpose</h3>
            <p>We start with the problem, the people, and the outcome the product needs to serve.</p>
          </article>

          <article>
            <span>02</span>
            <h3>Design with clarity</h3>
            <p>We shape useful and intuitive experiences around real needs and clear workflows.</p>
          </article>

          <article>
            <span>03</span>
            <h3>Engineer for growth</h3>
            <p>We build digital foundations designed to evolve as ideas and businesses grow.</p>
          </article>
        </div>

        <a className="about__back" href="/">
          Back to home <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  )
}
