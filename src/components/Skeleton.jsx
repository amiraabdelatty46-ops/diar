export default function SkeletonCard() {
  return (
    <div className="card sk-card" aria-hidden="true">
      <div className="sk sk-media" />
      <div className="card-body">
        <div className="sk sk-line" style={{ width: '45%', height: 18 }} />
        <div className="sk sk-line" style={{ width: '80%' }} />
        <div className="sk sk-line" style={{ width: '60%' }} />
        <div className="sk sk-line" style={{ width: '70%', marginTop: 14 }} />
      </div>
    </div>
  )
}
