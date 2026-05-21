import { UserPlus, CalendarCheck } from 'lucide-react'
import { formatDate } from '../../../shared/utils/format-date.util.js'

const ICONS = { member: UserPlus, booking: CalendarCheck }

/* List of the most recent member and booking events. */
export function RecentActivityList({ items }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <h3 className="font-bold text-ink">Recent Activity</h3>
      <p className="text-sm text-muted">Latest member and class events</p>
      <div className="mt-3 divide-y divide-line">
        {items.map((item, i) => {
          const Icon = ICONS[item.kind]
          return (
            <div key={i} className="flex items-center gap-3 py-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gray-100 text-ink">
                <Icon size={15} />
              </span>
              <span className="flex-1 text-sm text-ink">{item.text}</span>
              <span className="whitespace-nowrap text-xs text-muted">{formatDate(item.date)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
