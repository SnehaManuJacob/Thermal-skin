import HighlightCard from './HighlightCard'
import img1 from '../assets/images/ventillation.mp4'
import img2 from '../assets/images/Glass.png'
import img3 from '../assets/images/BIO-PP.png'
import '../styles/highlights.css'

export default function Highlights() {
  const highlights = [
    {
      type: 'video',
      src: img1,
      title: 'Passive Ventilation',
      text: 'Heat rises. We let it leave.'
    },
    {
      type: 'image',
      src: img3,
      title: 'Low-VOC Materials',
      text: 'Fewer emissions, even under heat.'
    },
    {
      type: 'image',
      src: img2,
      title: 'IR-Rejecting Glass',
      text: 'Blocks heat without darkening space.'
    }
  ]

  return (
    <section className="highlights-section">
      <div className="highlights-container">

        <h2 className="highlights-title">Get the highlights.</h2>

        <div className="highlights-track">
          {highlights.map((highlight, index) => (
            <HighlightCard
              key={index}
              type={highlight.type}
              src={highlight.src}
              title={highlight.title}
              text={highlight.text}
            />
          ))}
        </div>
      </div>
    </section>
  )
}