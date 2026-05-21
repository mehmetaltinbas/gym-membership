import { useContext } from 'react'
import { GymDataContext } from '../context/GymDataContext.js'

/* Access the shared gym data context (members, classes, bookings). */
export function useGymData() {
  return useContext(GymDataContext)
}
