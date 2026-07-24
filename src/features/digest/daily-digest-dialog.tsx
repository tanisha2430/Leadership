import { useMemo, useState } from 'react'
import { Copy, Check, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { generateDailyDigest } from '@/services/digest.service'
import { useDatlingStore } from '@/store/datling-store'
import { useScheduleStore } from '@/store/schedule-store'
import { getProgramDayNumber } from '@/lib/utils'
import { toast } from 'sonner'

export function DailyDigestDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [copied, setCopied] = useState(false)
  const datlings = useDatlingStore((s) => s.datlings)
  const sessions = useScheduleStore((s) => s.sessions)
  const upcoming = useMemo(() => sessions.filter((s) => s.status === 'upcoming'), [sessions])

  const dayNumber = getProgramDayNumber()

  const digestText = useMemo(
    () => generateDailyDigest(datlings, dayNumber, new Date(), upcoming),
    [datlings, dayNumber, upcoming],
  )

  async function handleCopy() {
    await navigator.clipboard.writeText(digestText)
    setCopied(true)
    toast.success('Digest copied to clipboard')
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Daily Digest — Day {dayNumber}
          </DialogTitle>
          <DialogDescription>
            Ready to share in your team channel. Copy the summary below.
          </DialogDescription>
        </DialogHeader>

        <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-md border border-border bg-muted p-4 font-mono text-sm text-foreground scrollbar-thin">
          {digestText}
        </pre>

        <DialogFooter>
          <Button size="sm" onClick={handleCopy}>
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy summary'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
