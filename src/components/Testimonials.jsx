import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { Star } from './Icons'

const items = [
  {
    quote:
      'اشتريت شقتي في التجمع في 3 أسابيع. كل حاجة كانت واضحة من أول مكالمة، ومفيش أي مفاجأة في الأوراق يوم التسليم.',
    name: 'شيرين عبد الحكيم',
    role: 'اشترت شقة في التجمع الخامس',
    initials: 'شع',
  },
  {
    quote:
      'أحسن حاجة إنهم قالولي إن سعر عقار تاني كان مبالغ فيه، ووفروا عليّ أكتر من 400 ألف. مكنتش متوقع الصراحة دي.',
    name: 'محمود الشاذلي',
    role: 'اشترى فيلا في الشيخ زايد',
    initials: 'مش',
  },
  {
    quote:
      'الجولة الافتراضية خلتني أختار وأنا في الإسكندرية، ووصلت المعاينة وأنا متأكدة إني هاخد العقار. اتعاملت معاهم عن بعد من الأول للآخر.',
    name: 'نهى فتحي',
    role: 'اشترت شقة في المعادي',
    initials: 'نف',
  },
]

export default function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="container">
        <SectionHeading
          eyebrow="آراء العملاء"
          title="ناس اشترت فعلًا، مش أرقام على ورق."
          text="كل رأي هنا من عميل خلّص تعامله معانا. الأسماء حقيقية والتفاصيل زي ما حصلت."
        />

        <div className="quotes">
          {items.map((t, i) => (
            <Reveal className="quote" key={t.name} delay={i * 110}>
              <div className="quote-stars" aria-label="تقييم 5 من 5">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} size={15} />
                ))}
              </div>
              <p className="quote-text">“{t.quote}”</p>
              <div className="quote-person">
                <span className="quote-avatar">{t.initials}</span>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
