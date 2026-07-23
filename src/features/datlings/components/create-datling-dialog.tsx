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
import { useDatlingStore, type NewDatlingInput } from '@/store/datling-store'

export function CreateDatlingDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const addDatling = useDatlingStore((s) => s.addDatling)
  const allDatlings = useDatlingStore((s) => s.datlings)
  const existingBatches = useMemo(
    () => Array.from(new Set(allDatlings.map((d) => d.batch))).sort(),
    [allDatlings],
  )

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [batch, setBatch] = useState('')
  const [mentor, setMentor] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function reset() {
    setName('')
    setEmail('')
    setBatch('')
    setMentor('')
  }

  async function handleCreate() {
    if (!name.trim()) {
      toast.error('Datling name is required')
      return
    }
    if (!batch.trim()) {
      toast.error('Batch is required')
      return
    }
    if (!mentor.trim()) {
      toast.error('Mentor is required')
      return
    }

    const input: NewDatlingInput = {
      name: name.trim(),
      photoUrl: null,
      batch: batch.trim(),
      mentor: mentor.trim(),
      email: email.trim() || `${name.trim().toLowerCase().replace(/\s+/g, '.')}@datman.je`,
      joinedOn: new Date().toISOString(),
      xp: 0,
      evaluationStatus: 'due',
    }

    setSubmitting(true)
    try {
      const created = await addDatling(input)
      toast.success(`${created.name} added to ${batch}`)
      reset()
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create datling')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Datling</DialogTitle>
          <DialogDescription>Create a new passport for an incoming trainee.</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rahul Sharma" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="email">Email (optional)</Label>
            <Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="rahul.sharma@datman.je" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="batch">Batch</Label>
              <CreatableCombobox id="batch" value={batch} onChange={setBatch} options={existingBatches} placeholder="e.g. Fresher Batch 2026" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="mentor">Mentor</Label>
              <Input
                id="mentor"
                value={mentor}
                onChange={(e) => setMentor(e.target.value)}
                placeholder="e.g. Ananya Rao"
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={submitting}>Cancel</Button>
          <Button onClick={handleCreate} loading={submitting}>Create passport</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
