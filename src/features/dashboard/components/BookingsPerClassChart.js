import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts'
import { CHART_COLORS } from '../../../shared/constants/chart-colors.constant.js'

/* Horizontal bar chart of booked spots per scheduled class. */
export function BookingsPerClassChart({ data }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <h3 className="font-bold text-ink">Bookings per Class</h3>
      <p className="text-sm text-muted">Reserved spots across the weekly schedule</p>
      <div className="mt-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, bottom: 0, left: 8 }}>
            <CartesianGrid horizontal={false} stroke={CHART_COLORS.grid} />
            <XAxis type="number" tickLine={false} axisLine={false} fontSize={12} stroke={CHART_COLORS.axis} />
            <YAxis
              type="category" dataKey="name" tickLine={false} axisLine={false}
              fontSize={11} stroke={CHART_COLORS.axis} width={124}
            />
            <Tooltip cursor={{ fill: '#f4f4f5' }} />
            <Bar
              dataKey="bookings" name="Bookings" fill={CHART_COLORS.claret}
              radius={[0, 4, 4, 0]} barSize={16} isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
