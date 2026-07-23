import { create } from 'zustand'
import type { ScheduleSession } from '@/lib/types'
import { fetchSchedule } from '@/services/schedule.service'
import { api } from '@/lib/api-client'

export type NewScheduleSessionInput = Omit<ScheduleSession, 'id' | 'status'>

interface ScheduleStore {
  sessions: ScheduleSession[]
  loading: boolean
  initialized: boolean
  init: () => Promise<void>
  createSession: (input: NewScheduleSessionInput) => Promise<void>
  updateSession: (id: string, patch: Partial<NewScheduleSessionInput>) => Promise<void>
  deleteSession: (id: string) => Promise<void>
}

export const useScheduleStore = create<ScheduleStore>((set, get) => ({
  sessions: [],
  loading: false,
  initialized: false,

  init: async () => {
    if (get().initialized || get().loading) return
    set({ loading: true })
    const sessions = await fetchSchedule()
    set({ sessions, loading: false, initialized: true })
  },

  createSession: async (input) => {
    const created = await api.post<ScheduleSession>('/schedule', input)
    set((state) => ({
      sessions: [...state.sessions, created].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    }))
  },

  updateSession: async (id, patch) => {
    const updated = await api.patch<ScheduleSession>(`/schedule/${id}`, patch)
    set((state) => ({
      sessions: state.sessions
        .map((s) => (s.id === id ? updated : s))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    }))
  },

  deleteSession: async (id) => {
    await api.delete(`/schedule/${id}`)
    set((state) => ({ sessions: state.sessions.filter((s) => s.id !== id) }))
  },
}))
