import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { initials, formatDate } from '@/lib/utils'
import type { Datling } from '@/lib/types'

export function LatestEvaluations({ datlings }: { datlings: Datling[] }) {
  const navigate = useNavigate()

  const latest = [...datlings]
    .flatMap((d) => {
      const last = d.evaluations[d.evaluations.length - 1]
      return last ? [{ datling: d, evaluation: last }] : []
    })
    .sort((a, b) => new Date(b.evaluation.date).getTime() - new Date(a.evaluation.date).getTime())
    .slice(0, 6)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Latest Evaluations</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
        {latest.map(({ datling, evaluation }) => (
          <button
            key={evaluation.id}
            onClick={() => navigate(`/passport/${datling.id}`)}
            className="flex w-full items-center gap-3 rounded-md p-2 text-left transition-colors hover:bg-surface-hover"
          >
            <Avatar className="h-8 w-8">
              <AvatarFallback>{initials(datling.name)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{datling.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                by {evaluation.evaluatorName} · {formatDate(evaluation.date)}
              </p>
            </div>
            <Badge variant={evaluation.totalScore >= 80 ? 'success' : evaluation.totalScore >= 60 ? 'default' : 'warning'}>
              {Math.round(evaluation.totalScore)}
            </Badge>
          </button>
        ))}
      </CardContent>
    </Card>
  )
}
