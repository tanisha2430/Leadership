import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Crown } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { initials, cn } from '@/lib/utils'
import type { RankedDatling } from '@/lib/types'

const PODIUM_STYLES = [
  { order: 2, height: 'h-40', ring: 'ring-slate-400/50', badge: 'bg-slate-400 text-white', medal: '🥈' },
  { order: 1, height: 'h-52', ring: 'ring-yellow-400/60', badge: 'bg-yellow-400 text-yellow-950', medal: '🥇' },
  { order: 3, height: 'h-32', ring: 'ring-amber-600/50', badge: 'bg-amber-600 text-white', medal: '🥉' },
]

export function Podium({ top3 }: { top3: RankedDatling[] }) {
  const navigate = useNavigate()
  if (top3.length < 3) return null

  const arranged = [top3[1], top3[0], top3[2]]

  return (
    <div className="flex items-end justify-center gap-4 pb-2 pt-6">
      {arranged.map((datling, i) => {
        const style = PODIUM_STYLES[i]
        const hasEvaluations = datling.evaluations.length > 0
        return (
          <motion.button
            key={datling.id}
            layout
            layoutId={`podium-${datling.id}`}
            onClick={() => navigate(`/passport/${datling.id}`)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex w-40 flex-col items-center gap-3"
          >
            {style.order === 1 && <Crown className="h-5 w-5 text-yellow-500" />}
            <div className={cn('relative rounded-full ring-4', style.ring)}>
              <Avatar className="h-16 w-16">
                <AvatarFallback className="text-base">{initials(datling.name)}</AvatarFallback>
              </Avatar>
              <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full text-xs">
                {style.medal}
              </span>
            </div>
            <div className="text-center">
              <p className="truncate text-sm font-semibold text-foreground">{datling.name}</p>
              <p className="text-xs text-muted-foreground">{datling.batch}</p>
            </div>
            <div
              className={cn(
                'flex w-full flex-col items-center justify-center gap-1 rounded-t-lg border border-border bg-surface',
                style.height,
              )}
            >
              {hasEvaluations ? (
                <span className={cn('rounded-full px-2 py-0.5 text-xs font-semibold', style.badge)}>
                  #{datling.rank}
                </span>
              ) : (
                <span className="rounded-full bg-muted px-2 py-0.5 text-center text-[10px] font-medium leading-tight text-muted-foreground">
                  Yet to be decided
                </span>
              )}
              <span className="text-2xl font-bold text-foreground">{datling.currentScore}</span>
              <span className="text-xs text-muted-foreground">{datling.xp.toLocaleString()} XP</span>
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}
