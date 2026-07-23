export const EVALUATION_CATEGORIES = [
  { key: 'technicalUnderstanding', label: 'Technical Understanding', weight: 20 },
  { key: 'problemSolving', label: 'Problem Solving', weight: 10 },
  { key: 'learningAgility', label: 'Learning Agility', weight: 10 },
  { key: 'communication', label: 'Communication', weight: 10 },
  { key: 'ownership', label: 'Ownership', weight: 10 },
  { key: 'participation', label: 'Participation', weight: 10 },
  { key: 'teamwork', label: 'Teamwork', weight: 10 },
  { key: 'codeQuality', label: 'Code Quality', weight: 5 },
  { key: 'presentation', label: 'Presentation Skills', weight: 5 },
  { key: 'professionalism', label: 'Professionalism', weight: 10 },
] as const

export type EvaluationCategoryKey = (typeof EVALUATION_CATEGORIES)[number]['key']

export const TOTAL_SCORE_MAX = EVALUATION_CATEGORIES.reduce((sum, c) => sum + c.weight, 0)

export interface CategoryMark {
  given: number
  remark: string
}

export type EvaluationScores = Record<EvaluationCategoryKey, CategoryMark>

export const RECOMMENDATIONS = [
  { key: 'outstanding', label: 'Outstanding', stars: 4 },
  { key: 'very-good', label: 'Very Good', stars: 3 },
  { key: 'good', label: 'Good', stars: 2 },
  { key: 'needs-improvement', label: 'Needs Improvement', stars: 1 },
] as const

export type RecommendationKey = (typeof RECOMMENDATIONS)[number]['key']

export interface Evaluation {
  id: string
  datlingId: string
  date: string
  evaluationRound: string
  evaluatorName: string
  evaluatorDesignation: string
  department: string
  scores: EvaluationScores
  totalScore: number
  strengths: string
  improvementAreas: string
  recommendation: RecommendationKey
}

export type BadgeKey =
  | 'quick-learner'
  | 'problem-solver'
  | 'bug-hunter'
  | 'team-player'
  | 'hackathon-star'
  | 'future-leader'
  | 'documentation-hero'
  | 'great-presenter'

export interface Badge {
  key: BadgeKey
  label: string
  description: string
  awardedOn: string
  awardedBy: string
}

export type EvaluationStatus = 'up-to-date' | 'due' | 'overdue'

export interface Datling {
  id: string
  employeeId: string
  name: string
  photoUrl: string | null
  batch: string
  mentor: string
  email: string
  joinedOn: string
  xp: number
  evaluationStatus: EvaluationStatus
  evaluations: Evaluation[]
  badges: Badge[]
}

export const BADGE_POINTS_PER_BADGE = 2

export interface RankedDatling extends Datling {
  rank: number
  previousRank: number
  trend: 'up' | 'down' | 'same'
  currentScore: number
  previousScore: number
}

export interface ScheduleSession {
  id: string
  date: string
  time: string
  title: string
  batch: string
  trainer: string
  status: 'completed' | 'today' | 'upcoming'
  location: string
  notes: string | null
}

export interface ActivityItem {
  id: string
  type: 'evaluation' | 'badge' | 'datling-added'
  message: string
  timestamp: string
  datlingId?: string
}
