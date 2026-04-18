import useReveal from '../hooks/useReveal'
import './Products.css'

const PRODUCTS = [
  {
    name: 'Pains au Levain',
    desc: 'Fermentation longue, croûte croustillante, mie aérée.',
    img: 'https://images.unsplash.com/photo-1549931319-a545753467c8?w=600&q=80',
  },
  {
    name: 'Viennoiseries',
    desc: 'Croissants, pains au chocolat, brioches feuilletées.',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=600&q=80',
  },
  {
    name: 'Pâtisseries',
    desc: 'Tartes de saison, éclairs, entremets maison.',
    img: 'https://images.unsplash.com/photo-1486427944544-d2c246c4df14?w=600&q=80',
  },
]

export default function Products() {
  const headerRef = useReveal({ stagger: 80 })
  const gridRef = useReveal({ stagger: 120 })

  return (
    <section className="products" id="produits">
      <div className="products__inner">
        <div className="products__header" ref={headerRef}>
          <div>
            <p className="section-label section-label--gold" data-reveal>Nos Créations</p>
            <h2 className="section-heading section-heading--light" data-reveal>
              Pains, viennoiseries<br />et gourmandises
            </h2>
          </div>
        </div>
        <div className="products__grid" ref={gridRef}>
          {PRODUCTS.map(product => (
            <div className="product-card" key={product.name} data-reveal="scale">
              <img src={product.img} alt={product.name} loading="lazy" />
              <div className="product-card__overlay">
                <h3 className="product-card__name">{product.name}</h3>
                <p className="product-card__desc">{product.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}