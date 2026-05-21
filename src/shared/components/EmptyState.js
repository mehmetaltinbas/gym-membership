/* Placeholder shown when a list or table has no results. */
export function EmptyState({ icon: Icon, message, children }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center">
      {Icon && <Icon size={40} className="text-gray-300" />}
      <p className="mt-3 text-sm text-muted">{message}</p>
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}
