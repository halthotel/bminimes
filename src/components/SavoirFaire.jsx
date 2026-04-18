import useReveal from '../hooks/useReveal'
import './SavoirFaire.css'

const STATS = [
  { number: '6h', label: 'Début de la cuisson' },
  { number: '100%', label: 'Fait sur place' },
  { number: '7j/7', label: 'Ouvert pour vous' },
]

const IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=800&q=80',
    alt: 'Boulanger au travail',
  },
  {
    src: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80',
    alt: 'Farine et levain',
  },
  {
    src: 'https://images.unsplash.com/photo-1504400739660-23c649b3ddc5?w=400&q=80',
    alt: 'Four à pain traditionnel',
  },
]

export default function SavoirFaire() {
  const leftRef = useReveal({ stagger: 80 })
  const rightRef = useReveal({ stagger: 100 })

  return (
    <section className="sf" id="savoir-faire">
      <div className="sf__grid">
        <div className="sf__left" ref={leftRef}>
          <p className="section-label" data-reveal>Savoir-Faire</p>
          <h2 className="section-heading" data-reveal>Le respect de la tradition artisanale</h2>
          <p className="section-body sf__body" data-reveal>
            Chez Festival Des Pains, chaque produit est le fruit d'un travail
            minutieux. Nos boulangers commencent avant l'aube pour que vous
            puissiez profiter de pains et viennoiseries tout juste sortis du four.
            Pas de surgelé, pas d'additif — que du bon.
          </p>
          <div className="sf__stats" data-reveal>
            {STATS.map(stat => (
              <div key={stat.label}>
                <div className="sf__stat-number">{stat.number}</div>
                <div className="sf__stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="sf__right" ref={rightRef}>
          {IMAGES.map(img => (
            <div className="sf__img" key={img.alt} data-reveal="scale">
              <img src={img.src} alt={img.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}