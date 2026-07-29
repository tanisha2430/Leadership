import { useMemo } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { ProfileHeader } from '@/features/passport/components/profile-header'
import { EvaluationHistory } from '@/features/passport/components/evaluation-history'
import { BadgesGrid } from '@/features/passport/components/badges-grid'
import { useDatlingStore } from '@/store/datling-store'
import { computeLeaderboard } from '@/services/leaderboard.service'

export function PassportPage() {
  const { id } = useParams<{ id: string }>()
  const datlings = useDatlingStore((s) => s.datlings)

  const ranked = useMemo(() => computeLeaderboard(datlings), [datlings])
  const datling = ranked.find((d) => d.id === id)

  if (!id || !datling) return <Navigate to="/datlings" replace />

  return (
    <div className="space-y-6">
      <ProfileHeader datling={datling} />

      <Tabs defaultValue="evaluations">
        <TabsList>
          <TabsTrigger value="evaluations">Evaluations</TabsTrigger>
          <TabsTrigger value="badges">Badges</TabsTrigger>
        </TabsList>

        <TabsContent value="evaluations">
          <EvaluationHistory datlingId={datling.id} datlingName={datling.name} evaluations={datling.evaluations} />
        </TabsContent>
        <TabsContent value="badges">
          <BadgesGrid datlingId={datling.id} badges={datling.badges} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
