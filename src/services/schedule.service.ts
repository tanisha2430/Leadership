import type { ScheduleSession } from '@/lib/types'
import { api } from '@/lib/api-client'

export async function fetchSchedule(): Promise<ScheduleSession[]> {
  return api.get<ScheduleSession[]>('/schedule')
}

export function getTodaysSessions(sessions: ScheduleSession[]) {
  return sessions.filter((s) => s.status === 'today')
}

export function getUpcomingSessions(sessions: ScheduleSession[]) {
  return sessions.filter((s) => s.status === 'upcoming')
}
