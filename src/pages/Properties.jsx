import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard'
import SkeletonCard from '../components/Skeleton'
import { Close, Home, Search } from '../components/Icons'
import { CITIES, TYPES, priceRanges, properties } from '../data/properties'

const bedOptions = [
  { id: 'all', label: 'أي عدد' },
  { id: '1', label: '1+ غرفة' },
  { id: '2', label: '2+ غرفة' },
  { id: '3', label: '3+ غرف' },
  { id: '4', label: '4+ غرف' },
]

const sorts = [
  { id: 'newest', label: 'الأحدث' },
  { id: 'price-asc', label: 'السعر: من الأقل' },
  { id: 'price-desc', label: 'السعر: من الأعلى' },
  { id: 'size-desc', label: 'المساحة: الأكبر' },
]

export default function Properties() {
  const [params, setParams] = useSearchParams()
  const [loading, setLoading] = useState(true)

  const purpose = params.get('purpose') === 'rent' ? 'rent' : 'sale'
  const type = params.get('type') || 'all'
  const city = params.get('city') || 'all'
  const price = params.get('price') || 'all'
  const beds = params.get('beds') || 'all'
  const q = params.get('q') || ''
  const sort = params.get('sort') || 'newest'

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 420)
    return () => window.clearTimeout(t)
  }, [])

  const setParam = (key, value) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'all') next.delete(key)
    else next.set(key, value)
    if (key === 'purpose') next.delete('price')
    setParams(next, { replace: true })
  }

  const reset = () => setParams(new URLSearchParams(), { replace: true })

  const ranges = priceRanges[purpose]

  const list = useMemo(() => {
    let out = properties.filter((p) => p.purpose === purpose)
    if (type !== 'all') out = out.filter((p) => p.type === type)
    if (city !== 'all') out = out.filter((p) => p.city === city)
    if (beds !== 'all') out = out.filter((p) => p.beds >= Number(beds))
    if (price !== 'all') {
      const [min, max] = price.split('-').map(Number)
      out = out.filter((p) => p.price >= min && p.price <= max)
    }
    if (q.trim()) {
      const s = q.trim()
      out = out.filter((p) => `${p.title} ${p.city} ${p.district}`.includes(s))
    }
    const sorted = [...out]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    if (sort === 'size-desc') sorted.sort((a, b) => b.size - a.size)
    if (sort === 'newest') sorted.sort((a, b) => (a.added < b.added ? 1 : -1))
    return sorted
  }, [purpose, type, city, beds, price, q, sort])

  const active = []
  if (type !== 'all') active.push({ key: 'type', label: TYPES[type] })
  if (city !== 'all') active.push({ key: 'city', label: city })
  if (price !== 'all')
    active.push({ key: 'price', label: ranges.find((r) => r.id === price)?.label || 'السعر' })
  if (beds !== 'all') active.push({ key: 'beds', label: bedOptions.find((b) => b.id === beds)?.label })
  if (q) active.push({ key: 'q', label: `“${q}”` })

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="crumbs">
            <Link to="/">الرئيسية</Link>
            <span>/</span>
            العقارات
          </p>
          <h1 className="page-title">العقارات</h1>
          <p className="page-sub">
            {purpose === 'rent'
              ? 'وحدات للإيجار، بأسعار شفافة ومدد واضحة.'
              : 'عقارات للبيع في القاهرة الكبرى والساحل — كلها متزارة ومتوثقة.'}
          </p>
        </div>
      </section>

      <div className="filters">
        <div className="container">
          <div className="filters-top">
            <div className="segmented" role="group" aria-label="نوع العرض">
              <button
                type="button"
                className={purpose === 'sale' ? 'is-active' : ''}
                onClick={() => setParam('purpose', 'sale')}
              >
                للبيع
              </button>
              <button
                type="button"
                className={purpose === 'rent' ? 'is-active' : ''}
                onClick={() => setParam('purpose', 'rent')}
              >
                للإيجار
              </button>
            </div>

            <div className="search-field">
              <Search size={18} />
              <input
                type="search"
                value={q}
                onChange={(e) => setParam('q', e.target.value)}
                placeholder="ابحث باسم العقار أو المنطقة"
                aria-label="ابحث"
              />
            </div>

            <div className="sort-field">
              <label htmlFor="sort">ترتيب</label>
              <select id="sort" value={sort} onChange={(e) => setParam('sort', e.target.value)}>
                {sorts.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="filters-bottom">
            <div className="chips" role="group" aria-label="نوع العقار">
              <button
                type="button"
                className={`chip ${type === 'all' ? 'is-active' : ''}`}
                onClick={() => setParam('type', 'all')}
              >
                كل الأنواع
              </button>
              {Object.entries(TYPES).map(([k, v]) => (
                <button
                  key={k}
                  type="button"
                  className={`chip ${type === k ? 'is-active' : ''}`}
                  onClick={() => setParam('type', k)}
                >
                  {v}
                </button>
              ))}
            </div>

            <div className="selects">
              <select value={city} onChange={(e) => setParam('city', e.target.value)} aria-label="المنطقة">
                <option value="all">كل المناطق</option>
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <select value={price} onChange={(e) => setParam('price', e.target.value)} aria-label="السعر">
                {ranges.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>

              <select value={beds} onChange={(e) => setParam('beds', e.target.value)} aria-label="عدد الغرف">
                {bedOptions.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {active.length > 0 && (
            <div className="active-filters">
              <span className="active-label">فلتر:</span>
              {active.map((f) => (
                <button key={f.key} type="button" className="active-chip" onClick={() => setParam(f.key, 'all')}>
                  {f.label}
                  <Close size={14} />
                </button>
              ))}
              <button type="button" className="clear-all" onClick={reset}>
                مسح الكل
              </button>
            </div>
          )}
        </div>
      </div>

      <section className="section listings">
        <div className="container">
          <div className="results-head">
            <p>
              <strong>{list.length}</strong> عقار {purpose === 'rent' ? 'للإيجار' : 'للبيع'}
              {list.length !== properties.filter((p) => p.purpose === purpose).length && ' بعد الفلترة'}
            </p>
            <p className="results-sort">مرتّب حسب {sorts.find((s) => s.id === sort)?.label}</p>
          </div>

          {loading ? (
            <div className="cards-grid">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : list.length === 0 ? (
            <div className="empty">
              <span className="empty-icon">
                <Home size={30} />
              </span>
              <h2>مفيش عقارات بالفلتر ده</h2>
              <p>جرّب تشيل فلتر أو توسّع الميزانية، فيه عقارات تانية متاحة.</p>
              <button type="button" className="btn btn-gold" onClick={reset}>
                مسح كل الفلاتر
              </button>
            </div>
          ) : (
            <div className="cards-grid">
              {list.map((p, i) => (
                <PropertyCard key={p.id} property={p} delay={(i % 3) * 70} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
