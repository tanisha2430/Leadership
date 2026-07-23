import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { useDatlingStore } from '@/store/datling-store'
import type { Evaluation } from '@/lib/types'

export function DeleteEvaluationDialog({
  datlingId,
  evaluation,
  open,
  onOpenChange,
}: {
  datlingId: string
  evaluation: Evaluation
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const deleteEvaluation = useDatlingStore((s) => s.deleteEvaluation)
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    setDeleting(true)
    try {
      await deleteEvaluation(datlingId, evaluation.id)
      toast.success(`${evaluation.evaluationRound} evaluation removed`)
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to remove evaluation')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Remove {evaluation.evaluationRound} evaluation?</DialogTitle>
          <DialogDescription>
            This permanently removes this evaluation record and recalculates Overall Score. This can't be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={deleting}>Cancel</Button>
          <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
            {deleting ? 'Removing…' : 'Remove'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
