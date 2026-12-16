import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Lightbox from '../components/Lightbox'
import LeadForm from '../components/LeadForm'
import PropertyCard from '../components/PropertyCard'
import Reveal from '../components/Reveal'
import { Area, Bath, Bed, Check, Heart, Home, Phone, Pin, Play, Tag, WhatsApp } from '../components/Icons'
import { AGENTS, TYPES, getProperty, properties } from '../data/properties'
import { formatNumber, formatPrice, img } from '../lib/format'
import { useFavorites } from '../lib/favorites'
import NotFound from './NotFound'

export default function Property() {
  const { id } = useParams()
  const property = getProperty(id)
  const [lightbox, setLightbox] = useState(-1)
  const { has, toggle } = useFavorites()

  const similar = useMemo(() => {
    if (!property) return []
    return properties
      .filter((p) => p.id !== property.id && p.purpose === property.purpose)
      .filter((p) => p.city === property.city || p.type === property.type)
      .slice(0, 3)
  }, [property])

  if (!property) return <NotFound />

  const agent = AGENTS[property.agent]
  const saved = has(property.id)
  const perMeter = Math.round(property.price / property.size)

  return (
    <>
      <section className="page-hero is-compact">
        <div className="container">
          <p className="crumbs">
            <Link to="/">الرئيسية</Link>
            <span>/</span>
            <Link to="/properties">العقارات</Link>
            <span>/</span>
            <Link to={`/properties?city=${encodeURIComponent(property.city)}`}>{property.city}</Link>
          </p>
        </div>
      </section>

      <section className="detail">
        <div className="container">
          <div className="detail-head">
            <div>
              <div className="detail-tags">
                <span className="pill">{TYPES[property.type]}</span>
                <span className="pill is-soft">{property.purpose === 'rent' ? 'للإيجار' : 'للبيع'}</span>
                {property.badge && <span className="pill is-gold">{property.badge}</span>}
              </div>
              <h1 className="detail-title">{property.title}</h1>
              <p className="detail-loc">
                <Pin size={17} />
                {property.city} · {property.district}
              </p>
            </div>
            <div className="detail-price">
              <p>{formatPrice(property.price, property.purpose)}</p>
              <span>سعر المتر {formatNumber(perMeter)} ج.م</span>
            </div>
          </div>

          <div className="detail-grid">
            <div className="detail-main">
              <div className="gallery">
                <button
                  type="button"
                  className="gallery-main"
                  onClick={() => setLightbox(0)}
                  aria-label="افتح الصور بالحجم الكامل"
                >
                  <img src={img(property.gallery[0])} alt={property.title} />
                  <span className="gallery-open">
                    <Play size={15} /> شوف كل الصور ({property.gallery.length})
                  </span>
                </button>
                <div className="gallery-thumbs">
                  {property.gallery.slice(1).map((g, i) => (
                    <button key={g} type="button" onClick={() => setLightbox(i + 1)} aria-label={`صورة ${i + 2}`}>
                      <img src={img(g)} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="spec-grid">
                <div className="spec">
                  <Bed size={22} />
                  <strong>{property.beds}</strong>
                  <span>غرف نوم</span>
                </div>
                <div className="spec">
                  <Bath size={22} />
                  <strong>{property.baths}</strong>
                  <span>حمام</span>
                </div>
                <div className="spec">
                  <Area size={22} />
                  <strong>{property.size}</strong>
                  <span>متر مربع</span>
                </div>
                <div className="spec">
                  <Home size={22} />
                  <strong>{TYPES[property.type]}</strong>
                  <span>نوع العقار</span>
                </div>
              </div>

              <Reveal className="detail-block">
                <h2>عن العقار</h2>
                <p className="detail-desc">{property.description}</p>
              </Reveal>

              <Reveal className="detail-block">
                <h2>المميزات</h2>
                <ul className="feature-list">
                  {property.features.map((f) => (
                    <li key={f}>
                      <Check size={16} />
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="detail-block">
                <h2>الموقع</h2>
                <ul className="landmarks">
                  {property.landmarks.map((l) => (
                    <li key={l}>
                      <Pin size={16} />
                      {l}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <aside className="detail-side">
              <div className="side-card">
                <div className="side-agent">
                  <span className="agent-avatar">{agent.initials}</span>
                  <div>
                    <strong>{agent.name}</strong>
                    <span>{agent.role}</span>
                  </div>
                </div>

                <div className="side-actions">
                  <a className="btn btn-gold" href={`tel:${agent.phone}`}>
                    <Phone size={17} />
                    اتصل بالمستشار
                  </a>
                  <a
                    className="btn btn-outline"
                    href={`https://wa.me/${agent.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsApp size={17} />
                    واتساب
                  </a>
                  <button
                    type="button"
                    className={`btn btn-ghost-dark ${saved ? 'is-on' : ''}`}
                    onClick={() => toggle(property.id)}
                    aria-pressed={saved}
                  >
                    <Heart size={17} filled={saved} />
                    {saved ? 'محفوظ في المفضلة' : 'حفظ العقار'}
                  </button>
                </div>

                <div className="side-facts">
                  <div>
                    <span>كود العقار</span>
                    <strong>{property.code}</strong>
                  </div>
                  <div>
                    <span>النوع</span>
                    <strong>{TYPES[property.type]}</strong>
                  </div>
                  <div>
                    <span>سعر المتر</span>
                    <strong>{formatNumber(perMeter)} ج.م</strong>
                  </div>
                </div>

                <div className="side-form">
                  <h3>اطلب معاينة</h3>
                  <LeadForm compact />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="section similar">
          <div className="container">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">ممكن يعجبك كمان</span>
                <h2 className="h2">عقارات مشابهة</h2>
              </Reveal>
              <Reveal delay={120}>
                <Link to="/properties" className="link-arrow">
                  <Tag size={16} /> كل العقارات
                </Link>
              </Reveal>
            </div>
            <div className="cards-grid">
              {similar.map((p, i) => (
                <PropertyCard key={p.id} property={p} delay={i * 80} />
              ))}
            </div>
          </div>
        </section>
      )}

      {lightbox >= 0 && (
        <Lightbox
          images={property.gallery}
          index={lightbox}
          onChange={setLightbox}
          onClose={() => setLightbox(-1)}
        />
      )}
    </>
  )
}
