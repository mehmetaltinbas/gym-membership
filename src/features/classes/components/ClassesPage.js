import { CalendarPlus, CalendarDays } from 'lucide-react'
import { PageHeader } from '../../../shared/components/PageHeader.js'
import { Button } from '../../../shared/components/Button.js'
import { useGymData } from '../../../shared/hooks/use-gym-data.hook.js'
import { useClassFilters } from '../hooks/use-class-filters.hook.js'
import { WEEKDAYS } from '../constants/weekdays.constant.js'
import { ClassCard } from './ClassCard.js'

/* Class schedule page — weekly timetable shown as cards. */
export function ClassesPage() {
  const { classes, trainers } = useGymData()
  const { day, setDay, filtered } = useClassFilters(classes)
  const trainerOf = (id) => trainers.find((t) => t.id === id)

  return (
    <div className="p-5 sm:p-7">
      <PageHeader
        title="Class Schedule"
        subtitle="Browse the weekly timetable and reserve a spot for a member."
      >
        <Button to="/classes/book">
          <CalendarPlus size={17} /> Book a Class
        </Button>
      </PageHeader>

      <div className="mb-5 flex items-center gap-3">
        <CalendarDays size={18} className="text-muted" />
        <select
          className="h-10 rounded-lg border border-line bg-surface px-3 text-sm text-ink"
          value={day}
          onChange={(e) => setDay(e.target.value)}
        >
          <option value="All">Every day</option>
          {WEEKDAYS.map((d) => <option key={d}>{d}</option>)}
        </select>
        <span className="text-sm text-muted">
          {filtered.length} class{filtered.length !== 1 ? 'es' : ''}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((gymClass) => (
          <ClassCard
            key={gymClass.id}
            gymClass={gymClass}
            trainer={trainerOf(gymClass.trainerId)}
          />
        ))}
      </div>
    </div>
  )
}
