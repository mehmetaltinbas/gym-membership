import { useMemo } from 'react'
import { useGymData } from '../../../shared/hooks/use-gym-data.hook.js'

/* Derives the dashboard KPIs and chart datasets from the gym data. */
export function useDashboardStats() {
  const { members, classes, plans } = useGymData()

  return useMemo(() => {
    const planDistribution = plans.map((plan) => ({
      name: plan.name,
      value: members.filter((m) => m.planId === plan.id).length,
    }))

    const bookingsPerClass = classes.map((gymClass) => ({
      name: gymClass.name,
      bookings: gymClass.booked,
    }))

    return {
      total: members.length,
      active: members.filter((m) => m.status === 'Active').length,
      frozen: members.filter((m) => m.status === 'Frozen').length,
      expired: members.filter((m) => m.status === 'Expired').length,
      weeklyClasses: classes.length,
      totalBookings: classes.reduce((sum, c) => sum + c.booked, 0),
      planDistribution,
      bookingsPerClass,
    }
  }, [members, classes, plans])
}
