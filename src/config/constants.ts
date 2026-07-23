import type { BadgeKey } from '@/lib/types'

export const DESIGNATIONS = [
  'Software Engineer',
  'Senior Software Engineer',
  'Team Lead',
  'Mobile Lead',
  'Manager',
]

export const DEPARTMENTS = ['Engineering', 'QA', 'Mobile', 'DevOps', 'Product']

export const BADGE_DEFS: { key: BadgeKey; label: string; description: string }[] = [
  { key: 'quick-learner', label: 'Quick Learner', description: 'Rapidly grasps new concepts and tools' },
  { key: 'problem-solver', label: 'Problem Solver', description: 'Consistently finds elegant solutions' },
  { key: 'bug-hunter', label: 'Bug Hunter', description: 'Sharp eye for catching defects early' },
  { key: 'team-player', label: 'Team Player', description: 'Strong collaborator across the batch' },
  { key: 'hackathon-star', label: 'Hackathon Star', description: 'Standout performance in a hackathon' },
  { key: 'future-leader', label: 'Future Leader', description: 'Shows strong ownership and initiative' },
  { key: 'documentation-hero', label: 'Documentation Hero', description: 'Writes exceptionally clear docs' },
  { key: 'great-presenter', label: 'Great Presenter', description: 'Communicates ideas with clarity and confidence' },
]
