import { create } from 'zustand'
import type { Badge, Datling, Evaluation } from '@/lib/types'
import { api } from '@/lib/api-client'

export type NewDatlingInput = Omit<Datling, 'id' | 'employeeId' | 'evaluations' | 'badges'>
export type NewEvaluationInput = Omit<Evaluation, 'id' | 'datlingId'>
export type NewBadgeInput = Badge

interface DatlingStore {
  datlings: Datling[]
  loading: boolean
  initialized: boolean
  error: string | null
  init: () => Promise<void>
  addDatling: (input: NewDatlingInput) => Promise<Datling>
  deleteDatling: (id: string) => Promise<void>
  updateDatling: (id: string, patch: Partial<Datling>) => Promise<void>
  addEvaluation: (id: string, evaluation: NewEvaluationInput) => Promise<void>
  updateEvaluation: (id: string, evaluationId: string, patch: Partial<NewEvaluationInput>) => Promise<void>
  deleteEvaluation: (id: string, evaluationId: string) => Promise<void>
  awardBadge: (id: string, badge: NewBadgeInput) => Promise<void>
  deleteBadge: (id: string, badgeKey: string) => Promise<void>
}

function replaceDatling(datlings: Datling[], updated: Datling) {
  return datlings.map((d) => (d.id === updated.id ? updated : d))
}

export const useDatlingStore = create<DatlingStore>((set, get) => ({
  datlings: [],
  loading: false,
  initialized: false,
  error: null,

  init: async () => {
    if (get().initialized || get().loading) return
    set({ loading: true, error: null })
    try {
      const datlings = await api.get<Datling[]>('/datlings')
      set({ datlings, loading: false, initialized: true })
    } catch (err) {
      set({ loading: false, error: err instanceof Error ? err.message : 'Failed to load datlings' })
    }
  },

  addDatling: async (input) => {
    const created = await api.post<Datling>('/datlings', input)
    set((state) => ({ datlings: [created, ...state.datlings] }))
    return created
  },

  deleteDatling: async (id) => {
    await api.delete(`/datlings/${id}`)
    set((state) => ({ datlings: state.datlings.filter((d) => d.id !== id) }))
  },

  updateDatling: async (id, patch) => {
    const updated = await api.patch<Datling>(`/datlings/${id}`, patch)
    set((state) => ({ datlings: replaceDatling(state.datlings, updated) }))
  },

  addEvaluation: async (id, evaluation) => {
    const updated = await api.post<Datling>(`/datlings/${id}/evaluations`, evaluation)
    set((state) => ({ datlings: replaceDatling(state.datlings, updated) }))
  },

  updateEvaluation: async (id, evaluationId, patch) => {
    const updated = await api.patch<Datling>(`/datlings/${id}/evaluations/${evaluationId}`, patch)
    set((state) => ({ datlings: replaceDatling(state.datlings, updated) }))
  },

  deleteEvaluation: async (id, evaluationId) => {
    const updated = await api.delete<Datling>(`/datlings/${id}/evaluations/${evaluationId}`)
    set((state) => ({ datlings: replaceDatling(state.datlings, updated) }))
  },

  awardBadge: async (id, badge) => {
    const updated = await api.post<Datling>(`/datlings/${id}/badges`, badge)
    set((state) => ({ datlings: replaceDatling(state.datlings, updated) }))
  },

  deleteBadge: async (id, badgeKey) => {
    const updated = await api.delete<Datling>(`/datlings/${id}/badges/${badgeKey}`)
    set((state) => ({ datlings: replaceDatling(state.datlings, updated) }))
  },
}))
