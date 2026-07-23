import { toast } from 'sonner'
import type { Datling, RankedDatling } from '@/lib/types'

export function downloadPassportPdf(datling: Datling) {
  toast.info(`Generating Passport PDF for ${datling.name}…`, {
    description: 'PDF rendering will be wired up in a follow-up pass. This is a placeholder action.',
  })
}

export function downloadLeaderboardPdf(leaderboard: RankedDatling[]) {
  toast.info(`Generating Leaderboard PDF (${leaderboard.length} datlings)…`, {
    description: 'PDF rendering will be wired up in a follow-up pass. This is a placeholder action.',
  })
}

export function downloadBatchReportPdf(batch: string) {
  toast.info(`Generating Batch Report PDF for ${batch}…`, {
    description: 'PDF rendering will be wired up in a follow-up pass. This is a placeholder action.',
  })
}

export function exportExcel(scope: string) {
  toast.info(`Exporting ${scope} to Excel…`, {
    description: 'Excel export will be wired up in a follow-up pass. This is a placeholder action.',
  })
}
