import { NavLink } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'
import { cn, getProgramDayNumber } from '@/lib/utils'
import { NAV_ITEMS } from '@/components/layout/nav-items'

export function Sidebar() {
  const dayNumber = getProgramDayNumber()

  return (
    <aside className="hidden w-60 flex-col border-r border-border bg-surface md:flex">
      <div className="flex h-14 items-center gap-2 border-b border-border px-5">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <GraduationCap className="h-4 w-4" />
        </div>
        <span className="text-sm font-semibold">Datling TMS</span>
      </div>

      <nav className="flex-1 space-y-0.5 px-3 py-4">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-surface-hover hover:text-foreground',
              )
            }
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <div className="rounded-md bg-muted px-3 py-2.5">
          <p className="text-xs font-medium text-foreground">Fresher Batch 2026</p>
          <p className="text-xs text-muted-foreground">Day {dayNumber} of onboarding</p>
        </div>
      </div>
    </aside>
  )
}
