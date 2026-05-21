import { useGymData } from '../../../shared/hooks/use-gym-data.hook.js'
import { PlanCard } from './PlanCard.js'

/* Landing-page section presenting the membership plans. */
export function PlansSection() {
  const { plans } = useGymData()

  return (
    <section id="plans" className="border-b border-line bg-canvas">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-claret">
            Membership Plans
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
            One membership for every kind of member
          </h2>
          <p className="mt-2 text-muted">
            Staff can assign any plan when registering a member.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} featured={plan.name === 'Standard'} />
          ))}
        </div>
      </div>
    </section>
  )
}
