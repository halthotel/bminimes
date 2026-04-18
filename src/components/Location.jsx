import useReveal from '../hooks/useReveal'
import './Location.css'

const HOURS = [
  { day: 'Lundi — Vendredi', time: '6h30 — 20h00' },
  { day: 'Samedi', time: '7h00 — 20h00' },
  { day: 'Dimanche', time: '7h00 — 13h00' },
]

const MAPS_URL = 'https://www.google.com/maps/place/Festival+Des+Pains/@43.620138,1.4358526'
const EMBED_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2889.5!2d1.4358526!3d43.620138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12aebb51c7ddd6c7%3A0x94ffd5243002e7b!2sFestival%20Des%20Pains!5e0!3m2!1sfr!2sfr!4v1713400000000!5m2!1sfr!2sfr'

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 10L10 2M10 2H4M10 2V8" />
    </svg>
  )
}

export default function Location() {
  const leftRef = useReveal({ stagger: 70 })
  const mapRef = useReveal()

  return (
    <section className="location" id="nous-trouver">
      <div className="location__inner">
        <div ref={leftRef}>
          <p className="section-label" data-reveal>Nous Trouver</p>
          <h2 className="section-heading" data-reveal>Au cœur des Minimes</h2>
          <div className="location__address" data-reveal>
            <strong>Festival Des Pains</strong><br />
            Quartier des Minimes<br />
            Station Claude Nougaro (Ligne B)<br />
            31200 Toulouse
          </div>
          <div className="location__hours" data-reveal>
            {HOURS.map(h => (
              <div className="location__hour-row" key={h.day}>
                <span className="location__hour-day">{h.day}</span>
                <span className="location__hour-time">{h.time}</span>
              </div>
            ))}
          </div>
          <div data-reveal>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="location__cta">
              Itinéraire Google Maps
              <ArrowIcon />
            </a>
          </div>
        </div>
        <div ref={mapRef}>
          <div className="location__map" data-reveal="scale">
            <iframe
              src={EMBED_URL}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Festival Des Pains sur Google Maps"
            />
          </div>
        </div>
      </div>
    </section>
  )
}