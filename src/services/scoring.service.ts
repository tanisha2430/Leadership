import { BADGE_POINTS_PER_BADGE, type Datling, type Evaluation } from '@/lib/types'

function averageOf(evaluations: Evaluation[]): number {
  if (evaluations.length === 0) return 0
  return evaluations.reduce((sum, e) => sum + e.totalScore, 0) / evaluations.length
}

/**
 * Overall Score = average of all evaluation totals (unscaled, out of 100)
 * + Badge Points (flat per badge). No normalization — every term is added
 * as-is so the formula stays transparent.
 */
export function getOverallScore(datling: Datling): number {
  const avg = averageOf(datling.evaluations)
  const badgePoints = datling.badges.length * BADGE_POINTS_PER_BADGE
  return Math.round((avg + badgePoints) * 10) / 10
}

/** Overall Score as it stood before the most recent evaluation was submitted — used for trend. */
export function getPreviousOverallScore(datling: Datling): number {
  if (datling.evaluations.length === 0) return getOverallScore(datling)
  const avg = averageOf(datling.evaluations.slice(0, -1))
  const badgePoints = datling.badges.length * BADGE_POINTS_PER_BADGE
  return Math.round((avg + badgePoints) * 10) / 10
}

export function computeEvaluationRound(existingEvaluationCount: number): string {
  return `Day ${existingEvaluationCount * 2 + 1}`
}

/**
 * Sorts by score descending. Ties (e.g. multiple datlings with zero
 * evaluations) are broken by employeeId ascending so ranking is deterministic
 * and doesn't depend on array/insertion order (which put newest datlings first).
 */
export function compareByScoreDesc(
  scoreOf: (d: Datling) => number,
): (a: Datling, b: Datling) => number {
  return (a, b) => {
    const diff = scoreOf(b) - scoreOf(a)
    if (diff !== 0) return diff
    return a.employeeId.localeCompare(b.employeeId)
  }
}
