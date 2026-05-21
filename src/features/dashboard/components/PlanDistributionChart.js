import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts'
import { CHART_COLORS } from '../../../shared/constants/chart-colors.constant.js'

/* Donut chart showing how members are distributed across plans. */
export function PlanDistributionChart({ data }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <h3 className="font-bold text-ink">Members by Plan</h3>
      <p className="text-sm text-muted">Current plan distribution</p>
      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data} dataKey="value" nameKey="name"
              innerRadius={50} outerRadius={80} paddingAngle={3}
              isAnimationActive={false}
            >
              {data.map((entry, i) => (
                <Cell key={entry.name} fill={CHART_COLORS.series[i % CHART_COLORS.series.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 space-y-1.5">
        {data.map((entry, i) => (
          <div key={entry.name} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-gray-600">
              <span
                className="h-2.5 w-2.5 rounded-sm"
                style={{ background: CHART_COLORS.series[i % CHART_COLORS.series.length] }}
              />
              {entry.name}
            </span>
            <span className="font-semibold text-ink">{entry.value} members</span>
          </div>
        ))}
      </div>
    </div>
  )
}
