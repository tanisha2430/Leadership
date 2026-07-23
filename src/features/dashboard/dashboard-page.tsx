import { useMemo } from 'react'
import { Users, Trophy, TrendingUp, Star } from 'lucide-react'
import { StatCard } from '@/features/dashboard/components/stat-card'
import { SessionCard } from '@/features/dashboard/components/session-card'
import { QuickActions } from '@/features/dashboard/components/quick-actions'
import { LatestEvaluations } from '@/features/dashboard/components/latest-evaluations'
import { RecentActivity } from '@/features/dashboard/components/recent-activity'
import { useDatlingStore } from '@/store/datling-store'
import { useScheduleStore } from '@/store/schedule-store'
import { useActivityStore } from '@/store/activity-store'
import { computeLeaderboard } from '@/services/leaderboard.service'
import { getOverallScore } from '@/services/scoring.service'

export function DashboardPage() {
  const datlings = useDatlingStore((s) => s.datlings)
  const sessions = useScheduleStore((s) => s.sessions)
  const activity = useActivityStore((s) => s.items)

  const leaderboard = useMemo(() => computeLeaderboard(datlings), [datlings])
  const topPerformer = leaderboard.find((d) => d.evaluations.length > 0)
  const averageScore = useMemo(
    () =>
      datlings.length
        ? Math.round((datlings.reduce((sum, d) => sum + getOverallScore(d), 0) / datlings.length) * 10) / 10
        : 0,
    [datlings],
  )

  const todaySessions = sessions.filter((s) => s.status === 'today')
  const upcomingSessions = sessions.filter((s) => s.status === 'upcoming').slice(0, 2)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Overview of Fresher Batch 2026 onboarding progress.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Datlings" value={String(datlings.length)} icon={Users} index={0} />
        <StatCard label="Average Batch Score" value={averageScore.toFixed(1)} icon={TrendingUp} index={1} />
        <StatCard
          label="Top Performer"
          value={topPerformer ? topPerformer.name : 'Yet to be decided'}
          icon={Trophy}
          index={2}
        />
        <StatCard
          label="Today's Sessions"
          value={String(todaySessions.length)}
          icon={Star}
          index={3}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <SessionCard title="Today's Session" sessions={todaySessions} emptyLabel="No sessions scheduled today." />
        <SessionCard title="Upcoming Sessions" sessions={upcomingSessions} emptyLabel="Nothing scheduled yet." />
        <QuickActions />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <LatestEvaluations datlings={datlings} />
        <RecentActivity items={activity} now={new Date()} />
      </div>
    </div>
  )
}
