import { Link } from 'react-router-dom'
import { CITIES } from '../data/properties'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand is-footer">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="34" height="34">
                <path d="M8 32V14l12-7 12 7v18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M16 32V21h8v11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="brand-text">
              <strong>دِيار</strong>
              <em>DIYAR · ESTATES</em>
            </span>
          </Link>
          <p>
            مكتب عقارات بيراجع كل عقار قبل ما يعرضه، وبيختار لك اللي يستحق وقتك — في القاهرة والساحل.
          </p>
          <div className="footer-social">
            <a href="tel:+201001234567">0100 123 4567</a>
            <a href="mailto:hello@diar.example">hello@diar.example</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>الموقع</h4>
          <ul>
            <li>
              <Link to="/">الرئيسية</Link>
            </li>
            <li>
              <Link to="/properties">كل العقارات</Link>
            </li>
            <li>
              <Link to="/properties?purpose=rent">عقارات للإيجار</Link>
            </li>
            <li>
              <Link to="/favorites">المفضلة</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>مناطق</h4>
          <ul>
            {CITIES.slice(0, 5).map((c) => (
              <li key={c}>
                <Link to={`/properties?city=${encodeURIComponent(c)}`}>{c}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>تواصل</h4>
          <ul>
            <li>
              <a href="tel:+201001234567">0100 123 4567</a>
            </li>
            <li>
              <a href="mailto:hello@diar.example">hello@diar.example</a>
            </li>
            <li>القاهرة الجديدة، التجمع الخامس</li>
            <li>من 9 ص لـ 9 م — طول الأسبوع</li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} دِيار للعقارات. كل الحقوق محفوظة.</p>
        <p className="footer-note">موقع تجريبي (بورتفوليو) — العقارات والأسعار والأرقام للعرض فقط.</p>
        <p className="footer-credit">
          تصميم وتطوير:{' '}
          <a href="https://github.com/amiraabdelatty46-ops" target="_blank" rel="noreferrer">
            أميرة عبدالعاطي
          </a>
        </p>
      </div>
    </footer>
  )
}
