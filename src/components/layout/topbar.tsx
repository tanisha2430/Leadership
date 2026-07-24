import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Moon, Sun, Search, Sparkles, Plus, User, LogOut } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu'
import { useTheme } from '@/hooks/use-theme'
import { useAuthStore } from '@/store/auth-store'
import { DailyDigestDialog } from '@/features/digest/daily-digest-dialog'
import { CreateDatlingDialog } from '@/features/datlings/components/create-datling-dialog'

export function Topbar() {
  const { theme, toggle } = useTheme()
  const logout = useAuthStore((s) => s.logout)
  const role = useAuthStore((s) => s.role)
  const isLead = role === 'lead'
  const [digestOpen, setDigestOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="flex h-14 items-center gap-3 border-b border-border bg-surface px-5">
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search datlings, mentors, batches…"
          className="pl-8"
          onKeyDown={(e) => {
            if (e.key === 'Enter') navigate('/datlings')
          }}
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        {isLead && (
          <Button variant="secondary" size="sm" onClick={() => setDigestOpen(true)}>
            <Sparkles className="h-3.5 w-3.5" />
            Daily Digest
          </Button>
        )}
        {isLead && (
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="h-3.5 w-3.5" />
            Add Datling
          </Button>
        )}
        <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Account">
              <User className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={logout}>
              <LogOut className="h-3.5 w-3.5" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <DailyDigestDialog open={digestOpen} onOpenChange={setDigestOpen} />
      <CreateDatlingDialog open={createOpen} onOpenChange={setCreateOpen} />
    </header>
  )
}
