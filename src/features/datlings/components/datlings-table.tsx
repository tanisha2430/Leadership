import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MoreHorizontal, Trash2 } from 'lucide-react'
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu'
import { initials } from '@/lib/utils'
import type { Datling } from '@/lib/types'
import { getOverallScore } from '@/services/scoring.service'
import { DeleteDatlingDialog } from '@/features/datlings/components/delete-datling-dialog'
import { useAuthStore } from '@/store/auth-store'

const STATUS_VARIANT: Record<Datling['evaluationStatus'], 'success' | 'warning' | 'danger'> = {
  'up-to-date': 'success',
  due: 'warning',
  overdue: 'danger',
}

export function DatlingsTable({ datlings }: { datlings: Datling[] }) {
  const navigate = useNavigate()
  const [deleteTarget, setDeleteTarget] = useState<Datling | null>(null)
  const isLead = useAuthStore((s) => s.role === 'lead')

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Batch</TableHead>
            <TableHead>Mentor</TableHead>
            <TableHead>Score</TableHead>
            <TableHead>Evaluation</TableHead>
            {isLead && <TableHead />}
          </TableRow>
        </TableHeader>
        <TableBody>
          {datlings.map((d) => (
            <TableRow
              key={d.id}
              onClick={() => navigate(`/passport/${d.id}`)}
              className="cursor-pointer"
            >
              <TableCell>
                <div className="flex items-center gap-2.5">
                  <Avatar className="h-7 w-7">
                    <AvatarFallback>{initials(d.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground">{d.name}</p>
                    <p className="text-xs text-muted-foreground">{d.employeeId}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">{d.batch}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{d.mentor}</TableCell>
              <TableCell className="text-sm font-medium text-foreground">{getOverallScore(d)}</TableCell>
              <TableCell>
                <Badge variant={STATUS_VARIANT[d.evaluationStatus]}>{d.evaluationStatus}</Badge>
              </TableCell>
              {isLead && (
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        className="text-danger focus:text-danger"
                        onClick={() => setDeleteTarget(d)}
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete Datling
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {deleteTarget && (
        <DeleteDatlingDialog
          datling={deleteTarget}
          open={!!deleteTarget}
          onOpenChange={(open) => !open && setDeleteTarget(null)}
        />
      )}
    </>
  )
}
