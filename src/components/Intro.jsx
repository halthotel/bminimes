import useReveal from '../hooks/useReveal'
import './Intro.css'

export default function Intro() {
  const ref = useReveal({ stagger: 80 })

  return (
    <section className="intro" id="histoire" ref={ref}>
      <div className="intro__text">
        <p className="section-label" data-reveal>Notre Histoire</p>
        <h2 className="section-heading" data-reveal>Le goût authentique du pain comme autrefois</h2>
        <p className="section-body" data-reveal>
          Au cœur du quartier des Minimes, à deux pas de la station Claude Nougaro,
          Festival Des Pains perpétue la tradition boulangère avec des farines
          sélectionnées, un levain naturel et le respect du temps de fermentation.
          Chaque pain raconte une histoire de patience et de savoir-faire.
        </p>
      </div>
      <div className="intro__image" data-reveal="scale">
        <img
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80"
          alt="Pain artisanal doré sorti du four"
          loading="lazy"
        />
      </div>
    </section>
  )
}