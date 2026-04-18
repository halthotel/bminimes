import { useState } from 'react'
import './Navbar.css'

const NAV_LINKS = [
  { href: '#histoire', label: 'Notre Histoire' },
  { href: '#produits', label: 'Nos Pains' },
  { href: '#savoir-faire', label: 'Savoir-Faire' },
  { href: '#nous-trouver', label: 'Nous Trouver' },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 10L10 2M10 2H4M10 2V8" />
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="nav">
      <div className="nav__inner">
        <a href="#accueil" className="nav__logo">Festival Des Pains</a>

        <ul className={`nav__links ${open ? 'nav__links--open' : ''}`}>
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            </li>
          ))}
        </ul>

        <a href="#nous-trouver" className="nav__cta">
          Passer Nous Voir
          <span className="nav__cta-icon">
            <ArrowIcon />
          </span>
        </a>

        <button
          className="nav__burger"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(prev => !prev)}
        >
          <span /><span /><span />
        </button>
      </div>

      {open && (
        <div className="nav__mobile">
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#nous-trouver" className="nav__mobile-cta" onClick={() => setOpen(false)}>
            Passer Nous Voir
          </a>
        </div>
      )}
    </nav>
  )
}