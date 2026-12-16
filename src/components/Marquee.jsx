const items = [
  'أمن على مدار الساعة',
  'حمامات سباحة',
  'مساحات خضراء',
  'نادي رياضي',
  'مدارس دولية',
  'جراج خاص',
  'جولات افتراضية',
  'توثيق قانوني كامل',
]

export default function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i} className="marquee-item">
            {t}
            <i />
          </span>
        ))}
      </div>
    </div>
  )
}
