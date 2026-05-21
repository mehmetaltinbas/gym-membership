import { Check } from 'lucide-react'
import { Button } from '../../../shared/components/Button.js'
import { Badge } from '../../../shared/components/Badge.js'

/* A single membership plan tile on the landing page. */
export function PlanCard({ plan, featured = false }) {
  return (
    <div
      className={
        'relative flex flex-col rounded-xl border bg-surface p-6 ' +
        (featured ? 'border-claret ring-1 ring-claret' : 'border-line')
      }
    >
      {featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-claret px-3 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
          Most popular
        </span>
      )}
      <h3 className="text-lg font-bold text-ink">{plan.name}</h3>
      <p className="mt-0.5 text-sm text-muted">{plan.tagline}</p>
      <div className="mt-3">
        <Badge variant={featured ? 'claret' : 'muted'}>{plan.durationMonths}-month term</Badge>
      </div>
      <ul className="mt-5 space-y-2.5">
        {plan.perks.map((perk) => (
          <li key={perk} className="flex gap-2 text-sm text-gray-600">
            <Check size={16} className="mt-0.5 shrink-0 text-claret" />
            {perk}
          </li>
        ))}
      </ul>
      <Button
        to="/register"
        variant={featured ? 'primary' : 'secondary'}
        className="mt-6 w-full"
      >
        Choose {plan.name}
      </Button>
    </div>
  )
}
