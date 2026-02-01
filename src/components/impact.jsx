import '../styles/impact.css'

export default function Impact() {
  return (
    <section className="problem-section">
      {/* Eyebrow / kicker */}
      <span className="problem-eyebrow">
        The impact we create
      </span>

      {/* Main headline */}
      <h2 className="problem-heading">
        Environmental impact, built in.
      </h2>

      {/* Description */}
      <p className="problem-description">
        Thermal Skin reduces environmental harm not through add-ons or offsets, but through restraint. By lowering material emissions, minimizing active energy use, and extending the lifespan of interior systems, it reduces waste, energy demand, and long-term environmental load — simply by working as intended.{" "}
        <span className="tooltip">
          VOCs
          <span className="tooltip-text">
            Volatile Organic Compounds are chemicals emitted from paints,
            plastics, adhesives, foams, and finishes when exposed to heat.
          </span>
        </span>
        . Prolonged exposure has been linked to headaches, respiratory irritation,
        dizziness, long-term organ damage, and increased risk of chronic illness.
        In confined environments, these compounds accumulate silently, turning
        comfort into a hidden health risk.
      </p>
    </section>
  )
}

