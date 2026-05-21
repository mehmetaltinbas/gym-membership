/* Builds the dashboard's recent-activity feed from member registrations
   and class bookings, newest first. */
export function buildActivityFeed({ members, classes, bookings, plans }) {
  const memberName = (id) => {
    const m = members.find((x) => x.id === id)
    return m ? `${m.firstName} ${m.lastName}` : 'A member'
  }
  const className = (id) => classes.find((c) => c.id === id)?.name || 'a class'
  const planName = (id) => plans.find((p) => p.id === id)?.name || 'a'

  const items = [
    ...bookings.map((b) => ({
      date: b.date,
      kind: 'booking',
      text: `${memberName(b.memberId)} booked ${className(b.classId)}`,
    })),
    ...[...members]
      .sort((a, b) => b.joinDate.localeCompare(a.joinDate))
      .slice(0, 5)
      .map((m) => ({
        date: m.joinDate,
        kind: 'member',
        text: `${m.firstName} ${m.lastName} joined on the ${planName(m.planId)} plan`,
      })),
  ]

  return items.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7)
}
