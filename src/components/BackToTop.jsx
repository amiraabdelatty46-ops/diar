import { useEffect, useState } from 'react'
import { Chevron } from './Icons'

export default function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      className={`to-top ${show ? 'is-visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="ارجع لفوق"
    >
      <span style={{ transform: 'rotate(90deg)', display: 'flex' }}>
        <Chevron size={20} />
      </span>
    </button>
  )
}
