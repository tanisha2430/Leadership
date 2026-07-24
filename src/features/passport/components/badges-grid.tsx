import { useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Award, Plus, X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'
import type { Badge as BadgeType } from '@/lib/types'
import { AwardBadgeDialog } from '@/features/passport/components/award-badge-dialog'
import { useDatlingStore } from '@/store/datling-store'
import { useAuthStore } from '@/store/auth-store'

export function BadgesGrid({ datlingId, badges }: { datlingId: string; badges: BadgeType[] }) {
  const [open, setOpen] = useState(false)
  const deleteBadge = useDatlingStore((s) => s.deleteBadge)
  const isLead = useAuthStore((s) => s.role === 'lead')

  async function handleRemove(badge: BadgeType) {
    try {
      await deleteBadge(datlingId, badge.key)
      toast.success(`${badge.label} removed`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to remove badge')
    }
  }

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Badges</CardTitle>
        {isLead && (
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus className="h-3.5 w-3.5" /> Award Badge
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {badges.length === 0 ? (
          <p className="text-sm text-muted-foreground">No badges awarded yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {badges.map((b, i) => (
              <motion.div
                key={b.key}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                className="group relative flex flex-col items-center gap-2 rounded-md border border-border p-4 text-center"
              >
                {isLead && (
                  <button
                    onClick={() => handleRemove(b)}
                    className="absolute right-1.5 top-1.5 rounded-full p-0.5 text-muted-foreground opacity-0 transition-opacity hover:bg-surface-hover hover:text-danger group-hover:opacity-100"
                    aria-label={`Remove ${b.label}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Award className="h-5 w-5" />
                </div>
                <p className="text-xs font-medium text-foreground">{b.label}</p>
                <p className="text-[11px] text-muted-foreground">{formatDate(b.awardedOn)}</p>
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>

      <AwardBadgeDialog
        datlingId={datlingId}
        existingBadgeKeys={badges.map((b) => b.key)}
        open={open}
        onOpenChange={setOpen}
      />
    </Card>
  )
}
