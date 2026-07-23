import type { Datling, ScheduleSession } from '@/lib/types'
import { computeLeaderboard } from '@/services/leaderboard.service'
import { getOverallScore, getPreviousOverallScore } from '@/services/scoring.service'

const MEDALS = ['🥇', '🥈', '🥉']

function trendLabel(delta: number) {
  if (delta > 0) return `(+${delta})`
  if (delta < 0) return `(${delta})`
  return '(—)'
}

export interface DigestBadgeAward {
  datlingName: string
  badgeLabel: string
}

export function getRecentBadgeAwards(datlings: Datling[], now: Date, withinHours = 30): DigestBadgeAward[] {
  const cutoff = now.getTime() - withinHours * 3600 * 1000
  const awards: DigestBadgeAward[] = []
  for (const d of datlings) {
    for (const badge of d.badges) {
      if (new Date(badge.awardedOn).getTime() >= cutoff) {
        awards.push({ datlingName: d.name, badgeLabel: badge.label })
      }
    }
  }
  return awards
}

export function getMostImprovedToday(datlings: Datling[]) {
  const scored = datlings
    .map((d) => ({
      name: d.name,
      delta: Math.round((getOverallScore(d) - getPreviousOverallScore(d)) * 10) / 10,
    }))
    .sort((a, b) => b.delta - a.delta)
  return scored[0]
}

export function generateDailyDigest(
  datlings: Datling[],
  dayNumber: number,
  now: Date,
  upcomingSessions: ScheduleSession[],
) {
  const leaderboard = computeLeaderboard(datlings)
  const top3 = leaderboard.slice(0, 3)
  const mostImproved = getMostImprovedToday(datlings)
  const badgeAwards = getRecentBadgeAwards(datlings, now)
  const upcoming = upcomingSessions.slice(0, 2)

  const lines: string[] = []
  lines.push(`🏆 Datling Leaderboard – Day ${dayNumber}`)

  if (top3.length === 0) {
    lines.push('')
    lines.push('No datlings yet — add one to start tracking the leaderboard.')
    return lines.join('\n')
  }

  lines.push('')
  top3.forEach((d, i) => {
    const delta = Math.round((d.currentScore - d.previousScore) * 10) / 10
    lines.push(`${MEDALS[i]} ${d.name} – ${d.currentScore} ${trendLabel(delta)}`)
  })
  if (mostImproved) {
    lines.push('')
    lines.push(`⭐ Most Improved: ${mostImproved.name} (${mostImproved.delta >= 0 ? '+' : ''}${mostImproved.delta})`)
  }

  if (badgeAwards.length > 0) {
    lines.push('')
    lines.push('🏅 New Badges Awarded:')
    for (const award of badgeAwards) {
      lines.push(`• ${award.badgeLabel} – ${award.datlingName}`)
    }
  }

  if (upcoming.length > 0) {
    lines.push('')
    lines.push('📅 Tomorrow:')
    lines.push(upcoming.map((s) => s.title).join(' & '))
  }

  return lines.join('\n')
}
