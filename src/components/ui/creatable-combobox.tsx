import { useMemo, useState } from 'react'
import { Check, ChevronDown, Plus } from 'lucide-react'
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export function CreatableCombobox({
  value,
  onChange,
  options,
  placeholder,
  id,
}: {
  value: string
  onChange: (value: string) => void
  options: string[]
  placeholder?: string
  id?: string
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const filtered = useMemo(
    () => options.filter((opt) => opt.toLowerCase().includes(query.toLowerCase())),
    [options, query],
  )
  const exactMatch = options.some((opt) => opt.toLowerCase() === query.trim().toLowerCase())
  const canCreate = query.trim().length > 0 && !exactMatch

  function select(next: string) {
    onChange(next)
    setQuery('')
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={(next) => { setOpen(next); if (next) setQuery('') }}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          className={cn(
            'flex h-9 w-full items-center justify-between rounded-md border border-border bg-surface px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary/40',
            value ? 'text-foreground' : 'text-muted-foreground',
          )}
        >
          {value || placeholder || 'Select or create…'}
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0" style={{ width: 'var(--radix-popover-trigger-width)' }}>
        <div className="p-1.5">
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to search or create…"
            className="h-8"
          />
        </div>
        <div className="max-h-52 overflow-y-auto scrollbar-thin">
          {filtered.length === 0 && !canCreate && (
            <p className="px-3 py-2 text-xs text-muted-foreground">No matches.</p>
          )}
          {filtered.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => select(opt)}
              className="flex w-full items-center gap-2 rounded-sm px-3 py-1.5 text-left text-sm hover:bg-surface-hover"
            >
              <Check className={cn('h-3.5 w-3.5', opt === value ? 'opacity-100' : 'opacity-0')} />
              {opt}
            </button>
          ))}
          {canCreate && (
            <button
              type="button"
              onClick={() => select(query.trim())}
              className="flex w-full items-center gap-2 rounded-sm px-3 py-1.5 text-left text-sm text-primary hover:bg-surface-hover"
            >
              <Plus className="h-3.5 w-3.5" />
              Create "{query.trim()}"
            </button>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
