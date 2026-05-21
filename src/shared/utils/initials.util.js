/* Builds the two-letter initials shown in member avatars. */
export function initials(first = '', last = '') {
  return ((first[0] || '') + (last[0] || '')).toUpperCase()
}
