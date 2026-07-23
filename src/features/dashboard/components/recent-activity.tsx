import { ClipboardCheck, Award, UserPlus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { ActivityItem } from '@/lib/types'

const ICONS: Record<ActivityItem['type'], typeof ClipboardCheck> = {
  evaluation: ClipboardCheck,
  badge: Award,
  'datling-added': UserPlus,
}

function timeAgo(timestamp: string, now: Date) {
  const diffMs = now.getTime() - new Date(timestamp).getTime()
  const hours = Math.floor(diffMs / 3600000)
  if (hours < 1) return 'just now'
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

export function RecentActivity({ items, now }: { items: ActivityItem[]; now: Date }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item) => {
          const Icon = ICONS[item.type]
          return (
            <div key={item.id} className="flex items-start gap-3">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div>
                <p className="text-sm text-foreground">{item.message}</p>
                <p className="text-xs text-muted-foreground">{timeAgo(item.timestamp, now)}</p>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
