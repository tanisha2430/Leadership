import { useEffect } from 'react'
import { Loader2, AlertTriangle } from 'lucide-react'
import { useDatlingStore } from '@/store/datling-store'
import { useScheduleStore } from '@/store/schedule-store'
import { useActivityStore } from '@/store/activity-store'

export function AppDataBoot({ children }: { children: React.ReactNode }) {
  const initDatlings = useDatlingStore((s) => s.init)
  const datlingsInitialized = useDatlingStore((s) => s.initialized)
  const datlingsError = useDatlingStore((s) => s.error)
  const initSchedule = useScheduleStore((s) => s.init)
  const initActivity = useActivityStore((s) => s.init)

  useEffect(() => {
    initDatlings()
    initSchedule()
    initActivity()
  }, [initDatlings, initSchedule, initActivity])

  if (datlingsError) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-3 bg-background text-center">
        <AlertTriangle className="h-8 w-8 text-danger" />
        <p className="text-sm font-medium text-foreground">Couldn't reach the Datling TMS API</p>
        <p className="max-w-sm text-xs text-muted-foreground">{datlingsError}</p>
        <p className="text-xs text-muted-foreground">
          Make sure the backend is running (cd server && npm run dev) and VITE_API_URL is set correctly.
        </p>
      </div>
    )
  }

  if (!datlingsInitialized) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return <>{children}</>
}
