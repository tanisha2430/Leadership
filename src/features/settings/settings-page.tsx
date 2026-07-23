import { useMemo } from 'react'
import { Moon, Sun, FileSpreadsheet, FileDown } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useTheme } from '@/hooks/use-theme'
import { useDatlingStore } from '@/store/datling-store'
import { exportExcel, downloadBatchReportPdf } from '@/services/pdf.service'

export function SettingsPage() {
  const { theme, toggle } = useTheme()
  const datlings = useDatlingStore((s) => s.datlings)
  const batches = useMemo(() => Array.from(new Set(datlings.map((d) => d.batch))).sort(), [datlings])
  const mentors = useMemo(() => Array.from(new Set(datlings.map((d) => d.mentor))).sort(), [datlings])

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Preferences for this trainer workspace.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Switch between light and dark themes.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {theme === 'dark' ? <Moon className="h-4 w-4 text-muted-foreground" /> : <Sun className="h-4 w-4 text-muted-foreground" />}
            <Label htmlFor="theme-switch">Dark mode</Label>
          </div>
          <Switch id="theme-switch" checked={theme === 'dark'} onCheckedChange={toggle} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Batches</CardTitle>
          <CardDescription>
            Derived from your datlings — create a new batch by typing its name in the Batch field on Add/Edit Datling.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {batches.length === 0 ? (
            <p className="text-sm text-muted-foreground">No batches yet — add a datling to create the first one.</p>
          ) : (
            batches.map((b) => <Badge key={b} variant="secondary">{b}</Badge>)
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Mentors</CardTitle>
          <CardDescription>Every mentor currently assigned to at least one datling.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {mentors.length === 0 ? (
            <p className="text-sm text-muted-foreground">No mentors yet — add a datling to assign one.</p>
          ) : (
            mentors.map((m) => <Badge key={m} variant="secondary">{m}</Badge>)
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Exports</CardTitle>
          <CardDescription>Generate reports for sharing outside the dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Batch Report PDF</span>
            <Button
              variant="secondary"
              size="sm"
              disabled={batches.length === 0}
              onClick={() => downloadBatchReportPdf(batches[0])}
            >
              <FileDown className="h-3.5 w-3.5" /> Download
            </Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Full Batch Data (Excel)</span>
            <Button variant="secondary" size="sm" onClick={() => exportExcel('Batch data')}>
              <FileSpreadsheet className="h-3.5 w-3.5" /> Export
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
