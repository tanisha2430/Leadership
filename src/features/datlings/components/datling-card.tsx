import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MoreHorizontal, Trash2 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu'
import { initials } from '@/lib/utils'
import { TOTAL_SCORE_MAX, type Datling } from '@/lib/types'
import { getOverallScore } from '@/services/scoring.service'
import { DeleteDatlingDialog } from '@/features/datlings/components/delete-datling-dialog'
import { useAuthStore } from '@/store/auth-store'

const STATUS_VARIANT: Record<Datling['evaluationStatus'], 'success' | 'warning' | 'danger'> = {
  'up-to-date': 'success',
  due: 'warning',
  overdue: 'danger',
}

export function DatlingCard({ datling }: { datling: Datling }) {
  const navigate = useNavigate()
  const overallScore = getOverallScore(datling)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const isLead = useAuthStore((s) => s.role === 'lead')

  return (
    <Card
      onClick={() => navigate(`/passport/${datling.id}`)}
      className="cursor-pointer p-5 transition-colors hover:border-border-strong"
    >
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10">
          <AvatarFallback>{initials(datling.name)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{datling.name}</p>
          <p className="truncate text-xs text-muted-foreground">{datling.employeeId} · {datling.batch}</p>
        </div>
        <Badge variant={STATUS_VARIANT[datling.evaluationStatus]}>{datling.evaluationStatus}</Badge>
        {isLead && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
              <DropdownMenuItem
                className="text-danger focus:text-danger"
                onClick={() => setDeleteOpen(true)}
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete Datling
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
        <span>Overall Score</span>
        <span className="font-medium text-foreground">{overallScore}</span>
      </div>
      <Progress value={Math.min(100, (overallScore / TOTAL_SCORE_MAX) * 100)} className="mt-1.5" />

      <div className="mt-4 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Mentor</span>
        <span className="text-foreground">{datling.mentor}</span>
      </div>

      <DeleteDatlingDialog datling={datling} open={deleteOpen} onOpenChange={setDeleteOpen} />
    </Card>
  )
}
