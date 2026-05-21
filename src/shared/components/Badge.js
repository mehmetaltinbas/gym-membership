const VARIANTS = {
  solid: 'bg-ink text-white',
  muted: 'bg-gray-100 text-gray-600 ring-1 ring-inset ring-line',
  claret: 'bg-claret-soft text-claret ring-1 ring-inset ring-claret/20',
  outline: 'bg-surface text-gray-600 ring-1 ring-inset ring-line',
}

/* Small pill label used for statuses and counts. */
export function Badge({ variant = 'muted', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
