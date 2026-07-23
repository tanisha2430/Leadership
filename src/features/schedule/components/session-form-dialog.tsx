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
import { useScheduleStore } from '@/store/schedule-store'
import { useDatlingStore } from '@/store/datling-store'
import type { ScheduleSession } from '@/lib/types'

function toDateInputValue(iso: string) {
  const d = new Date(iso)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function SessionFormDialog({
  session,
  open,
  onOpenChange,
}: {
  session?: ScheduleSession
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const createSession = useScheduleStore((s) => s.createSession)
  const updateSession = useScheduleStore((s) => s.updateSession)
  const datlings = useDatlingStore((s) => s.datlings)
  const existingBatches = useMemo(() => Array.from(new Set(datlings.map((d) => d.batch))).sort(), [datlings])

  const [date, setDate] = useState(session ? toDateInputValue(session.date) : toDateInputValue(new Date().toISOString()))
  const [time, setTime] = useState(session?.time ?? '')
  const [title, setTitle] = useState(session?.title ?? '')
  const [batch, setBatch] = useState(session?.batch ?? '')
  const [trainer, setTrainer] = useState(session?.trainer ?? '')
  const [location, setLocation] = useState(session?.location ?? '')
  const [notes, setNotes] = useState(session?.notes ?? '')
  const [saving, setSaving] = useState(false)

  function reset() {
    setDate(toDateInputValue(new Date().toISOString()))
    setTime('')
    setTitle('')
    setBatch('')
    setTrainer('')
    setLocation('')
    setNotes('')
  }

  async function handleSubmit() {
    if (!title.trim() || !time.trim() || !batch.trim() || !trainer.trim() || !location.trim()) {
      toast.error('All fields are required')
      return
    }

    setSaving(true)
    try {
      const input = {
        date: new Date(`${date}T09:00:00`).toISOString(),
        time: time.trim(),
        title: title.trim(),
        batch: batch.trim(),
        trainer: trainer.trim(),
        location: location.trim(),
        notes: notes.trim() || null,
      }
      if (session) {
        await updateSession(session.id, input)
        toast.success('Session updated')
      } else {
        await createSession(input)
        toast.success('Session added')
        reset()
      }
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save session')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{session ? 'Edit Session' : 'Add Session'}</DialogTitle>
          <DialogDescription>
            {session ? 'Update this onboarding session.' : 'Schedule a new onboarding session.'}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="session-date">Date</Label>
              <Input id="session-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="session-time">Time</Label>
              <Input
                id="session-time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="e.g. 09:30 – 11:00"
              />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="session-title">Title</Label>
            <Input id="session-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Gateway Session 1" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="session-batch">Batch</Label>
              <CreatableCombobox id="session-batch" value={batch} onChange={setBatch} options={existingBatches} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="session-trainer">Trainer</Label>
              <Input id="session-trainer" value={trainer} onChange={(e) => setTrainer(e.target.value)} />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="session-location">Location</Label>
            <Input id="session-location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Room 1A" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="session-notes">Remarks (optional)</Label>
            <Input
              id="session-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Team presentations & evaluation"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={saving}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={saving}>{session ? 'Save changes' : 'Add session'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
