import { Check } from 'lucide-react'
import { Badge } from '../../../shared/components/Badge.js'

/* Live summary of the membership plan chosen in the member form. */
export function PlanSummaryCard({ plan }) {
  if (!plan) return null

  return (
    <div className="self-start rounded-xl border border-line bg-surface p-5">
      <h3 className="font-bold text-ink">Selected Plan</h3>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-lg font-bold text-ink">{plan.name}</span>
        <Badge variant="claret">{plan.durationMonths}-month term</Badge>
      </div>
      <p className="mt-1 text-sm text-muted">{plan.tagline}</p>
      <ul className="mt-4 space-y-2">
        {plan.perks.map((perk) => (
          <li key={perk} className="flex gap-2 text-sm text-gray-600">
            <Check size={16} className="mt-0.5 shrink-0 text-claret" />
            {perk}
          </li>
        ))}
      </ul>
    </div>
  )
}
