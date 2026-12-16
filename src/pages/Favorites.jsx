import { Link } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard'
import { Heart } from '../components/Icons'
import { properties } from '../data/properties'
import { useFavorites } from '../lib/favorites'

export default function Favorites() {
  const { ids } = useFavorites()
  const saved = properties.filter((p) => ids.includes(p.id))

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="crumbs">
            <Link to="/">الرئيسية</Link>
            <span>/</span>
            المفضلة
          </p>
          <h1 className="page-title">المفضلة</h1>
          <p className="page-sub">العقارات اللي حفظتها — بتفضل محفوظة على جهازك حتى لو قفلت الموقع.</p>
        </div>
      </section>

      <section className="section listings">
        <div className="container">
          {saved.length === 0 ? (
            <div className="empty">
              <span className="empty-icon">
                <Heart size={30} />
              </span>
              <h2>لسه مفيش عقارات محفوظة</h2>
              <p>دوس على القلب في أي عقار عشان تحفظه هنا وترجع له بعدين.</p>
              <Link to="/properties" className="btn btn-gold">
                اتفرج على العقارات
              </Link>
            </div>
          ) : (
            <>
              <div className="results-head">
                <p>
                  <strong>{saved.length}</strong> عقار محفوظ
                </p>
              </div>
              <div className="cards-grid">
                {saved.map((p, i) => (
                  <PropertyCard key={p.id} property={p} delay={(i % 3) * 70} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
