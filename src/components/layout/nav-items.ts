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
  roles: Array<'lead' | 'datling'>
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard, roles: ['lead'] },
  { label: 'Datlings', to: '/datlings', icon: Users, roles: ['lead', 'datling'] },
  { label: 'Leaderboard', to: '/leaderboard', icon: Trophy, roles: ['lead', 'datling'] },
  { label: 'Evaluations', to: '/evaluations', icon: ClipboardCheck, roles: ['lead'] },
  { label: 'Schedule', to: '/schedule', icon: CalendarDays, roles: ['lead'] },
  { label: 'Settings', to: '/settings', icon: Settings, roles: ['lead'] },
]

export const PASSPORT_ICON: LucideIcon = BookUser
