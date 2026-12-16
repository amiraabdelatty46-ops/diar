import Reveal from './Reveal'
import { Cube, Shield, Tag, User } from './Icons'
import { img } from '../lib/format'

const points = [
  {
    icon: Shield,
    title: 'بنراجع الأوراق قبل العرض',
    text: 'كل عقار بنشوف رخصته وملكيته قبل ما يظهر على الموقع، عشان تتفق على حاجة سليمة من الأول.',
  },
  {
    icon: Cube,
    title: 'جولات وصور حقيقية',
    text: 'صور للعقار نفسه مش صور عامة، وجولة بتشوف منها كل ركن قبل ما تتحرك من مكانك.',
  },
  {
    icon: User,
    title: 'مستشار واحد معاك',
    text: 'شخص واحد مسؤول عن ملفك من أول مكالمة لحد التسليم، مش فريق بيتبدّل كل مرة.',
  },
  {
    icon: Tag,
    title: 'تقييم سعر مجاني',
    text: 'بنقولك السعر العادل للعقار قبل ما تدفع، ولو السعر مبالغ فيه بنقولك بصراحة.',
  },
]

export default function WhyUs() {
  return (
    <section className="section why" id="why">
      <div className="container why-grid">
        <div className="why-media">
          <Reveal className="why-photo is-main">
            <img src={img('keys.jpg')} alt="تسليم مفاتيح العقار" loading="lazy" />
          </Reveal>
          <Reveal className="why-photo is-small" delay={180}>
            <img src={img('interior-2.jpg')} alt="تشطيب داخلي حديث" loading="lazy" />
          </Reveal>
          <span className="why-frame" aria-hidden="true" />
          <Reveal className="why-tag" delay={300}>
            <strong>98%</strong>
            <span>من عملائنا رشّحونا لحد تاني</span>
          </Reveal>
        </div>

        <div className="why-copy">
          <Reveal>
            <span className="eyebrow">ليه دِيار</span>
            <h2 className="h2">
              بنشتغل بطريقة مختلفة
              <br />
              عن أي مكتب عقارات.
            </h2>
            <p className="section-text">
              السوق مليان عروض، والمشكلة مش إنك تلاقي عقار — المشكلة إنك تلاقي واحد تستحق تدفع فيه.
            </p>
          </Reveal>

          <ul className="why-list">
            {points.map((p, i) => {
              const Icon = p.icon
              return (
                <Reveal as="li" key={p.title} delay={100 + i * 80}>
                  <span className="why-icon">
                    <Icon size={21} />
                  </span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
