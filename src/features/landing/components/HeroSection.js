import { ArrowRight, Users, CalendarCheck, ClipboardList } from 'lucide-react'
import { Button } from '../../../shared/components/Button.js'

const HERO_STATS = [
  { value: '7', label: 'Weekly classes' },
  { value: '4', label: 'Membership plans' },
  { value: '06–23', label: 'Open daily' },
]

const OVERVIEW_ROWS = [
  { icon: Users, label: 'Registered members', sub: 'Across all plans', value: '14' },
  { icon: CalendarCheck, label: 'Classes this week', sub: '7 trainers leading', value: '7' },
  { icon: ClipboardList, label: 'Booked spots', sub: 'Across all classes', value: '99' },
]

/* Landing-page hero: headline, calls to action and an overview card. */
export function HeroSection() {
  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-claret">
            Gym Membership System
          </span>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Run your gym, not your <span className="text-claret">spreadsheets</span>.
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            One clean workspace for your front desk to manage members, class schedules
            and bookings.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/register" size="lg">
              Get started <ArrowRight size={18} />
            </Button>
            <Button to="/login" variant="secondary" size="lg">
              Staff sign in
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-8 border-t border-line pt-6">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-extrabold tracking-tight text-ink">{stat.value}</div>
                <div className="text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Overview card */}
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-xl shadow-gray-200/60">
          <div className="flex items-center justify-between">
            <strong className="text-ink">Membership Overview</strong>
            <span className="rounded-full bg-claret-soft px-2.5 py-0.5 text-xs font-semibold text-claret">
              Live
            </span>
          </div>
          <div className="mt-3 divide-y divide-line">
            {OVERVIEW_ROWS.map((row) => (
              <div key={row.label} className="flex items-center gap-3 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gray-100 text-ink">
                  <row.icon size={18} />
                </span>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-ink">{row.label}</div>
                  <div className="text-xs text-muted">{row.sub}</div>
                </div>
                <strong className="text-ink">{row.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
