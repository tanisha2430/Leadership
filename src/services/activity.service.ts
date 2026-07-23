import type { ActivityItem } from '@/lib/types'
import { api } from '@/lib/api-client'

export async function fetchActivity(): Promise<ActivityItem[]> {
  return api.get<ActivityItem[]>('/activity')
}
