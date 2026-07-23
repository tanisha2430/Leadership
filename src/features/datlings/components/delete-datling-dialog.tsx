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
import type { Datling } from '@/lib/types'

export function DeleteDatlingDialog({
  datling,
  open,
  onOpenChange,
  onDeleted,
}: {
  datling: Datling
  open: boolean
  onOpenChange: (open: boolean) => void
  onDeleted?: () => void
}) {
  const deleteDatling = useDatlingStore((s) => s.deleteDatling)
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    setDeleting(true)
    try {
      await deleteDatling(datling.id)
      toast.success(`${datling.name} was deleted`)
      onOpenChange(false)
      onDeleted?.()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete datling')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete {datling.name}?</DialogTitle>
          <DialogDescription>
            This permanently removes their passport, evaluations, and badges. This can't be undone.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={deleting}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
            {deleting ? 'Deleting…' : 'Delete Datling'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
