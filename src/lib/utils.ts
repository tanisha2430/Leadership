import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function formatDate(date: string, style: 'short' | 'long' = 'short') {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    month: style === 'short' ? 'short' : 'long',
    day: 'numeric',
    year: style === 'long' ? 'numeric' : undefined,
  })
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

// The batch's onboarding kicked off 27 Jul 2026 — "Day N" throughout the app
// counts from this fixed date, not from any individual datling's join date.
export const PROGRAM_START_DATE = new Date('2026-07-27T00:00:00')

export function getProgramDayNumber(): number {
  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)
  const start = new Date(PROGRAM_START_DATE)
  start.setHours(0, 0, 0, 0)
  return Math.max(1, Math.floor((todayStart.getTime() - start.getTime()) / 86400000) + 1)
}
