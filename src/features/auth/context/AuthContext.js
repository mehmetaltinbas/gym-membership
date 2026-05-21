import { createContext, useState } from 'react'
import { userService } from '../../../data/services/user.service.js'

/* ------------------------------------------------------------------
   Authentication context.
   Staff accounts are read and created through the user data service.
   The active session is kept in memory only — a real system would
   issue a server-side token; here a page reload returns to the login
   screen.
------------------------------------------------------------------ */
export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const startSession = (record) => {
    setUser({ id: record.id, name: record.name, email: record.email, role: record.role })
  }

  const login = async (email, password) => {
    const found = await userService.findByEmail(email)
    if (!found || found.password !== password) {
      return { ok: false, error: 'Incorrect email or password.' }
    }
    startSession(found)
    return { ok: true }
  }

  const register = async ({ name, email, password }) => {
    const existing = await userService.findByEmail(email)
    if (existing) {
      return { ok: false, error: 'An account with this email already exists.' }
    }
    const created = await userService.create({
      name: name.trim(),
      email: email.trim(),
      password,
      role: 'Staff',
    })
    startSession(created)
    return { ok: true }
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
