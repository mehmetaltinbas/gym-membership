/* Returns true when the value looks like a valid email address. */
export function validateEmail(value) {
  return /^\S+@\S+\.\S+$/.test(String(value).trim())
}
