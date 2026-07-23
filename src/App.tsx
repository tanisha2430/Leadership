import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AppShell } from '@/components/layout/app-shell'
import { AppDataBoot } from '@/components/app-data-boot'
import { DashboardPage } from '@/features/dashboard/dashboard-page'
import { DatlingsPage } from '@/features/datlings/datlings-page'
import { LeaderboardPage } from '@/features/leaderboard/leaderboard-page'
import { PassportPage } from '@/features/passport/passport-page'
import { EvaluationsPage } from '@/features/evaluations/evaluations-page'
import { SchedulePage } from '@/features/schedule/schedule-page'
import { SettingsPage } from '@/features/settings/settings-page'
import { LoginPage } from '@/features/auth/login-page'
import { useAuthStore } from '@/store/auth-store'

export default function App() {
  const token = useAuthStore((s) => s.token)

  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors />
      {!token ? (
        <LoginPage />
      ) : (
        <AppDataBoot>
          <Routes>
            <Route element={<AppShell />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/datlings" element={<DatlingsPage />} />
              <Route path="/leaderboard" element={<LeaderboardPage />} />
              <Route path="/passport/:id" element={<PassportPage />} />
              <Route path="/evaluations" element={<EvaluationsPage />} />
              <Route path="/schedule" element={<SchedulePage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
          </Routes>
        </AppDataBoot>
      )}
    </BrowserRouter>
  )
}
