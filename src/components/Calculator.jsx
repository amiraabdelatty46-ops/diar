import { useMemo, useState } from 'react'
import Reveal from './Reveal'
import { useSmoothNumber } from '../lib/useInView'
import { Arrow } from './Icons'
import { formatNumber } from '../lib/format'

const clamp = (v, min, max) => Math.min(Math.max(v, min), max)

export default function Calculator() {
  const [price, setPrice] = useState(4500000)
  const [down, setDown] = useState(20)
  const [years, setYears] = useState(10)
  const [rate, setRate] = useState(21)

  const { monthly, principal, total, interest } = useMemo(() => {
    const p = price * (1 - down / 100)
    const r = rate / 100 / 12
    const n = years * 12
    const m = r > 0 ? (p * r) / (1 - Math.pow(1 + r, -n)) : p / n
    const t = m * n
    return { monthly: m, principal: p, total: t, interest: t - p }
  }, [price, down, years, rate])

  const smoothMonthly = useSmoothNumber(monthly)
  const interestShare = total > 0 ? (interest / total) * 100 : 0

  return (
    <section className="section calc" id="calculator">
      <span className="calc-glow" aria-hidden="true" />
      <div className="container calc-grid">
        <div className="calc-copy">
          <Reveal>
            <span className="eyebrow is-gold">حاسبة التمويل</span>
            <h2 className="h2">اعرف قسطك الشهري قبل ما تزور.</h2>
            <p className="section-text">
              حرّك القيم وشوف القسط بيتغير في نفس اللحظة. الأرقام تقديرية للتوضيح، والتمويل الفعلي بيتحدد
              مع البنك.
            </p>
          </Reveal>

          <div className="calc-controls">
            <label className="range-field">
              <span className="range-top">
                <span>سعر العقار</span>
                <strong>{formatNumber(price)} ج.م</strong>
              </span>
              <input
                type="range"
                min="1000000"
                max="20000000"
                step="250000"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                style={{ '--p': `${((price - 1000000) / 19000000) * 100}%` }}
                aria-label="سعر العقار"
              />
            </label>

            <label className="range-field">
              <span className="range-top">
                <span>المقدم</span>
                <strong>
                  {down}% · {formatNumber(Math.round((price * down) / 100))} ج.م
                </strong>
              </span>
              <input
                type="range"
                min="10"
                max="50"
                step="5"
                value={down}
                onChange={(e) => setDown(clamp(Number(e.target.value), 10, 50))}
                style={{ '--p': `${((down - 10) / 40) * 100}%` }}
                aria-label="نسبة المقدم"
              />
            </label>

            <label className="range-field">
              <span className="range-top">
                <span>مدة السداد</span>
                <strong>{years} سنة</strong>
              </span>
              <input
                type="range"
                min="3"
                max="15"
                step="1"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                style={{ '--p': `${((years - 3) / 12) * 100}%` }}
                aria-label="مدة السداد"
              />
            </label>

            <label className="range-field">
              <span className="range-top">
                <span>الفائدة السنوية</span>
                <strong>{rate}%</strong>
              </span>
              <input
                type="range"
                min="10"
                max="30"
                step="0.5"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                style={{ '--p': `${((rate - 10) / 20) * 100}%` }}
                aria-label="نسبة الفائدة"
              />
            </label>
          </div>
        </div>

        <Reveal className="calc-result" delay={150}>
          <p className="calc-result-label">القسط الشهري التقديري</p>
          <p className="calc-monthly">
            {formatNumber(Math.round(smoothMonthly))}
            <span>ج.م</span>
          </p>

          <div className="calc-bar" aria-hidden="true">
            <span className="calc-bar-principal" style={{ width: `${100 - interestShare}%` }} />
            <span className="calc-bar-interest" style={{ width: `${interestShare}%` }} />
          </div>
          <div className="calc-legend">
            <span>
              <i className="is-principal" /> أصل المبلغ {formatNumber(Math.round(principal))}
            </span>
            <span>
              <i className="is-interest" /> فوايد {formatNumber(Math.round(interest))}
            </span>
          </div>

          <dl className="calc-rows">
            <div>
              <dt>إجمالي المدفوع</dt>
              <dd>{formatNumber(Math.round(total))} ج.م</dd>
            </div>
            <div>
              <dt>المقدم</dt>
              <dd>{formatNumber(Math.round((price * down) / 100))} ج.م</dd>
            </div>
            <div>
              <dt>عدد الأقساط</dt>
              <dd>{years * 12} قسط</dd>
            </div>
          </dl>

          <a className="calc-cta" href="#contact">
            اعرف تفاصيل التمويل مع مستشار
            <Arrow size={16} />
          </a>

          <p className="calc-note">أرقام تقديرية للتوضيح فقط — مش عرض تمويل من بنك.</p>
        </Reveal>
      </div>
    </section>
  )
}
