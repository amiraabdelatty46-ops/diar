import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <p className="notfound-code">404</p>
        <h1>الصفحة دي مش موجودة</h1>
        <p>يمكن اللينك قديم أو العقار اتشال. ارجع للرئيسية وشوف المتاح.</p>
        <div className="notfound-actions">
          <Link to="/" className="btn btn-gold">
            الرئيسية
          </Link>
          <Link to="/properties" className="btn btn-outline">
            كل العقارات
          </Link>
        </div>
      </div>
    </section>
  )
}
