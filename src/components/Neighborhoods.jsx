import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { Arrow } from './Icons'
import { img } from '../lib/format'

const hoods = [
  { name: 'القاهرة الجديدة', image: 'compound.jpg', count: '212 عقار' },
  { name: 'الشيخ زايد', image: 'villa-dusk.jpg', count: '168 عقار' },
  { name: 'المعادي', image: 'building-night.jpg', count: '96 عقار' },
  { name: 'العين السخنة', image: 'villa-sea.jpg', count: '74 عقار' },
]

export default function Neighborhoods() {
  return (
    <section className="section hoods-section" id="hoods">
      <div className="container">
        <SectionHeading
          eyebrow="المناطق"
          title="اختار المنطقة اللي تناسب يومك."
          text="كل منطقة لها إيقاعها. بنعرض لك اللي متاح فيها، وأسعارها، والمسافة من المدارس والطرق الرئيسية."
          action="كل العقارات"
          actionTo="/properties"
        />

        <div className="hoods">
          {hoods.map((h, i) => (
            <Reveal key={h.name} delay={i * 90}>
              <Link to={`/properties?city=${encodeURIComponent(h.name)}`} className="hood">
                <img src={img(h.image)} alt={h.name} loading="lazy" />
                <span className="hood-shade" aria-hidden="true" />
                <span className="hood-body">
                  <span className="hood-count">{h.count}</span>
                  <span className="hood-name">{h.name}</span>
                  <span className="hood-arrow">
                    <Arrow size={18} />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
