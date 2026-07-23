import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { CreatableCombobox } from '@/components/ui/creatable-combobox'
import { useDatlingStore } from '@/store/datling-store'
import type { Datling } from '@/lib/types'

export function EditPassportDialog({
  datling,
  open,
  onOpenChange,
}: {
  datling: Datling
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const updateDatling = useDatlingStore((s) => s.updateDatling)
  const allDatlings = useDatlingStore((s) => s.datlings)
  const existingBatches = useMemo(
    () => Array.from(new Set(allDatlings.map((d) => d.batch))).sort(),
    [allDatlings],
  )

  const [name, setName] = useState(datling.name)
  const [mentor, setMentor] = useState(datling.mentor)
  const [batch, setBatch] = useState(datling.batch)
  const [submitting, setSubmitting] = useState(false)

  async function handleSave() {
    if (!batch.trim() || !mentor.trim()) {
      toast.error('Batch and Mentor are required')
      return
    }
    setSubmitting(true)
    try {
      await updateDatling(datling.id, {
        name,
        mentor: mentor.trim(),
        batch: batch.trim(),
      })
      toast.success('Passport updated')
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update passport')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Passport</DialogTitle>
          <DialogDescription>Update {datling.name}'s profile details.</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="edit-name">Full name</Label>
            <Input id="edit-name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="edit-batch">Batch</Label>
              <CreatableCombobox id="edit-batch" value={batch} onChange={setBatch} options={existingBatches} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="edit-mentor">Mentor</Label>
              <Input id="edit-mentor" value={mentor} onChange={(e) => setMentor(e.target.value)} />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={submitting}>Cancel</Button>
          <Button onClick={handleSave} loading={submitting}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
