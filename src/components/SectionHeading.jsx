import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { Arrow } from './Icons'

export default function SectionHeading({ eyebrow, title, text, action, actionTo = '/properties', dark = false }) {
  return (
    <div className={`section-head ${dark ? 'is-dark' : ''}`}>
      <Reveal>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="h2">{title}</h2>
        {text && <p className="section-text">{text}</p>}
      </Reveal>
      {action && (
        <Reveal delay={120}>
          <Link to={actionTo} className="link-arrow">
            {action}
            <Arrow size={16} />
          </Link>
        </Reveal>
      )}
    </div>
  )
}
