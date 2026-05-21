import { createContext, useState, useEffect } from 'react'
import { memberService } from '../../data/services/member.service.js'
import { classService } from '../../data/services/class.service.js'
import { bookingService } from '../../data/services/booking.service.js'
import { planService } from '../../data/services/plan.service.js'
import { trainerService } from '../../data/services/trainer.service.js'
import { MONTHLY_GROWTH } from '../constants/monthly-growth.constant.js'
import { LoadingScreen } from '../components/LoadingScreen.js'

/* ------------------------------------------------------------------
   Application data context.
   Loads the domain data through the per-entity data services, holds it
   in React state for rendering, and exposes async operations that go
   back through the services. The services own the data; this context
   is the bridge between them and the React component tree.
------------------------------------------------------------------ */
export const GymDataContext = createContext(null)

const today = () => new Date().toISOString().slice(0, 10)

export function GymDataProvider({ children }) {
  const [state, setState] = useState({
    members: [], classes: [], bookings: [], plans: [], trainers: [],
  })
  const [loading, setLoading] = useState(true)

  /* Initial load — pull every collection through its service. */
  useEffect(() => {
    let active = true
    Promise.all([
      memberService.getAll(),
      classService.getAll(),
      bookingService.getAll(),
      planService.getAll(),
      trainerService.getAll(),
    ]).then(([members, classes, bookings, plans, trainers]) => {
      if (!active) return
      setState({ members, classes, bookings, plans, trainers })
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [])

  /* ---- Member operations ---- */
  const addMember = async (data) => {
    await memberService.create(data)
    const members = await memberService.getAll()
    setState((s) => ({ ...s, members }))
  }

  const updateMember = async (id, data) => {
    await memberService.update(id, data)
    const members = await memberService.getAll()
    setState((s) => ({ ...s, members }))
  }

  const deleteMember = async (id) => {
    await memberService.remove(id)
    const orphanBookings = await bookingService.query((b) => b.memberId === Number(id))
    await Promise.all(orphanBookings.map((b) => bookingService.remove(b.id)))
    const [members, bookings] = await Promise.all([
      memberService.getAll(),
      bookingService.getAll(),
    ])
    setState((s) => ({ ...s, members, bookings }))
  }

  /* Reads from already-loaded state, so callers can use it synchronously. */
  const getMember = (id) => state.members.find((m) => m.id === Number(id))

  /* ---- Class booking ---- */
  const bookClass = async ({ memberId, classId }) => {
    const gymClass = state.classes.find((c) => c.id === Number(classId))
    if (!gymClass) return { ok: false, error: 'Class not found.' }
    if (gymClass.booked >= gymClass.capacity) {
      return { ok: false, error: 'This class is fully booked.' }
    }
    const existing = await bookingService.findByMemberAndClass(memberId, classId)
    if (existing) return { ok: false, error: 'This member is already booked for this class.' }

    await bookingService.create({
      memberId: Number(memberId),
      classId: Number(classId),
      date: today(),
      status: 'Confirmed',
    })
    await classService.update(classId, { booked: gymClass.booked + 1 })

    const [classes, bookings] = await Promise.all([
      classService.getAll(),
      bookingService.getAll(),
    ])
    setState((s) => ({ ...s, classes, bookings }))
    return { ok: true }
  }

  if (loading) return <LoadingScreen />

  const value = {
    members: state.members,
    classes: state.classes,
    bookings: state.bookings,
    plans: state.plans,
    trainers: state.trainers,
    monthlyGrowth: MONTHLY_GROWTH,
    addMember,
    updateMember,
    deleteMember,
    getMember,
    bookClass,
  }

  return <GymDataContext.Provider value={value}>{children}</GymDataContext.Provider>
}
