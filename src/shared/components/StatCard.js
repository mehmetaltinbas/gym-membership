/* KPI tile shown on the dashboard. */
export function StatCard({ icon: Icon, label, value, trend, highlight = false }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <div className="flex items-center justify-between">
        <span
          className={`grid h-11 w-11 place-items-center rounded-lg ${
            highlight ? 'bg-claret-soft text-claret' : 'bg-gray-100 text-ink'
          }`}
        >
          <Icon size={20} />
        </span>
        {trend && <span className="text-xs font-bold text-claret">{trend}</span>}
      </div>
      <div className="mt-3 text-3xl font-extrabold tracking-tight text-ink">{value}</div>
      <div className="text-sm text-muted">{label}</div>
    </div>
  )
}
