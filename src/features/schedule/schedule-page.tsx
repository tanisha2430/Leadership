import { useMemo, useState } from 'react'
import { Clock, MapPin, Plus, User, Pencil, Trash2, MoreHorizontal } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu'
import { useScheduleStore } from '@/store/schedule-store'
import { cn, formatDate } from '@/lib/utils'
import type { ScheduleSession } from '@/lib/types'
import { SessionFormDialog } from '@/features/schedule/components/session-form-dialog'
import { DeleteSessionDialog } from '@/features/schedule/components/delete-session-dialog'

const STATUS_STYLES: Record<ScheduleSession['status'], string> = {
  completed: 'opacity-60',
  today: 'ring-2 ring-primary/40 border-primary/50',
  upcoming: '',
}

const STATUS_BADGE: Record<ScheduleSession['status'], 'secondary' | 'default' | 'outline'> = {
  completed: 'secondary',
  today: 'default',
  upcoming: 'outline',
}

export function SchedulePage() {
  const sessions = useScheduleStore((s) => s.sessions)
  const [createOpen, setCreateOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<ScheduleSession | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ScheduleSession | null>(null)

  const grouped = useMemo(() => {
    const map = new Map<string, ScheduleSession[]>()
    for (const s of sessions) {
      const key = formatDate(s.date, 'long')
      map.set(key, [...(map.get(key) ?? []), s])
    }
    return Array.from(map.entries())
  }, [sessions])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">Schedule</h1>
          <p className="text-sm text-muted-foreground">Onboarding sessions across the batch timeline.</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="h-3.5 w-3.5" /> Add Session
        </Button>
      </div>

      {sessions.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">
          No sessions scheduled yet — click "Add Session" to plan the first one.
        </p>
      ) : (
        <div className="space-y-6">
          {grouped.map(([date, daySessions]) => (
            <div key={date}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{date}</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {daySessions.map((s) => (
                  <Card key={s.id} className={cn('p-4 transition-shadow', STATUS_STYLES[s.status])}>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-foreground">{s.title}</p>
                      <div className="flex items-center gap-1">
                        <Badge variant={STATUS_BADGE[s.status]}>{s.status}</Badge>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                              <MoreHorizontal className="h-3.5 w-3.5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setEditTarget(s)}>
                              <Pencil className="h-3.5 w-3.5" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-danger focus:text-danger"
                              onClick={() => setDeleteTarget(s)}
                            >
                              <Trash2 className="h-3.5 w-3.5" /> Remove
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                    <CardContent className="mt-2 space-y-1 p-0 text-xs text-muted-foreground">
                      <p className="flex items-center gap-1.5"><Clock className="h-3 w-3" />{s.time}</p>
                      <p className="flex items-center gap-1.5"><User className="h-3 w-3" />{s.trainer}</p>
                      <p className="flex items-center gap-1.5"><MapPin className="h-3 w-3" />{s.location}</p>
                      {s.notes && <p className="pt-1 text-foreground/80">{s.notes}</p>}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <SessionFormDialog open={createOpen} onOpenChange={setCreateOpen} />
      {editTarget && (
        <SessionFormDialog
          session={editTarget}
          open={!!editTarget}
          onOpenChange={(open) => !open && setEditTarget(null)}
        />
      )}
      {deleteTarget && (
        <DeleteSessionDialog
          session={deleteTarget}
          open={!!deleteTarget}
          onOpenChange={(open) => !open && setDeleteTarget(null)}
        />
      )}
    </div>
  )
}
