import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Heart, Phone, Close } from './Icons'
import { useFavorites } from '../lib/favorites'

const links = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/properties', label: 'العقارات' },
  { to: '/#hoods', label: 'المناطق' },
  { to: '/#why', label: 'عن دِيار' },
  { to: '/#contact', label: 'تواصل' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { count } = useFavorites()
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || !isHome

  return (
    <header className={`site-header ${solid ? 'is-solid' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="دِيار — الصفحة الرئيسية">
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

        <nav className="nav" aria-label="التنقل الرئيسي">
          {links.map((l) =>
            l.to.startsWith('/#') ? (
              <Link key={l.to} to={l.to} className="nav-link">
                {l.label}
              </Link>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {l.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="header-actions">
          <Link to="/favorites" className="icon-btn" aria-label={`المفضلة (${count})`}>
            <Heart size={20} />
            {count > 0 && <span className="badge">{count}</span>}
          </Link>
          <a className="header-phone" href="tel:+201001234567">
            <Phone size={16} />
            <span>0100 123 4567</span>
          </a>
          <Link to="/#contact" className="btn btn-gold btn-sm header-cta">
            احجز معاينة
          </Link>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'اقفل القائمة' : 'افتح القائمة'}
          >
            {open ? <Close size={22} /> : <span className="burger"><i /><i /><i /></span>}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`}>
        <nav aria-label="قائمة الموبايل">
          {links.map((l, i) =>
            l.to.startsWith('/#') ? (
              <Link key={l.to} to={l.to} style={{ transitionDelay: `${i * 60}ms` }}>
                {l.label}
              </Link>
            ) : (
              <NavLink key={l.to} to={l.to} end={l.end} style={{ transitionDelay: `${i * 60}ms` }}>
                {l.label}
              </NavLink>
            ),
          )}
          <Link to="/favorites" style={{ transitionDelay: '300ms' }}>
            المفضلة {count > 0 ? `(${count})` : ''}
          </Link>
          <a href="tel:+201001234567" className="mobile-phone" style={{ transitionDelay: '360ms' }}>
            <Phone size={18} /> 0100 123 4567
          </a>
        </nav>
      </div>
    </header>
  )
}
