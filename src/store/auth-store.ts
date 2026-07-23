import { create } from 'zustand'
import { TOKEN_KEY } from '@/lib/api-client'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api'

interface AuthStore {
  token: string | null
  loading: boolean
  error: string | null
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: localStorage.getItem(TOKEN_KEY),
  loading: false,
  error: null,

  login: async (username, password) => {
    set({ loading: true, error: null })
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) {
        set({ loading: false, error: body.error ?? 'Login failed' })
        return false
      }
      localStorage.setItem(TOKEN_KEY, body.token)
      set({ token: body.token, loading: false, error: null })
      return true
    } catch {
      set({ loading: false, error: 'Could not reach the server' })
      return false
    }
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY)
    set({ token: null })
  },
}))
