import { create } from 'zustand'
import { TOKEN_KEY } from '@/lib/api-client'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api'

export type Role = 'lead' | 'datling'

function decodeRole(token: string | null): Role | null {
  if (!token) return null
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return payload.role === 'lead' || payload.role === 'datling' ? payload.role : null
  } catch {
    return null
  }
}

interface AuthStore {
  token: string | null
  role: Role | null
  loading: boolean
  error: string | null
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
}

const initialToken = localStorage.getItem(TOKEN_KEY)

export const useAuthStore = create<AuthStore>((set) => ({
  token: initialToken,
  role: decodeRole(initialToken),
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
      set({ token: body.token, role: decodeRole(body.token), loading: false, error: null })
      return true
    } catch {
      set({ loading: false, error: 'Could not reach the server' })
      return false
    }
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY)
    set({ token: null, role: null })
  },
}))
