import { useEffect, useRef } from 'react'
import '../styles/VentilationSection.css'
import ventilationVideo from '../assets/videos/Thermal-skin-vid-2.mp4' // placeholder

export default function VentilationSection() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      {
        threshold: 0.5, // play when 50% visible
      }
    )

    observer.observe(video)

    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Text section */}
      <section className="problem-section">
        <span className="problem-eyebrow">Our USP</span>

        <h2 className="problem-heading">
          Ventilation that works without being noticed.
        </h2>

        <p className="problem-description">
          Heat rises. Stale air escapes. Fresh air replaces it.
          By designing airflow into the structure itself, Thermal Skin reduces
          heat buildup and limits the concentration of airborne pollutants —
          without fans, noise, or active systems. The result is a space that
          stays more comfortable, more breathable, and naturally balanced over time.
        </p>
      </section>

      {/* Video section */}
      <section className="ventilation-video-section">
        <video
        ref={videoRef}
        className="ventilation-video"
        src={ventilationVideo}
        muted
        playsInline
        loop
        preload="metadata"
      />
      </section>
    </>
  )
}
