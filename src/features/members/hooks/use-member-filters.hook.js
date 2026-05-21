import { useMemo, useState } from 'react'
import { filterMembers } from '../utils/filter-members.util.js'

/* Holds the members-page filter state and the filtered result. */
export function useMemberFilters(members) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [planId, setPlanId] = useState('All')

  const filtered = useMemo(
    () => filterMembers(members, { query, status, planId }),
    [members, query, status, planId]
  )

  return { query, setQuery, status, setStatus, planId, setPlanId, filtered }
}
