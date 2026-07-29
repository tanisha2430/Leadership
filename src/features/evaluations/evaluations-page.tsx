import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ClipboardCheck, ClipboardList, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { StatCard } from '@/features/dashboard/components/stat-card'
import { AddEvaluationDialog } from '@/features/passport/components/add-evaluation-dialog'
import { useDatlingStore } from '@/store/datling-store'
import { initials, formatDate } from '@/lib/utils'
import type { Datling } from '@/lib/types'

const STATUS_VARIANT: Record<Datling['evaluationStatus'], 'success' | 'warning' | 'danger'> = {
  'up-to-date': 'success',
  due: 'warning',
  overdue: 'danger',
}

export function EvaluationsPage() {
  const datlings = useDatlingStore((s) => s.datlings)
  const navigate = useNavigate()
  const [status, setStatus] = useState('all')
  const [evaluating, setEvaluating] = useState<{ id: string; name: string } | null>(null)

  const filtered = useMemo(
    () => datlings.filter((d) => status === 'all' || d.evaluationStatus === status),
    [datlings, status],
  )

  const totalEvaluations = datlings.reduce((sum, d) => sum + d.evaluations.length, 0)
  const overdueCount = datlings.filter((d) => d.evaluationStatus === 'overdue').length
  const completionPercent = datlings.length
    ? Math.round((datlings.filter((d) => d.evaluationStatus === 'up-to-date').length / datlings.length) * 100)
    : 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Evaluations</h1>
        <p className="text-sm text-muted-foreground">Trainers submit evaluations every alternate day.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Evaluations Submitted" value={String(totalEvaluations)} icon={ClipboardList} index={0} />
        <StatCard label="Completion Rate" value={`${completionPercent}%`} icon={ClipboardCheck} index={1} />
        <StatCard label="Overdue Evaluations" value={String(overdueCount)} icon={AlertTriangle} index={2} />
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Evaluation Queue</CardTitle>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-44"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="up-to-date">Up to date</SelectItem>
              <SelectItem value="due">Due</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Datling</TableHead>
                <TableHead>Mentor</TableHead>
                <TableHead>Last Evaluation</TableHead>
                <TableHead>Latest Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((d) => {
                const last = d.evaluations[d.evaluations.length - 1]
                return (
                  <TableRow key={d.id}>
                    <TableCell onClick={() => navigate(`/passport/${d.id}`)} className="cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <Avatar className="h-7 w-7"><AvatarFallback>{initials(d.name)}</AvatarFallback></Avatar>
                        <span className="text-sm font-medium text-foreground">{d.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{d.mentor}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {last ? formatDate(last.date) : 'Never'}
                    </TableCell>
                    <TableCell className="text-sm font-medium text-foreground">
                      {last ? Math.round(last.totalScore) : '—'}
                    </TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[d.evaluationStatus]}>{d.evaluationStatus}</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="secondary" onClick={() => setEvaluating({ id: d.id, name: d.name })}>
                        Add Evaluation
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {evaluating && (
        <AddEvaluationDialog
          datlingId={evaluating.id}
          datlingName={evaluating.name}
          open={!!evaluating}
          onOpenChange={(open) => !open && setEvaluating(null)}
        />
      )}
    </div>
  )
}
