import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { Area, Arrow, Bath, Bed, Heart, Pin } from './Icons'
import { formatPrice, img } from '../lib/format'
import { useFavorites } from '../lib/favorites'

export default function PropertyCard({ property, delay = 0 }) {
  const { has, toggle } = useFavorites()
  const saved = has(property.id)

  return (
    <Reveal className="card" delay={delay}>
      <Link to={`/property/${property.id}`} className="card-link">
        <div className="card-media">
          <img src={img(property.image)} alt={property.title} loading="lazy" />
          <span className="card-shade" aria-hidden="true" />
          {property.badge && (
            <span className={`card-badge ${property.badge === 'مميز' ? 'is-gold' : ''}`}>{property.badge}</span>
          )}
          <span className="card-cta">
            شوف التفاصيل
            <Arrow size={16} />
          </span>
        </div>
        <div className="card-body">
          <p className="card-price">{formatPrice(property.price, property.purpose)}</p>
          <h3 className="card-title">{property.title}</h3>
          <p className="card-loc">
            <Pin size={16} />
            {property.city} · {property.district}
          </p>
          <ul className="card-specs">
            <li>
              <Bed size={17} /> {property.beds} غرف
            </li>
            <li>
              <Bath size={17} /> {property.baths} حمام
            </li>
            <li>
              <Area size={17} /> {property.size} م²
            </li>
          </ul>
        </div>
      </Link>
      <button
        type="button"
        className={`fav ${saved ? 'is-on' : ''}`}
        onClick={() => toggle(property.id)}
        aria-pressed={saved}
        aria-label={saved ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
      >
        <Heart size={19} filled={saved} />
      </button>
    </Reveal>
  )
}
