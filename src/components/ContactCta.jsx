import Reveal from './Reveal'
import LeadForm from './LeadForm'
import { Mail, Phone, WhatsApp } from './Icons'
import { img } from '../lib/format'

export default function ContactCta() {
  return (
    <section className="cta" id="contact">
      <div className="cta-bg" style={{ backgroundImage: `url(${img('villa-pool.jpg')})` }} aria-hidden="true" />
      <div className="cta-shade" aria-hidden="true" />
      <div className="container cta-grid">
        <Reveal className="cta-copy">
          <span className="eyebrow is-gold">خطوة واحدة</span>
          <h2 className="h2">خلّي مستشار عقاري يكلّمك.</h2>
          <p className="section-text">
            قول لنا اسمك ورقمك، وهنكلّمك في نفس اليوم نعرف إيه اللي بتدور عليه بالظبط — من غير أي التزام.
          </p>
          <ul className="cta-contact">
            <li>
              <a href="tel:+201001234567">
                <Phone size={17} /> 0100 123 4567
              </a>
            </li>
            <li>
              <a href="mailto:hello@diar.example">
                <Mail size={17} /> hello@diar.example
              </a>
            </li>
            <li>
              <span>
                <WhatsApp size={17} /> من 9 صباحًا لـ 9 مساءً، طول الأسبوع
              </span>
            </li>
          </ul>
        </Reveal>

        <Reveal className="cta-card" delay={150}>
          <h3>اطلب مكالمة</h3>
          <LeadForm />
        </Reveal>
      </div>
    </section>
  )
}
