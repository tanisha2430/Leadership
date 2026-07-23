import {
  LayoutDashboard,
  Users,
  Trophy,
  BookUser,
  ClipboardCheck,
  CalendarDays,
  Settings,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Datlings', to: '/datlings', icon: Users },
  { label: 'Leaderboard', to: '/leaderboard', icon: Trophy },
  { label: 'Evaluations', to: '/evaluations', icon: ClipboardCheck },
  { label: 'Schedule', to: '/schedule', icon: CalendarDays },
  { label: 'Settings', to: '/settings', icon: Settings },
]

export const PASSPORT_ICON: LucideIcon = BookUser
