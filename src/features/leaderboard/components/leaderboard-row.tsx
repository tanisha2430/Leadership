import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowUp, ArrowDown, Minus } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { initials, cn } from '@/lib/utils'
import type { RankedDatling } from '@/lib/types'

const STATUS_VARIANT: Record<RankedDatling['evaluationStatus'], 'success' | 'warning' | 'danger'> = {
  'up-to-date': 'success',
  due: 'warning',
  overdue: 'danger',
}

export function LeaderboardRow({ datling }: { datling: RankedDatling }) {
  const navigate = useNavigate()
  const rankDelta = datling.previousRank - datling.rank
  const hasEvaluations = datling.evaluations.length > 0

  return (
    <motion.button
      layout
      layoutId={`row-${datling.id}`}
      onClick={() => navigate(`/passport/${datling.id}`)}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="grid w-full grid-cols-[5.5rem_1fr_5rem_4rem_4rem_5rem_6rem] items-center gap-3 rounded-md px-3 py-2.5 text-left transition-colors hover:bg-surface-hover"
    >
      {hasEvaluations ? (
        <span className="text-sm font-semibold text-muted-foreground">#{datling.rank}</span>
      ) : (
        <span className="text-xs leading-tight text-muted-foreground">Yet to be decided</span>
      )}

      <div className="flex items-center gap-2.5 min-w-0">
        <Avatar className="h-8 w-8">
          <AvatarFallback>{initials(datling.name)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">{datling.name}</p>
          <p className="truncate text-xs text-muted-foreground">{datling.batch}</p>
        </div>
      </div>

      <span className="text-sm font-semibold text-foreground">{datling.currentScore}</span>

      <span
        className={cn(
          'flex items-center gap-1 text-xs font-medium',
          datling.trend === 'up' ? 'text-success' : datling.trend === 'down' ? 'text-danger' : 'text-muted-foreground',
        )}
      >
        {datling.trend === 'up' && <ArrowUp className="h-3 w-3" />}
        {datling.trend === 'down' && <ArrowDown className="h-3 w-3" />}
        {datling.trend === 'same' ? <Minus className="h-3 w-3" /> : Math.abs(rankDelta)}
      </span>

      <span className="text-xs text-muted-foreground">{datling.xp.toLocaleString()} XP</span>

      <span className="text-xs text-muted-foreground">
        {datling.badges.length} {datling.badges.length === 1 ? 'badge' : 'badges'}
      </span>

      <Badge variant={STATUS_VARIANT[datling.evaluationStatus]}>{datling.evaluationStatus}</Badge>
    </motion.button>
  )
}
