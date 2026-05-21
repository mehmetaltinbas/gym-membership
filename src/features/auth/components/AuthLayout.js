import { CheckCircle2 } from 'lucide-react'
import { Logo } from '../../../shared/components/Logo.js'

/* Two-column shell shared by the Login and Register screens. */
export function AuthLayout({ quote, highlight, points, children }) {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-gray-900 p-14 text-white md:flex">
        <Logo size="lg" />
        <div>
          <p className="text-3xl font-bold leading-tight">
            {quote} <span className="text-claret">{highlight}</span>
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-gray-300">
                <CheckCircle2 size={18} className="shrink-0 text-claret" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-gray-500">
          Gym Membership System — staff &amp; administrator portal.
        </p>
      </aside>

      <main className="grid place-items-center p-6 sm:p-10">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </div>
  )
}
