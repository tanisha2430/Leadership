import { Clock, MapPin, User } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { ScheduleSession } from '@/lib/types'

export function SessionCard({
  title,
  sessions,
  emptyLabel,
}: {
  title: string
  sessions: ScheduleSession[]
  emptyLabel: string
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {sessions.length === 0 && <p className="text-sm text-muted-foreground">{emptyLabel}</p>}
        {sessions.map((s) => (
          <div key={s.id} className="rounded-md border border-border p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-foreground">{s.title}</p>
              <Badge variant={s.status === 'today' ? 'default' : 'secondary'}>{s.status}</Badge>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{s.time}</span>
              <span className="flex items-center gap-1"><User className="h-3 w-3" />{s.trainer}</span>
              <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{s.location}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
