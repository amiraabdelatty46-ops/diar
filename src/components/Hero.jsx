import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Arrow, Play, Search } from './Icons'
import { CITIES, TYPES, priceRanges } from '../data/properties'
import { img } from '../lib/format'
import Lightbox from './Lightbox'

const tour = ['villa-dusk.jpg', 'interior-1.jpg', 'stairs.jpg', 'interior-7.jpg']

export default function Hero() {
  const [type, setType] = useState('all')
  const [city, setCity] = useState('all')
  const [price, setPrice] = useState('all')
  const [tourOpen, setTourOpen] = useState(false)
  const [tourIndex, setTourIndex] = useState(0)
  const bgRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const el = bgRef.current
    if (!el) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        if (y < window.innerHeight * 1.2) el.style.transform = `translate3d(0, ${y * 0.22}px, 0)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const submit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (type !== 'all') params.set('type', type)
    if (city !== 'all') params.set('city', city)
    if (price !== 'all') params.set('price', price)
    navigate(`/properties${params.toString() ? `?${params}` : ''}`)
  }

  return (
    <section className="hero">
      <div className="hero-bg" ref={bgRef}>
        <div className="hero-bg-img" style={{ backgroundImage: `url(${img('hero.jpg')})` }} />
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <i aria-hidden="true" />
            1,240 عقار موثّق في 14 منطقة
          </span>

          <h1 className="hero-title">
            <span className="line">
              <span style={{ animationDelay: '0.15s' }}>بيتك مش مجرد عنوان.</span>
            </span>
            <span className="line">
              <span style={{ animationDelay: '0.32s' }}>
                بيتك هو <em className="accent">الحكاية</em>.
              </span>
            </span>
          </h1>

          <p className="hero-sub">
            بنختار لك عقارات في أرقى مناطق القاهرة والساحل، نراجع أوراقها قبل ما تنشر، ونمشي معاك خطوة
            بخطوة من أول معاينة لحد ما تستلم المفتاح.
          </p>

          <div className="hero-actions">
            <Link to="/properties" className="btn btn-gold">
              اتفرج على العقارات
              <Arrow size={18} />
            </Link>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setTourIndex(0)
                setTourOpen(true)
              }}
            >
              <Play size={16} />
              جولة سريعة
            </button>
          </div>
        </div>

        <form className="hero-search" onSubmit={submit}>
          <div className="hs-field">
            <label htmlFor="hs-type">نوع العقار</label>
            <select id="hs-type" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="all">كل الأنواع</option>
              {Object.entries(TYPES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
          <div className="hs-field">
            <label htmlFor="hs-city">المنطقة</label>
            <select id="hs-city" value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="all">كل المناطق</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="hs-field">
            <label htmlFor="hs-price">الميزانية</label>
            <select id="hs-price" value={price} onChange={(e) => setPrice(e.target.value)}>
              {priceRanges.sale.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="hs-submit" aria-label="ابحث عن عقارات">
            <Search size={20} />
            <span>ابحث</span>
          </button>
        </form>
      </div>

      <a href="#featured" className="hero-scroll" aria-label="انزل للعقارات">
        <span />
      </a>

      {tourOpen && (
        <Lightbox
          images={tour}
          index={tourIndex}
          onChange={setTourIndex}
          onClose={() => setTourOpen(false)}
        />
      )}
    </section>
  )
}
