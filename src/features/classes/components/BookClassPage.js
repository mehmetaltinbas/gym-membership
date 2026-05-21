import { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { CalendarPlus, AlertCircle, ArrowLeft } from 'lucide-react'
import { PageHeader } from '../../../shared/components/PageHeader.js'
import { Button } from '../../../shared/components/Button.js'
import { TextField } from '../../../shared/components/TextField.js'
import { SelectField } from '../../../shared/components/SelectField.js'
import { useGymData } from '../../../shared/hooks/use-gym-data.hook.js'
import { ClassSummaryCard } from './ClassSummaryCard.js'
import { BookingConfirmation } from './BookingConfirmation.js'

const today = () => new Date().toISOString().slice(0, 10)

/* Form page to reserve a class spot for a member. */
export function BookClassPage() {
  const location = useLocation()
  const { members, classes, trainers, bookClass } = useGymData()
  const preset = location.state?.classId

  const [form, setForm] = useState({
    memberId: '',
    classId: preset ? String(preset) : '',
    date: today(),
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [confirmed, setConfirmed] = useState(null)

  const update = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value })
    setErrors({ ...errors, [key]: undefined })
    setFormError('')
  }

  const trainerOf = (id) => trainers.find((t) => t.id === id)
  const selectedClass = classes.find((c) => c.id === Number(form.classId))
  const selectedMember = members.find((m) => m.id === Number(form.memberId))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const next = {}
    if (!form.memberId) next.memberId = 'Select a member.'
    if (!form.classId) next.classId = 'Select a class.'
    if (!form.date) next.date = 'Choose a date.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const result = await bookClass({ memberId: form.memberId, classId: form.classId })
    if (!result.ok) {
      setFormError(result.error)
      return
    }
    setConfirmed({ member: selectedMember, gymClass: selectedClass, date: form.date })
  }

  if (confirmed) {
    return (
      <div className="p-5 sm:p-7">
        <PageHeader title="Booking Confirmed" />
        <BookingConfirmation
          member={confirmed.member}
          gymClass={confirmed.gymClass}
          trainer={trainerOf(confirmed.gymClass.trainerId)}
          date={confirmed.date}
          onBookAnother={() => {
            setConfirmed(null)
            setForm({ memberId: '', classId: '', date: today(), notes: '' })
          }}
        />
      </div>
    )
  }

  return (
    <div className="p-5 sm:p-7">
      <Link
        to="/classes"
        className="mb-3 inline-flex items-center gap-1 text-sm text-muted hover:text-ink"
      >
        <ArrowLeft size={15} /> Back to Classes
      </Link>
      <PageHeader
        title="Book a Class"
        subtitle="Reserve a spot in a scheduled class for a gym member."
      />

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-line bg-surface p-5 lg:col-span-2">
            <h3 className="mb-4 font-bold text-ink">Booking Details</h3>

            {formError && (
              <div className="mb-4 flex items-center gap-2 rounded-lg bg-claret-soft px-3 py-2.5 text-sm font-medium text-claret">
                <AlertCircle size={16} />
                {formError}
              </div>
            )}

            <SelectField
              label="Member" required value={form.memberId}
              onChange={update('memberId')} error={errors.memberId} className="mb-4"
            >
              <option value="">Select a member…</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.firstName} {m.lastName} — {m.email}
                </option>
              ))}
            </SelectField>

            <SelectField
              label="Class" required value={form.classId}
              onChange={update('classId')} error={errors.classId} className="mb-4"
            >
              <option value="">Select a class…</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id} disabled={c.booked >= c.capacity}>
                  {c.name} — {c.day} {c.time}{c.booked >= c.capacity ? ' (full)' : ''}
                </option>
              ))}
            </SelectField>

            <TextField
              label="Attendance date" required type="date" value={form.date}
              onChange={update('date')} error={errors.date} className="mb-4"
            />

            <div className="mb-4">
              <label htmlFor="notes" className="mb-1.5 block text-sm font-semibold text-ink">
                Notes
              </label>
              <textarea
                id="notes" value={form.notes} onChange={update('notes')}
                placeholder="Optional note for the trainer"
                className="min-h-[80px] w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-gray-400"
              />
            </div>

            <div className="flex justify-end gap-2 border-t border-line pt-4">
              <Button to="/classes" variant="ghost">Cancel</Button>
              <Button type="submit">
                <CalendarPlus size={16} /> Confirm Booking
              </Button>
            </div>
          </div>

          <ClassSummaryCard
            gymClass={selectedClass}
            trainer={selectedClass ? trainerOf(selectedClass.trainerId) : null}
          />
        </div>
      </form>
    </div>
  )
}
