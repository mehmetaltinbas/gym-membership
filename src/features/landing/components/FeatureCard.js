/* A single feature highlight tile on the landing page. */
export function FeatureCard({ icon: Icon, title, text }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-gray-100 text-ink">
        <Icon size={22} />
      </span>
      <h3 className="mt-4 font-bold text-ink">{title}</h3>
      <p className="mt-1 text-sm text-muted">{text}</p>
    </div>
  )
}
