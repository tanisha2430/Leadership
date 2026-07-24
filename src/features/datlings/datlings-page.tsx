import { useMemo, useState } from 'react'
import { LayoutGrid, List, Search, Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { DatlingCard } from '@/features/datlings/components/datling-card'
import { DatlingsTable } from '@/features/datlings/components/datlings-table'
import { CreateDatlingDialog } from '@/features/datlings/components/create-datling-dialog'
import { useDatlingStore } from '@/store/datling-store'
import { useAuthStore } from '@/store/auth-store'
import type { Datling } from '@/lib/types'
import { compareByScoreDesc, getOverallScore } from '@/services/scoring.service'

type SortKey = 'score-desc' | 'score-asc' | 'name-asc'

export function DatlingsPage() {
  const datlings = useDatlingStore((s) => s.datlings)
  const isLead = useAuthStore((s) => s.role === 'lead')
  const [view, setView] = useState<'card' | 'table'>('card')
  const [query, setQuery] = useState('')
  const [batch, setBatch] = useState<string>('all')
  const [status, setStatus] = useState<string>('all')
  const [sort, setSort] = useState<SortKey>('score-desc')
  const [createOpen, setCreateOpen] = useState(false)

  const batchOptions = useMemo(() => Array.from(new Set(datlings.map((d) => d.batch))).sort(), [datlings])

  const filtered = useMemo(() => {
    let result = datlings.filter((d) => {
      const matchesQuery =
        !query ||
        d.name.toLowerCase().includes(query.toLowerCase()) ||
        d.employeeId.toLowerCase().includes(query.toLowerCase()) ||
        d.mentor.toLowerCase().includes(query.toLowerCase())
      const matchesBatch = batch === 'all' || d.batch === batch
      const matchesStatus = status === 'all' || d.evaluationStatus === status
      return matchesQuery && matchesBatch && matchesStatus
    })

    const sorters: Record<SortKey, (a: Datling, b: Datling) => number> = {
      'score-desc': compareByScoreDesc(getOverallScore),
      'score-asc': (a, b) => -compareByScoreDesc(getOverallScore)(a, b),
      'name-asc': (a, b) => a.name.localeCompare(b.name),
    }
    result = [...result].sort(sorters[sort])
    return result
  }, [datlings, query, batch, status, sort])

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">Datlings</h1>
          <p className="text-sm text-muted-foreground">{filtered.length} of {datlings.length} datlings</p>
        </div>
        {isLead && (
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="h-3.5 w-3.5" /> Add Datling
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, ID, mentor…"
            className="pl-8"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <Select value={batch} onValueChange={setBatch}>
          <SelectTrigger className="w-40"><SelectValue placeholder="Batch" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All batches</SelectItem>
            {batchOptions.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-44"><SelectValue placeholder="Evaluation status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="up-to-date">Up to date</SelectItem>
            <SelectItem value="due">Due</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
          <SelectTrigger className="w-44"><SelectValue placeholder="Sort by" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="score-desc">Score: high to low</SelectItem>
            <SelectItem value="score-asc">Score: low to high</SelectItem>
            <SelectItem value="name-asc">Name: A to Z</SelectItem>
          </SelectContent>
        </Select>

        <div className="ml-auto flex items-center gap-1 rounded-md border border-border p-1">
          <Button
            variant={view === 'card' ? 'secondary' : 'ghost'}
            size="icon"
            onClick={() => setView('card')}
            aria-label="Card view"
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant={view === 'table' ? 'secondary' : 'ghost'}
            size="icon"
            onClick={() => setView('table')}
            aria-label="Table view"
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {view === 'card' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((d) => <DatlingCard key={d.id} datling={d} />)}
          {filtered.length === 0 && (
            <p className="col-span-full py-12 text-center text-sm text-muted-foreground">No datlings match your filters.</p>
          )}
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-surface">
          <DatlingsTable datlings={filtered} />
          {filtered.length === 0 && (
            <p className="py-12 text-center text-sm text-muted-foreground">No datlings match your filters.</p>
          )}
        </div>
      )}

      <CreateDatlingDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  )
}
