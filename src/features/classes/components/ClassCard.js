import { Clock, MapPin, Users } from 'lucide-react'
import { Badge } from '../../../shared/components/Badge.js'
import { Button } from '../../../shared/components/Button.js'
import { classFill } from '../../../shared/utils/class-fill.util.js'

/* A single class tile on the schedule page. */
export function ClassCard({ gymClass, trainer }) {
  const { pct, spots, full } = classFill(gymClass.booked, gymClass.capacity)

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between bg-gray-900 px-4 py-3 text-white">
        <span className="text-sm font-bold">{gymClass.day}</span>
        <span className="text-xs text-gray-400">{gymClass.time}</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-bold text-ink">{gymClass.name}</h3>
        <p className="text-xs text-muted">
          with {trainer?.name} · {trainer?.specialty}
        </p>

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

        <div className="mt-4 flex items-center justify-between">
          {full ? (
            <Badge variant="claret">Fully booked</Badge>
          ) : (
            <Badge variant="muted">{spots} spot{spots !== 1 ? 's' : ''} left</Badge>
          )}
          {full ? (
            <Button variant="secondary" size="sm" disabled>Book</Button>
          ) : (
            <Button
              to="/classes/book"
              state={{ classId: gymClass.id }}
              size="sm"
              data-testid="book-class"
            >
              Book
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}
