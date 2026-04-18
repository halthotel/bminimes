import Navbar from './Navbar'
import './Hero.css'

const VIDEO_SRC = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260228_065522_522e2295-ba22-457e-8fdb-fbcd68109c73.mp4'
const POSTER = 'https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=900&h=600&pitch=-2.0954958082922843&panoid=sl3qeR4ZnM-OZkNt7opa7A&yaw=169.83222311728272'

export default function Hero() {
  return (
    <section className="hero" id="accueil">
      <video
        className="hero__video"
        autoPlay
        muted
        loop
        playsInline
        poster={POSTER}
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>
      <div className="hero__overlay" />

      <Navbar />

      <div className="hero__content">
        <h1 className="hero__headline">
          <span className="hero__line1">La boulangerie artisanale des</span>
          <span className="hero__line2">Minimes, Toulouse</span>
        </h1>
        <p className="hero__sub">
          Pains au levain, viennoiseries dorées et pâtisseries maison.
          Fait avec passion, cuit sur place, chaque jour.
        </p>
        <a href="#produits" className="hero__cta">
          <span className="hero__cta-play">
            <svg viewBox="0 0 12 12">
              <polygon points="4,2 10,6 4,10" />
            </svg>
          </span>
          Découvrir Nos Créations
        </a>
      </div>

      <div className="hero__scroll">
        <span>Défiler</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}