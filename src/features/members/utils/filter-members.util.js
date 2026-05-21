/* Filters the member list by a search query, status and plan. */
export function filterMembers(members, { query, status, planId }) {
  const q = query.trim().toLowerCase()
  return members.filter((member) => {
    const haystack = `${member.firstName} ${member.lastName} ${member.email}`.toLowerCase()
    if (q && !haystack.includes(q)) return false
    if (status !== 'All' && member.status !== status) return false
    if (planId !== 'All' && member.planId !== Number(planId)) return false
    return true
  })
}
