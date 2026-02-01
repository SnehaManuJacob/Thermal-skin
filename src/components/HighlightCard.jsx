export default function HighlightCard({ type, src, title, text }) {
  return (
    <div className="highlight-card">
      <div className="highlight-media">
        {type === 'video' ? (
          <video
            src={src}
            autoPlay
            muted
            loop
            playsInline
            className="highlight-video"
            aria-label={title}
          />
        ) : (
          <img 
            src={src} 
            alt={title}
            className="highlight-image"
          />
        )}
      </div>

      <div className="highlight-overlay">
        <h3 className="highlight-card-title">{title}</h3>
        <p className="highlight-card-text">{text}</p>
      </div>
    </div>
  )
}



