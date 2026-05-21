import { Clock, MapPin, Users, CalendarPlus } from 'lucide-react'
import { classFill } from '../../../shared/utils/class-fill.util.js'

/* Live summary of the class chosen in the booking form. */
export function ClassSummaryCard({ gymClass, trainer }) {
  if (!gymClass) {
    return (
      <div className="self-start rounded-xl border border-line bg-surface p-5">
        <h3 className="font-bold text-ink">Class Summary</h3>
        <div className="flex flex-col items-center py-8 text-center">
          <CalendarPlus size={34} className="text-gray-300" />
          <p className="mt-2 text-sm text-muted">Select a class to see its details.</p>
        </div>
      </div>
    )
  }

  const { pct, spots } = classFill(gymClass.booked, gymClass.capacity)

  return (
    <div className="self-start rounded-xl border border-line bg-surface p-5">
      <h3 className="font-bold text-ink">Class Summary</h3>
      <p className="mt-3 text-lg font-bold text-ink">{gymClass.name}</p>
      <p className="text-xs text-muted">with {trainer?.name}</p>

      <div className="mt-3 space-y-1.5 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Clock size={15} className="text-claret" /> {gymClass.day}, {gymClass.time}
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={15} className="text-claret" /> {gymClass.room}
        </div>
        <div className="flex items-center gap-2">
          <Users size={15} className="text-claret" /> {gymClass.booked} / {gymClass.capacity} booked
        </div>
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-200">
        <div className="h-full rounded-full bg-claret" style={{ width: pct + '%' }} />
      </div>
      <p className="mt-2 text-xs text-muted">{spots} spot(s) currently available.</p>
    </div>
  )
}
