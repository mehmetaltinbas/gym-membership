import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts'
import { CHART_COLORS } from '../../../shared/constants/chart-colors.constant.js'

/* Area chart of total members over the last six months. */
export function MembershipGrowthChart({ data }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <h3 className="font-bold text-ink">Membership Growth</h3>
      <p className="text-sm text-muted">Total members over the last 6 months</p>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 6, right: 8, bottom: 0, left: -18 }}>
            <defs>
              <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.claret} stopOpacity={0.25} />
                <stop offset="100%" stopColor={CHART_COLORS.claret} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={CHART_COLORS.grid} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} stroke={CHART_COLORS.axis} />
            <YAxis tickLine={false} axisLine={false} fontSize={12} stroke={CHART_COLORS.axis} width={40} />
            <Tooltip />
            <Area
              type="monotone" dataKey="members" name="Members"
              stroke={CHART_COLORS.claret} strokeWidth={2.5} fill="url(#growthFill)"
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
