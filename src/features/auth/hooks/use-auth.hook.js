import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext.js'

/* Access the authentication context (current user and auth actions). */
export function useAuth() {
  return useContext(AuthContext)
}
