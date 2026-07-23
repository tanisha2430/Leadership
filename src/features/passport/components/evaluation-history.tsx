import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { formatDate } from '@/lib/utils'
import { TOTAL_SCORE_MAX, type Evaluation } from '@/lib/types'
import { AddEvaluationDialog } from '@/features/passport/components/add-evaluation-dialog'
import { DeleteEvaluationDialog } from '@/features/passport/components/delete-evaluation-dialog'
import { RecommendationStars } from '@/features/passport/components/recommendation-picker'

export function EvaluationHistory({ datlingId, evaluations }: { datlingId: string; evaluations: Evaluation[] }) {
  const [addOpen, setAddOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<Evaluation | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Evaluation | null>(null)
  const chartData = evaluations.map((e) => ({
    round: e.evaluationRound,
    score: Math.round(e.totalScore),
    date: formatDate(e.date),
  }))

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Evaluation History</CardTitle>
        <Button size="sm" onClick={() => setAddOpen(true)}>
          <Plus className="h-3.5 w-3.5" /> Add Evaluation
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {chartData.length > 0 ? (
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="round" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                <YAxis domain={[0, TOTAL_SCORE_MAX]} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={2} dot={{ r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No evaluations submitted yet.</p>
        )}

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Passport History
          </p>
          <div className="space-y-4">
            {[...evaluations].reverse().map((ev, i, arr) => (
              <div key={ev.id} className="group">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{ev.evaluationRound}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(ev.date, 'long')}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <RecommendationStars recommendation={ev.recommendation} />
                    <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setEditTarget(ev)}>
                        <Pencil className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-danger hover:text-danger"
                        onClick={() => setDeleteTarget(ev)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Evaluator</p>
                    <p className="text-sm font-medium text-foreground">{ev.evaluatorName}</p>
                    <p className="text-xs text-muted-foreground">{ev.evaluatorDesignation || '—'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Score</p>
                    <p className="text-sm font-semibold text-foreground">{Math.round(ev.totalScore)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Strength</p>
                    <p className="text-sm text-foreground">{ev.strengths || 'None'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Needs Improvement</p>
                    <p className="text-sm text-foreground">{ev.improvementAreas || 'None'}</p>
                  </div>
                </div>

                {i < arr.length - 1 && <Separator className="mt-4" />}
              </div>
            ))}
            {evaluations.length === 0 && (
              <p className="text-sm text-muted-foreground">No evaluations submitted yet.</p>
            )}
          </div>
        </div>
      </CardContent>

      <AddEvaluationDialog datlingId={datlingId} open={addOpen} onOpenChange={setAddOpen} />
      {editTarget && (
        <AddEvaluationDialog
          datlingId={datlingId}
          evaluation={editTarget}
          open={!!editTarget}
          onOpenChange={(open) => !open && setEditTarget(null)}
        />
      )}
      {deleteTarget && (
        <DeleteEvaluationDialog
          datlingId={datlingId}
          evaluation={deleteTarget}
          open={!!deleteTarget}
          onOpenChange={(open) => !open && setDeleteTarget(null)}
        />
      )}
    </Card>
  )
}
