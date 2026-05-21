import { LANDING_FEATURES } from '../constants/landing-features.constant.js'
import { FeatureCard } from './FeatureCard.js'

/* Landing-page section presenting the product features. */
export function FeaturesSection() {
  return (
    <section id="features" className="bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-claret">
            Why this system
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
            Everything the front desk needs
          </h2>
          <p className="mt-2 text-muted">
            A focused toolset that replaces paperwork and disconnected spreadsheets.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LANDING_FEATURES.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              text={feature.text}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
