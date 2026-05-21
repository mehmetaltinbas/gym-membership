import { Users, UserCheck, CalendarDays, ClipboardCheck, UserPlus } from 'lucide-react'
import { PageHeader } from '../../../shared/components/PageHeader.js'
import { StatCard } from '../../../shared/components/StatCard.js'
import { Button } from '../../../shared/components/Button.js'
import { useGymData } from '../../../shared/hooks/use-gym-data.hook.js'
import { useDashboardStats } from '../hooks/use-dashboard-stats.hook.js'
import { buildActivityFeed } from '../utils/build-activity-feed.util.js'
import { MembershipGrowthChart } from './MembershipGrowthChart.js'
import { PlanDistributionChart } from './PlanDistributionChart.js'
import { BookingsPerClassChart } from './BookingsPerClassChart.js'
import { RecentActivityList } from './RecentActivityList.js'

/* Management dashboard — KPIs, charts and recent activity. */
export function DashboardPage() {
  const { members, classes, bookings, plans, monthlyGrowth } = useGymData()
  const stats = useDashboardStats()
  const activity = buildActivityFeed({ members, classes, bookings, plans })

  return (
    <div className="p-5 sm:p-7">
      <PageHeader title="Dashboard" subtitle="Welcome back — here is what is happening today.">
        <Button to="/members/new">
          <UserPlus size={17} /> Add Member
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Total Members" value={stats.total} trend="+1 this month" />
        <StatCard
          icon={UserCheck}
          label={`Active · ${stats.frozen} frozen · ${stats.expired} expired`}
          value={stats.active}
        />
        <StatCard icon={CalendarDays} label="Weekly Classes" value={stats.weeklyClasses} />
        <StatCard icon={ClipboardCheck} label="Class Bookings" value={stats.totalBookings} highlight />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MembershipGrowthChart data={monthlyGrowth} />
        </div>
        <PlanDistributionChart data={stats.planDistribution} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <BookingsPerClassChart data={stats.bookingsPerClass} />
        </div>
        <RecentActivityList items={activity} />
      </div>
    </div>
  )
}
