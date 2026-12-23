import './CustomSoftware.css'

export default function CustomSoftware() {
  return (
    <section className="custom-software" id="custom-software">
      <div className="custom-software__media">
        <video
          className="custom-software__video"
          src="/siavash-in-future.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      </div>

      <div className="custom-software__overlay" />

      <div className="custom-software__content">
        <span className="custom-software__eyebrow">
          ENGINEERED BEYOND LIMITS
        </span>

        <h2 className="custom-software__title">
          Custom Software.
          <br />
          <span>Built for the Future.</span>
        </h2>

        <p className="custom-software__description">
          We turn complex challenges into intelligent digital solutions.
          From enterprise platforms to powerful custom applications,
          we engineer software around the way your business works.
        </p>

        <div className="custom-software__footer">
          <span>STRATEGY · ENGINEERING · INNOVATION</span>
          <span className="custom-software__index">03 / 03</span>
        </div>
      </div>
    </section>
  )
}
