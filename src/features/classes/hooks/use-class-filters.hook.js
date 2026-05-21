import { useMemo, useState } from 'react'

/* Holds the class-schedule day filter and the filtered result. */
export function useClassFilters(classes) {
  const [day, setDay] = useState('All')

  const filtered = useMemo(
    () => (day === 'All' ? classes : classes.filter((c) => c.day === day)),
    [classes, day]
  )

  return { day, setDay, filtered }
}
