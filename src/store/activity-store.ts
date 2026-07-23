import { create } from 'zustand'
import type { ActivityItem } from '@/lib/types'
import { fetchActivity } from '@/services/activity.service'

interface ActivityStore {
  items: ActivityItem[]
  loading: boolean
  initialized: boolean
  init: () => Promise<void>
}

export const useActivityStore = create<ActivityStore>((set, get) => ({
  items: [],
  loading: false,
  initialized: false,

  init: async () => {
    if (get().initialized || get().loading) return
    set({ loading: true })
    const items = await fetchActivity()
    set({ items, loading: false, initialized: true })
  },
}))
