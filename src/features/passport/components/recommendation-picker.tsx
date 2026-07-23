import { Star } from 'lucide-react'
import { RECOMMENDATIONS, type RecommendationKey } from '@/lib/types'
import { cn } from '@/lib/utils'

export function RecommendationPicker({
  value,
  onChange,
  labelledBy,
}: {
  value: RecommendationKey
  onChange: (value: RecommendationKey) => void
  labelledBy?: string
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-labelledby={labelledBy}>
      {RECOMMENDATIONS.map((rec) => (
        <button
          key={rec.key}
          type="button"
          onClick={() => onChange(rec.key)}
          className={cn(
            'flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors',
            value === rec.key
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border text-muted-foreground hover:bg-surface-hover',
          )}
        >
          <span className="flex items-center">
            {Array.from({ length: rec.stars }, (_, i) => (
              <Star key={i} className="h-3 w-3 fill-current" />
            ))}
          </span>
          {rec.label}
        </button>
      ))}
    </div>
  )
}

export function RecommendationStars({ recommendation }: { recommendation: RecommendationKey }) {
  const rec = RECOMMENDATIONS.find((r) => r.key === recommendation)
  if (!rec) return null
  return (
    <span className="flex items-center gap-0.5 text-yellow-500">
      {Array.from({ length: rec.stars }, (_, i) => (
        <Star key={i} className="h-3 w-3 fill-current" />
      ))}
    </span>
  )
}
