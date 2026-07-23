// Converts between Prisma's underscore enum values and the frontend's
// hyphenated string-literal types, so the API response shape matches
// src/lib/types.ts exactly and the frontend needs no adapter layer.

const EVAL_STATUS_TO_CLIENT: Record<string, string> = {
  up_to_date: 'up-to-date',
  due: 'due',
  overdue: 'overdue',
}
const EVAL_STATUS_TO_DB: Record<string, string> = {
  'up-to-date': 'up_to_date',
  due: 'due',
  overdue: 'overdue',
}

const RECOMMENDATION_TO_CLIENT: Record<string, string> = {
  outstanding: 'outstanding',
  very_good: 'very-good',
  good: 'good',
  needs_improvement: 'needs-improvement',
}
const RECOMMENDATION_TO_DB: Record<string, string> = {
  outstanding: 'outstanding',
  'very-good': 'very_good',
  good: 'good',
  'needs-improvement': 'needs_improvement',
}

export function evaluationStatusToClient(v: string) {
  return EVAL_STATUS_TO_CLIENT[v] ?? v
}
export function evaluationStatusToDb(v: string) {
  return EVAL_STATUS_TO_DB[v] ?? v
}
export function recommendationToClient(v: string) {
  return RECOMMENDATION_TO_CLIENT[v] ?? v
}
export function recommendationToDb(v: string) {
  return RECOMMENDATION_TO_DB[v] ?? v
}

export function serializeEvaluation(e: any) {
  return {
    id: e.id,
    datlingId: e.datlingId,
    date: e.date.toISOString(),
    evaluationRound: e.evaluationRound,
    evaluatorName: e.evaluatorName,
    evaluatorDesignation: e.evaluatorDesignation,
    department: e.department,
    scores: e.scores,
    totalScore: e.totalScore,
    strengths: e.strengths,
    improvementAreas: e.improvementAreas,
    recommendation: recommendationToClient(e.recommendation),
  }
}

export function serializeBadge(b: any) {
  return {
    key: b.key,
    label: b.label,
    description: b.description,
    awardedOn: b.awardedOn.toISOString(),
    awardedBy: b.awardedBy,
  }
}

export function serializeDatling(d: any) {
  return {
    id: d.id,
    employeeId: d.employeeId,
    name: d.name,
    photoUrl: d.photoUrl,
    batch: d.batch,
    mentor: d.mentor,
    email: d.email,
    joinedOn: d.joinedOn.toISOString(),
    xp: d.xp,
    evaluationStatus: evaluationStatusToClient(d.evaluationStatus),
    evaluations: (d.evaluations ?? []).map(serializeEvaluation),
    badges: (d.badges ?? []).map(serializeBadge),
  }
}

function deriveSessionStatus(date: Date): 'completed' | 'today' | 'upcoming' {
  const now = new Date()
  const dayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  if (dayStart.getTime() === todayStart.getTime()) return 'today'
  return dayStart.getTime() < todayStart.getTime() ? 'completed' : 'upcoming'
}

export function serializeScheduleSession(s: any) {
  return {
    id: s.id,
    date: s.date.toISOString(),
    time: s.time,
    title: s.title,
    batch: s.batch,
    trainer: s.trainer,
    status: deriveSessionStatus(s.date),
    location: s.location,
    notes: s.notes ?? null,
  }
}

export function serializeActivityItem(a: any) {
  return {
    id: a.id,
    type: a.type,
    message: a.message,
    timestamp: a.timestamp.toISOString(),
    datlingId: a.datlingId ?? undefined,
  }
}
