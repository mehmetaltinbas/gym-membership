import { NavLink } from 'react-router-dom'
import { X } from 'lucide-react'
import { Logo } from '../components/Logo.js'
import { NAV_ITEMS } from '../constants/nav-items.constant.js'
import { initials } from '../utils/initials.util.js'
import { useAuth } from '../../features/auth/hooks/use-auth.hook.js'

/* Dark navigation sidebar for the management area.
   Fixed and slide-in on mobile, static on desktop. */
export function Sidebar({ open, onClose }) {
  const { user } = useAuth()
  const [firstName, lastName] = (user?.name || '').split(' ')

  return (
    <aside
      className={
        'fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-gray-900 px-3 py-5 ' +
        'text-gray-300 transition-transform md:static md:translate-x-0 ' +
        (open ? 'translate-x-0' : '-translate-x-full')
      }
    >
      <div className="flex items-center justify-between px-2 pb-5 text-white">
        <Logo />
        <button
          onClick={onClose}
          className="grid h-8 w-8 place-items-center rounded-lg text-gray-400 hover:bg-gray-800 md:hidden"
          aria-label="Close menu"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto">
        {NAV_ITEMS.map((group) => (
          <div key={group.group}>
            <p className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-500">
              {group.group}
            </p>
            <div className="space-y-0.5">
              {group.items.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ' +
                    (isActive
                      ? 'bg-claret text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white')
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-4 flex items-center gap-3 rounded-lg bg-gray-800 p-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-claret text-xs font-bold text-white">
          {initials(firstName, lastName)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{user?.name}</p>
          <p className="text-xs text-gray-500">{user?.role}</p>
        </div>
      </div>
    </aside>
  )
}
