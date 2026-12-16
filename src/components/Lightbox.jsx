import { useEffect } from 'react'
import { Chevron, Close } from './Icons'
import { img } from '../lib/format'

export default function Lightbox({ images, index, onClose, onChange }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onChange((index + 1) % images.length)
      if (e.key === 'ArrowRight') onChange((index - 1 + images.length) % images.length)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, images.length, onClose, onChange])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="صور العقار" onClick={onClose}>
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="اقفل">
        <Close size={24} />
      </button>
      <button
        type="button"
        className="lightbox-nav is-prev"
        aria-label="الصورة السابقة"
        onClick={(e) => {
          e.stopPropagation()
          onChange((index + 1) % images.length)
        }}
      >
        <Chevron size={26} dir="right" />
      </button>
      <img
        src={img(images[index])}
        alt={`صورة ${index + 1} من ${images.length}`}
        onClick={(e) => e.stopPropagation()}
      />
      <button
        type="button"
        className="lightbox-nav is-next"
        aria-label="الصورة التالية"
        onClick={(e) => {
          e.stopPropagation()
          onChange((index - 1 + images.length) % images.length)
        }}
      >
        <Chevron size={26} />
      </button>
      <span className="lightbox-count">
        {index + 1} / {images.length}
      </span>
    </div>
  )
}
