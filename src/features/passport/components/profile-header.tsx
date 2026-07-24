import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, FileDown, Pencil, Trash2, Trophy } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { initials } from '@/lib/utils'
import type { RankedDatling } from '@/lib/types'
import { downloadPassportPdf } from '@/services/pdf.service'
import { EditPassportDialog } from '@/features/passport/components/edit-passport-dialog'
import { DeleteDatlingDialog } from '@/features/datlings/components/delete-datling-dialog'
import { useAuthStore } from '@/store/auth-store'

const STATUS_VARIANT: Record<RankedDatling['evaluationStatus'], 'success' | 'warning' | 'danger'> = {
  'up-to-date': 'success',
  due: 'warning',
  overdue: 'danger',
}

export function ProfileHeader({ datling }: { datling: RankedDatling }) {
  const navigate = useNavigate()
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const isLead = useAuthStore((s) => s.role === 'lead')

  return (
    <Card className="p-6">
      <Button variant="ghost" size="sm" className="mb-4 -ml-2 text-muted-foreground" onClick={() => navigate('/datlings')}>
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Datlings
      </Button>

      <div className="flex flex-wrap items-start gap-5">
        <Avatar className="h-20 w-20">
          <AvatarFallback className="text-xl">{initials(datling.name)}</AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold text-foreground">{datling.name}</h1>
            <Badge variant={STATUS_VARIANT[datling.evaluationStatus]}>{datling.evaluationStatus}</Badge>
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {datling.employeeId} · {datling.batch} · Mentor: {datling.mentor}
          </p>

          <div className="mt-4 grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Current Rank</p>
              <p className="flex items-center gap-1 text-lg font-semibold text-foreground">
                <Trophy className="h-4 w-4 text-yellow-500" /> #{datling.rank}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Current Score</p>
              <p className="text-lg font-semibold text-foreground">{datling.currentScore}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">XP</p>
              <p className="text-lg font-semibold text-foreground">{datling.xp.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          {isLead && (
            <Button variant="secondary" onClick={() => setEditOpen(true)}>
              <Pencil className="h-3.5 w-3.5" /> Edit Passport
            </Button>
          )}
          <Button variant="secondary" onClick={() => downloadPassportPdf(datling)}>
            <FileDown className="h-3.5 w-3.5" /> Passport PDF
          </Button>
          {isLead && (
            <Button variant="destructive" onClick={() => setDeleteOpen(true)}>
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </Button>
          )}
        </div>
      </div>

      {isLead && <EditPassportDialog datling={datling} open={editOpen} onOpenChange={setEditOpen} />}
      {isLead && (
        <DeleteDatlingDialog
          datling={datling}
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          onDeleted={() => navigate('/datlings')}
        />
      )}
    </Card>
  )
}
