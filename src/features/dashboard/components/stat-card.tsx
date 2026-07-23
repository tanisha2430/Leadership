import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export function StatCard({
  label,
  value,
  icon: Icon,
  delta,
  deltaLabel,
  index = 0,
}: {
  label: string
  value: string
  icon: LucideIcon
  delta?: number
  deltaLabel?: string
  index?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Card className="p-5">
        <div className="flex items-start justify-between">
          <span className="text-xs font-medium text-muted-foreground">{label}</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
            <Icon className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{value}</div>
        {delta !== undefined && (
          <div
            className={cn(
              'mt-1 text-xs font-medium',
              delta > 0 ? 'text-success' : delta < 0 ? 'text-danger' : 'text-muted-foreground',
            )}
          >
            {delta > 0 ? '▲' : delta < 0 ? '▼' : '–'} {Math.abs(delta)} {deltaLabel}
          </div>
        )}
      </Card>
    </motion.div>
  )
}
