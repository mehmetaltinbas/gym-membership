import { createJsonCollection } from '../utils/create-json-collection.util.js'

const collection = createJsonCollection('/data/users.json')

/* Data service for staff user accounts. */
export const userService = {
  ...collection,

  /* Finds a user by email (case-insensitive); used for login and registration. */
  async findByEmail(email) {
    const matches = await collection.query(
      (u) => u.email.toLowerCase() === String(email).trim().toLowerCase()
    )
    return matches[0]
  },
}
