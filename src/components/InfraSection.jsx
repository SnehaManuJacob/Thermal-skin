import { useEffect, useRef } from 'react'
import '../styles/InfraSection.css'
import windshieldImg from '../assets/images/car.png' // placeholder

export default function InfraSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll('.infra-card')

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('visible')
            }, index * 180)
          })
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="infra-section" ref={sectionRef}>
      <span className="infra-eyebrow">low intensity infrared reflective layer</span>

      <h2 className="infra-heading">
        Glass that decides how heat behaves.
      </h2>

      <div className="infra-row">
        {/* LEFT CARD */}
        <div className="infra-card">
          <h3>Side windows</h3>
          <p>
            Upper side glass acts as a heat collector in parked conditions.
            It traps radiant heat and determines how hot the cabin air volume becomes.
          </p>

          <p className="infra-muted">
            Moderates heat gain.  
            Reduces side-wall radiation.  
            Lowers overall cabin temperature.
          </p>
        </div>

        {/* MIDDLE CARD */}
        <div className="infra-card infra-card-primary">
          <img
            src={windshieldImg}
            alt="Windshield heat impact"
            className="infra-image"
          />

          <h3>The windshield</h3>
          <p>
            The windshield receives the highest solar load when parked.
            Its steep angle directs heat straight onto the dashboard —
            the largest source of interior heat and VOC emissions.
          </p>

          <p className="infra-muted">
            Reduces heat entry at high sun angles.  
            Maintains full visibility and safety.  
            Slows dashboard heat buildup.
          </p>
        </div>

        {/* RIGHT CARD */}
        <div className="infra-card">
          <h3>Roof & panoramic glass</h3>
          <p>
            Heat rises. Roof glass becomes the thermal ceiling.
            Panoramic roofs dramatically amplify heat accumulation.
          </p>

          <p className="infra-muted">
            Limits heat from above.  
            Prevents heat pooling.  
            Enables upward heat escape.
          </p>
        </div>
      </div>
    </section>
  )
}
