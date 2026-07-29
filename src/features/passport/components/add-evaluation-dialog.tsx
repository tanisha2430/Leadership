import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  EVALUATION_CATEGORIES,
  TOTAL_SCORE_MAX,
  type CategoryMark,
  type Evaluation,
  type EvaluationCategoryKey,
  type EvaluationScores,
  type RecommendationKey,
} from '@/lib/types'
import { useDatlingStore } from '@/store/datling-store'
import { computeEvaluationRound } from '@/services/scoring.service'
import { RecommendationPicker } from '@/features/passport/components/recommendation-picker'

function emptyScores(): EvaluationScores {
  return Object.fromEntries(
    EVALUATION_CATEGORIES.map((c) => [c.key, { given: 0, remark: '' }]),
  ) as EvaluationScores
}

function toDateInputValue(iso: string) {
  const d = new Date(iso)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function AddEvaluationDialog({
  datlingId,
  datlingName,
  evaluation,
  open,
  onOpenChange,
}: {
  datlingId: string
  datlingName: string
  evaluation?: Evaluation
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const isEditing = !!evaluation
  const addEvaluation = useDatlingStore((s) => s.addEvaluation)
  const updateEvaluation = useDatlingStore((s) => s.updateEvaluation)
  const existingEvalCount = useDatlingStore(
    (s) => s.datlings.find((d) => d.id === datlingId)?.evaluations.length ?? 0,
  )

  const evaluationRound = evaluation?.evaluationRound ?? computeEvaluationRound(existingEvalCount)

  const [date, setDate] = useState(toDateInputValue(evaluation?.date ?? new Date().toISOString()))
  const [evaluatorName, setEvaluatorName] = useState(evaluation?.evaluatorName ?? '')
  const [evaluatorDesignation, setEvaluatorDesignation] = useState(evaluation?.evaluatorDesignation ?? '')
  const [department, setDepartment] = useState(evaluation?.department ?? '')
  const [scores, setScores] = useState<EvaluationScores>(evaluation?.scores ?? emptyScores())
  const [strengths, setStrengths] = useState(evaluation?.strengths ?? '')
  const [improvementAreas, setImprovementAreas] = useState(evaluation?.improvementAreas ?? '')
  const [recommendation, setRecommendation] = useState<RecommendationKey>(evaluation?.recommendation ?? 'good')
  const [submitting, setSubmitting] = useState(false)

  function setMark(key: EvaluationCategoryKey, max: number, patch: Partial<CategoryMark>) {
    setScores((prev) => {
      const current = prev[key]
      const next: CategoryMark = { ...current, ...patch }
      if (patch.given !== undefined) {
        next.given = Math.max(0, Math.min(max, patch.given))
      }
      return { ...prev, [key]: next }
    })
  }

  const total = Math.round(Object.values(scores).reduce((sum, v) => sum + v.given, 0) * 10) / 10

  function reset() {
    setDate(toDateInputValue(new Date().toISOString()))
    setEvaluatorName('')
    setEvaluatorDesignation('')
    setDepartment('')
    setScores(emptyScores())
    setStrengths('')
    setImprovementAreas('')
    setRecommendation('good')
  }

  async function handleSubmit() {
    if (!evaluatorName.trim()) {
      toast.error('Evaluator name is required')
      return
    }

    const payload = {
      date: new Date(`${date}T09:00:00`).toISOString(),
      evaluationRound,
      evaluatorName,
      evaluatorDesignation,
      department,
      scores,
      totalScore: total,
      strengths,
      improvementAreas,
      recommendation,
    }

    setSubmitting(true)
    try {
      if (isEditing && evaluation) {
        await updateEvaluation(datlingId, evaluation.id, payload)
        toast.success('Evaluation updated')
      } else {
        await addEvaluation(datlingId, payload)
        toast.success('Evaluation submitted')
        reset()
      }
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save evaluation')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Edit Evaluation' : 'Add Evaluation'} — {datlingName}
          </DialogTitle>
          <DialogDescription>
            {evaluationRound} · Total: {total} / {TOTAL_SCORE_MAX}
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[28rem] space-y-5 overflow-y-auto p-1 scrollbar-thin">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              General Information
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label htmlFor="eval-evaluator-name">Evaluator Name</Label>
                <Input id="eval-evaluator-name" value={evaluatorName} onChange={(e) => setEvaluatorName(e.target.value)} />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="eval-designation">Designation</Label>
                <Input
                  id="eval-designation"
                  value={evaluatorDesignation}
                  onChange={(e) => setEvaluatorDesignation(e.target.value)}
                  placeholder="e.g. Senior Software Engineer"
                />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="eval-department">Department</Label>
                <Input
                  id="eval-department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="e.g. Engineering"
                />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="eval-date">Date</Label>
                <Input id="eval-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Evaluation Parameters
            </p>
            <div className="space-y-2">
              <div className="grid grid-cols-[1fr_5rem_1fr] gap-2 px-0.5 text-xs font-medium text-muted-foreground">
                <span>Category</span>
                <span>Given</span>
                <span>Remarks</span>
              </div>
              <div className="space-y-2">
                {EVALUATION_CATEGORIES.map((cat) => (
                  <div key={cat.key} className="grid grid-cols-[1fr_5rem_1fr] items-center gap-2">
                    <span className="text-sm text-foreground">
                      {cat.label} <span className="text-xs text-muted-foreground">(max {cat.weight})</span>
                    </span>
                    <Input
                      type="number"
                      min={0}
                      max={cat.weight}
                      value={scores[cat.key].given || ''}
                      placeholder="0"
                      aria-label={`${cat.label} — given marks, out of ${cat.weight}`}
                      onChange={(e) => setMark(cat.key, cat.weight, { given: Number(e.target.value) || 0 })}
                    />
                    <Input
                      placeholder="Remarks"
                      value={scores[cat.key].remark}
                      aria-label={`${cat.label} — remarks`}
                      onChange={(e) => setMark(cat.key, cat.weight, { remark: e.target.value })}
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between rounded-md bg-muted px-3 py-2 text-sm font-semibold text-foreground">
                <span>Total</span>
                <span>{total} / {TOTAL_SCORE_MAX}</span>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Trainer Feedback
            </p>
            <div className="space-y-3">
              <div className="grid gap-1.5">
                <Label htmlFor="eval-strengths">Strengths</Label>
                <Textarea
                  id="eval-strengths"
                  value={strengths}
                  onChange={(e) => setStrengths(e.target.value)}
                  placeholder="What stood out this round…"
                />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="eval-improvement">Areas of Improvement</Label>
                <Textarea
                  id="eval-improvement"
                  value={improvementAreas}
                  onChange={(e) => setImprovementAreas(e.target.value)}
                  placeholder="What to focus on next, or 'None'…"
                />
              </div>
              <div className="grid gap-1.5">
                <Label id="eval-recommendation-label">Trainer Recommendation</Label>
                <RecommendationPicker
                  value={recommendation}
                  onChange={setRecommendation}
                  labelledBy="eval-recommendation-label"
                />
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={submitting}>Cancel</Button>
          <Button onClick={handleSubmit} loading={submitting}>{isEditing ? 'Save changes' : 'Submit evaluation'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
