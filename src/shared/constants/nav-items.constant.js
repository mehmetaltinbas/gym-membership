import { LayoutDashboard, Users, CalendarDays, UserPlus, CalendarPlus } from 'lucide-react'

/* Sidebar navigation, grouped into sections. */
export const NAV_ITEMS = [
  {
    group: 'Menu',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/members', label: 'Members', icon: Users },
      { to: '/classes', label: 'Classes', icon: CalendarDays },
    ],
  },
  {
    group: 'Quick Actions',
    items: [
      { to: '/members/new', label: 'Add Member', icon: UserPlus },
      { to: '/classes/book', label: 'Book a Class', icon: CalendarPlus },
    ],
  },
]
