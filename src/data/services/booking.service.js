import { createJsonCollection } from '../utils/create-json-collection.util.js'

const collection = createJsonCollection('/data/bookings.json')

/* Data service for class bookings. */
export const bookingService = {
  ...collection,

  /* Finds an existing booking linking a member to a class, if any. */
  async findByMemberAndClass(memberId, classId) {
    const matches = await collection.query(
      (b) => b.memberId === Number(memberId) && b.classId === Number(classId)
    )
    return matches[0]
  },
}
