import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, Bell, LogOut } from 'lucide-react'
import { Button } from '../components/Button.js'
import { useAuth } from '../../features/auth/hooks/use-auth.hook.js'

const CRUMBS = {
  '/dashboard': ['Dashboard'],
  '/members': ['Members'],
  '/members/new': ['Members', 'Add Member'],
  '/classes': ['Classes'],
  '/classes/book': ['Classes', 'Book a Class'],
}

function trailFor(pathname) {
  if (CRUMBS[pathname]) return CRUMBS[pathname]
  if (pathname.startsWith('/members/') && pathname.endsWith('/edit')) {
    return ['Members', 'Edit Member']
  }
  return ['Dashboard']
}

/* Sticky top bar: breadcrumb, notifications and sign out. */
export function Topbar({ onMenu }) {
  const { pathname } = useLocation()
  const { logout } = useAuth()
  const navigate = useNavigate()
  const trail = trailFor(pathname)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-surface px-5">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenu}
          className="grid h-9 w-9 place-items-center rounded-lg border border-line text-gray-600 hover:bg-gray-100 md:hidden"
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>
        <nav className="text-sm text-gray-400">
          {trail.map((label, i) => (
            <span key={label}>
              {i > 0 && <span className="px-1.5">/</span>}
              <span className={i === trail.length - 1 ? 'font-semibold text-ink' : ''}>
                {label}
              </span>
            </span>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="relative grid h-9 w-9 place-items-center rounded-lg border border-line text-gray-600 hover:bg-gray-100"
          aria-label="Notifications"
        >
          <Bell size={17} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-claret ring-2 ring-surface" />
        </button>
        <Button variant="ghost" size="sm" onClick={handleLogout}>
          <LogOut size={15} />
          Sign out
        </Button>
      </div>
    </header>
  )
}
