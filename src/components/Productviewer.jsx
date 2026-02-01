import { useState } from 'react'
import img1 from '../assets/images/RECYLED-TPP.png'
import img2 from '../assets/images/add.png'
import img3 from '../assets/images/TPO.png'
import img4 from '../assets/images/PAINT.png'
import '../styles/productViewer.css'

export default function ProductViewer() {
  const [activeFeature, setActiveFeature] = useState(0)

  const features = [
    {
      id: 'low-voc-paint',
      label: 'Dashboard',
      title: 'Dashboard',
      description:
        'Switching to recycled and bio-based polypropylene. Reduces heat-driven off-gassing from the largest interior surface while maintaining durability, texture, and form stability.',
      image: img1
    },
    {
      id: 'eco-insulation',
      label: 'Adhesives',
      title: 'Adhesives',
      description:
        'Replacing solvent-based glues with water- and starch-based adhesives. Cuts volatile emissions at bonding points without compromising structural integrity.',
      image: img2
    },
    {
      id: 'natural-sealants',
      label: 'Plastics (Seats/Trim)',
      title: 'Plastics (Seats/Trim)',
      description:
        'Moving from PVC and ABS to TPO and low-VOC engineered plastics. Lowers long-term chemical release while improving thermal stability in high-heat conditions.',
      image: img3
    },
    {
      id: 'bamboo-flooring',
      label: 'Paints/Coatings',
      title: 'Paints/Coatings',
      description:
        'Using waterborne polyurethane and low-emission surface coatings. Minimizes chemical release under heat while preserving finish quality and wear resistance.',
      image: img4
    }
  ]

  return (
    <section className="product-viewer-section">
      <div className="product-viewer-container">
        <span className="problem-eyebrow">Material Modidications</span>
        <h2 className="product-viewer-heading">
          Our Affordable Low VOC Materials
        </h2>

        <div className="product-viewer-content">
          {/* LEFT SIDE */}
          <div className="feature-controls">
            {/* Up Arrow */}
            <div className="feature-nav-arrows">
              <button
                className="nav-arrow"
                onClick={() =>
                  setActiveFeature((prev) => Math.max(0, prev - 1))
                }
                disabled={activeFeature === 0}
                aria-label="Previous feature"
              >
                ▲
              </button>
            </div>

            {/* Feature Pills */}
            <div className="feature-buttons">
              {features.map((feature, index) => {
                const isActive = activeFeature === index

                return (
                  <div
                    key={feature.id}
                    className={`feature-pill ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveFeature(index)}
                  >
                    <div className="feature-pill-header">
                      <span className="feature-pill-icon">
                        {isActive ? '●' : '+'}
                      </span>
                      <span className="feature-pill-label">
                        {feature.label}
                      </span>
                    </div>

                    <div className="feature-pill-body">
                      <p>{feature.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Down Arrow */}
            <div className="feature-nav-arrows">
              <button
                className="nav-arrow"
                onClick={() =>
                  setActiveFeature((prev) =>
                    Math.min(features.length - 1, prev + 1)
                  )
                }
                disabled={activeFeature === features.length - 1}
                aria-label="Next feature"
              >
                ▼
              </button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="feature-display">
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className={`feature-content ${
                  activeFeature === index ? 'active' : ''
                }`}
              >
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="feature-image"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
