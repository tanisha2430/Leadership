import type { Datling, RankedDatling } from '@/lib/types'
import { compareByScoreDesc, getOverallScore, getPreviousOverallScore } from '@/services/scoring.service'

function rankBy(datlings: Datling[], scoreOf: (d: Datling) => number) {
  return [...datlings]
    .sort(compareByScoreDesc(scoreOf))
    .map((d, i) => ({ id: d.id, rank: i + 1 }))
}

export function computeLeaderboard(datlings: Datling[], batch?: string): RankedDatling[] {
  const pool = batch && batch !== 'all' ? datlings.filter((d) => d.batch === batch) : datlings
  const currentRanks = rankBy(pool, getOverallScore)
  const previousRanks = rankBy(pool, getPreviousOverallScore)
  const previousRankMap = new Map(previousRanks.map((r) => [r.id, r.rank]))

  return currentRanks.map(({ id, rank }) => {
    const datling = pool.find((d) => d.id === id)!
    const previousRank = previousRankMap.get(id) ?? rank
    const trend: RankedDatling['trend'] =
      previousRank > rank ? 'up' : previousRank < rank ? 'down' : 'same'
    return {
      ...datling,
      rank,
      previousRank,
      trend,
      currentScore: getOverallScore(datling),
      previousScore: getPreviousOverallScore(datling),
    }
  })
}
