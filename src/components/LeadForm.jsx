import { useState } from 'react'
import { Check, WhatsApp } from './Icons'

export default function LeadForm({ dark = false, compact = false }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const digits = phone.replace(/\D/g, '')
    if (name.trim().length < 3) {
      setError('اكتب اسمك الأول والأخير.')
      return
    }
    if (digits.length < 10) {
      setError('رقم الموبايل مش مكتمل.')
      return
    }
    setError('')
    setSent(true)
    setName('')
    setPhone('')
    window.setTimeout(() => setSent(false), 6000)
  }

  return (
    <form className={`lead-form ${dark ? 'is-dark' : ''} ${compact ? 'is-compact' : ''}`} onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="lead-name">الاسم</label>
        <input
          id="lead-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="مثال: أحمد مصطفى"
          autoComplete="name"
        />
      </div>
      <div className="field">
        <label htmlFor="lead-phone">رقم الموبايل</label>
        <input
          id="lead-phone"
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="01xxxxxxxxx"
          autoComplete="tel"
          dir="ltr"
        />
      </div>
      <button type="submit" className="btn btn-gold">
        <WhatsApp size={17} />
        كلّمني مستشار
      </button>
      {error && <p className="form-error">{error}</p>}
      <p className={`form-success ${sent ? 'is-visible' : ''}`} role="status">
        <Check size={16} /> وصلنا طلبك، هنكلمك خلال ساعة.
      </p>
      <p className="form-hint">نموذج تجريبي للعرض — مش بيبعت بيانات لأي مكان.</p>
    </form>
  )
}
