import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Plus, ClipboardPlus, Trophy } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { DailyDigestDialog } from '@/features/digest/daily-digest-dialog'
import { CreateDatlingDialog } from '@/features/datlings/components/create-datling-dialog'

export function QuickActions() {
  const navigate = useNavigate()
  const [digestOpen, setDigestOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2">
        <Button variant="secondary" className="justify-start" onClick={() => setCreateOpen(true)}>
          <Plus className="h-3.5 w-3.5" /> Add Datling
        </Button>
        <Button variant="secondary" className="justify-start" onClick={() => navigate('/evaluations')}>
          <ClipboardPlus className="h-3.5 w-3.5" /> Add Evaluation
        </Button>
        <Button variant="secondary" className="justify-start" onClick={() => navigate('/leaderboard')}>
          <Trophy className="h-3.5 w-3.5" /> View Leaderboard
        </Button>
        <Button variant="secondary" className="justify-start" onClick={() => setDigestOpen(true)}>
          <Sparkles className="h-3.5 w-3.5" /> Daily Digest
        </Button>
      </CardContent>

      <DailyDigestDialog open={digestOpen} onOpenChange={setDigestOpen} />
      <CreateDatlingDialog open={createOpen} onOpenChange={setCreateOpen} />
    </Card>
  )
}
