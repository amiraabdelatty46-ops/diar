import { useCountUp, useInView } from '../lib/useInView'
import { formatNumber } from '../lib/format'

const stats = [
  { value: 1240, suffix: '+', label: 'عقار موثّق' },
  { value: 14, suffix: '', label: 'منطقة في مصر' },
  { value: 98, suffix: '%', label: 'عميل رشّحنا لغيره' },
  { value: 11, suffix: '', label: 'سنة في السوق' },
]

function Stat({ value, suffix, label, delay }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const n = useCountUp(value, inView)
  return (
    <div className="stat" ref={ref} style={{ transitionDelay: `${delay}ms` }}>
      <p className="stat-value">
        {formatNumber(Math.round(n))}
        <span>{suffix}</span>
      </p>
      <p className="stat-label">{label}</p>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="container stats-grid">
        {stats.map((s, i) => (
          <Stat key={s.label} {...s} delay={i * 90} />
        ))}
      </div>
    </section>
  )
}
