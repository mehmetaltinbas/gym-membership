import { CheckCircle2 } from 'lucide-react'
import { Button } from '../../../shared/components/Button.js'
import { formatDate } from '../../../shared/utils/format-date.util.js'

/* Success screen shown after a class booking is confirmed. */
export function BookingConfirmation({ member, gymClass, trainer, date, onBookAnother }) {
  const rows = [
    ['Member', `${member.firstName} ${member.lastName}`],
    ['Class', gymClass.name],
    ['Trainer', trainer?.name || '—'],
    ['Schedule', `${gymClass.day}, ${gymClass.time}`],
    ['Date', formatDate(date)],
  ]

  return (
    <div className="mx-auto max-w-lg rounded-xl border border-line bg-surface p-6 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-claret-soft text-claret">
        <CheckCircle2 size={28} />
      </span>
      <h3 className="mt-4 text-lg font-bold text-ink">Spot reserved successfully</h3>
      <p className="mt-1 text-sm text-muted">
        {member.firstName} {member.lastName} is booked into {gymClass.name}.
      </p>

      <div className="mt-5 divide-y divide-line text-left">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between py-2 text-sm">
            <span className="text-muted">{label}</span>
            <span className="font-semibold text-ink">{value}</span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex justify-center gap-2">
        <Button to="/classes" variant="secondary">Back to Classes</Button>
        <Button onClick={onBookAnother}>Book Another</Button>
      </div>
    </div>
  )
}
