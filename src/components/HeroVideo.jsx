import '../styles/hero.css'
import heroVideo from '../assets/videos/hero-2.mp4'
import logo from '../assets/images/Logo_Typeface.svg'
import secondaryImage from '../assets/images/Logo_logo.svg' // placeholder

export default function HeroVideo() {
  return (
    <section className="hero">
      {/* Top row */}
      <div className="hero-top">
        <img
          src={logo}
          alt="Thermal Skin"
          className="hero-logo-left"
        />

        <img
          src={secondaryImage}
          alt="Secondary visual"
          className="hero-logo-right"
        />
      </div>

      {/* Spacing */}
      <div className="hero-spacing" />

      {/* Video */}
      <video
        className="hero-video"
        src={heroVideo}
        autoPlay
        muted
        playsInline
        onEnded={(e) => e.target.pause()}
      />
    </section>
  )
}
