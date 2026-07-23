import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FileDown, FileSpreadsheet } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Podium } from '@/features/leaderboard/components/podium'
import { LeaderboardRow } from '@/features/leaderboard/components/leaderboard-row'
import { useDatlingStore } from '@/store/datling-store'
import { computeLeaderboard } from '@/services/leaderboard.service'
import { downloadLeaderboardPdf, exportExcel } from '@/services/pdf.service'

export function LeaderboardPage() {
  const datlings = useDatlingStore((s) => s.datlings)
  const [batch, setBatch] = useState<string>('all')
  const batchOptions = useMemo(() => Array.from(new Set(datlings.map((d) => d.batch))).sort(), [datlings])

  const ranked = useMemo(() => computeLeaderboard(datlings, batch), [datlings, batch])
  // The podium is just a visual highlight of the top 3 — it only renders with
  // a full 3, but the table below always lists everyone, podium members included.
  const top3 = ranked.length >= 3 ? ranked.slice(0, 3) : []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">Leaderboard</h1>
          <p className="text-sm text-muted-foreground">
            Overall Score = average of all evaluations + Badge Points. Rewards consistency over a single great (or bad) day.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={batch} onValueChange={setBatch}>
            <SelectTrigger className="w-40"><SelectValue placeholder="Batch" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All batches</SelectItem>
              {batchOptions.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button variant="secondary" onClick={() => downloadLeaderboardPdf(ranked)}>
            <FileDown className="h-3.5 w-3.5" /> PDF
          </Button>
          <Button variant="secondary" onClick={() => exportExcel('Leaderboard')}>
            <FileSpreadsheet className="h-3.5 w-3.5" /> Excel
          </Button>
        </div>
      </div>

      <Podium top3={top3} />

      <div className="rounded-lg border border-border bg-surface p-2">
        <div className="grid grid-cols-[5.5rem_1fr_5rem_4rem_4rem_5rem_6rem] gap-3 px-3 py-2 text-xs font-medium text-muted-foreground">
          <span>Rank</span>
          <span>Datling</span>
          <span>Score</span>
          <span>Trend</span>
          <span>XP</span>
          <span>Badges</span>
          <span>Evaluation</span>
        </div>
        <motion.div layout className="space-y-0.5">
          <AnimatePresence initial={false}>
            {ranked.map((d) => <LeaderboardRow key={d.id} datling={d} />)}
          </AnimatePresence>
        </motion.div>
        {ranked.length === 0 && (
          <p className="py-12 text-center text-sm text-muted-foreground">No datlings in this batch yet.</p>
        )}
      </div>
    </div>
  )
}
