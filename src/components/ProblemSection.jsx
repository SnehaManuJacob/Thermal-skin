import '../styles/ProblemSection.css'

export default function ProblemSection() {
  return (
    <section className="problem-section">
      {/* Eyebrow / kicker */}
      <span className="problem-eyebrow">
        Problem We Are Solving
      </span>

      {/* Main headline */}
      <h2 className="problem-heading">
        The invisible cost of modern interiors.
      </h2>

      {/* Description */}
      <p className="problem-description">
        When enclosed spaces heat up — especially in vehicles and tightly sealed
        interiors — everyday materials begin to release{" "}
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

