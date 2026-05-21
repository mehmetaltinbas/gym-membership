/* Full-screen loading state shown while the data layer loads its files. */
export function LoadingScreen() {
  return (
    <div className="grid min-h-screen place-items-center bg-canvas">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-claret" />
        <p className="text-sm text-muted">Loading…</p>
      </div>
    </div>
  )
}
