import useReveal from '../hooks/useReveal'
import './Footer.css'

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#histoire', label: 'Notre Histoire' },
  { href: '#produits', label: 'Nos Pains' },
  { href: '#savoir-faire', label: 'Savoir-Faire' },
]

const CONTACT_LINKS = [
  { href: 'tel:+33500000000', label: 'Téléphone' },
  { href: '#nous-trouver', label: 'Adresse' },
  { href: 'https://www.google.com/maps/place/Festival+Des+Pains/@43.620138,1.4358526', label: 'Google Maps', external: true },
]

const HOURS = [
  { href: '#nous-trouver', label: 'Lun—Ven: 6h30—20h' },
  { href: '#nous-trouver', label: 'Sam: 7h—20h' },
  { href: '#nous-trouver', label: 'Dim: 7h—13h' },
]

export default function Footer() {
  const ref = useReveal({ stagger: 60 })

  return (
    <footer className="footer">
      <div className="footer__inner" ref={ref}>
        <div data-reveal>
          <div className="footer__brand">Festival Des Pains</div>
          <p className="footer__tagline">
            Boulangerie artisanale au quartier des Minimes.
            Le goût authentique du pain, chaque jour.
          </p>
        </div>
        <div data-reveal>
          <h4 className="footer__col-title">Navigation</h4>
          <ul className="footer__links">
            {NAV_LINKS.map(link => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </div>
        <div data-reveal>
          <h4 className="footer__col-title">Contact</h4>
          <ul className="footer__links">
            {CONTACT_LINKS.map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal>
          <h4 className="footer__col-title">Horaires</h4>
          <ul className="footer__links">
            {HOURS.map(h => (
              <li key={h.label}><a href={h.href}>{h.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <span>&copy; 2026 Festival Des Pains. Tous droits réservés.</span>
        <span>Quartier des Minimes, Toulouse</span>
      </div>
    </footer>
  )
}