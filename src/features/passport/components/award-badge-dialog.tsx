import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { BADGE_DEFS } from '@/config/constants'
import type { BadgeKey } from '@/lib/types'
import { useDatlingStore } from '@/store/datling-store'

export function AwardBadgeDialog({
  datlingId,
  existingBadgeKeys,
  open,
  onOpenChange,
}: {
  datlingId: string
  existingBadgeKeys: BadgeKey[]
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const awardBadge = useDatlingStore((s) => s.awardBadge)
  const available = BADGE_DEFS.filter((b) => !existingBadgeKeys.includes(b.key))
  const [badgeKey, setBadgeKey] = useState<string>(available[0]?.key ?? '')
  const [awardedBy, setAwardedBy] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleAward() {
    const def = BADGE_DEFS.find((b) => b.key === badgeKey)
    if (!def) return
    if (!awardedBy.trim()) {
      toast.error('Awarded by is required')
      return
    }
    setSubmitting(true)
    try {
      await awardBadge(datlingId, {
        key: def.key,
        label: def.label,
        description: def.description,
        awardedOn: new Date().toISOString(),
        awardedBy,
      })
      toast.success(`${def.label} awarded`)
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to award badge')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Award Badge</DialogTitle>
          <DialogDescription>Recognize this datling's achievement.</DialogDescription>
        </DialogHeader>

        {available.length === 0 ? (
          <p className="text-sm text-muted-foreground">All badges have already been awarded.</p>
        ) : (
          <div className="grid gap-4">
            <div className="grid gap-1.5">
              <Label>Badge</Label>
              <Select value={badgeKey} onValueChange={setBadgeKey}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {available.map((b) => <SelectItem key={b.key} value={b.key}>{b.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="awarded-by">Awarded by</Label>
              <Input
                id="awarded-by"
                value={awardedBy}
                onChange={(e) => setAwardedBy(e.target.value)}
                placeholder="e.g. Ananya Rao"
              />
            </div>
          </div>
        )}

        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={submitting}>Cancel</Button>
          <Button onClick={handleAward} disabled={available.length === 0} loading={submitting}>Award badge</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
