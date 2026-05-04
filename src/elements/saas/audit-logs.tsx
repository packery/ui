/**
 * AUDIT LOGS — Activity logs, action history, filters, detail view
 *
 * @domain saas
 * @element audit-logs
 *
 * API (5 sub-components):
 *   AuditLog               'use client' — root container with context provider
 *   AuditLogList           'use client' — filtered, paginated table of audit events
 *   AuditLogItem           'use client' — event row (actor, action, resource, timestamp, IP, expand)
 *   AuditLogFilter         'use client' — filter bar (date range, action type, actor, resource)
 *   AuditLogDetail         'use client' — expanded detail view (full event payload, changes diff)
 *
 * Types exported:
 *   AuditEvent { id, actor: { name, email, avatar? }, action: string, resource: string, resourceId: string,
 *               details?: Record<string, unknown>, ipAddress, userAgent, createdAt }
 *
 * Context: AuditLogContext { events, filters, setFilters, totalCount, page, setPage, filteredEvents }
 *   - Provided by AuditLog
 *   - useAuditLog() guard hook throws if used outside AuditLog
 *
 * Dependencies:
 *   #/components/table, #/components/badge, #/components/input, #/components/select,
 *   #/components/collapsible, #/components/pagination, #/components/button, #/components/avatar
 *   lucide-react (Search, Filter, ChevronDown, ChevronUp, Calendar, User, Globe)
 *
 * data-slot:
 *   audit-log, audit-log-list, audit-log-item, audit-log-filter, audit-log-detail
 */

'use client'

import type { ComponentProps, ReactNode, SetStateAction } from 'react'
import { createContext, memo, useCallback, useContext, useMemo, useState } from 'react'

import { Avatar, AvatarFallback } from '#/components/avatar'
import { Badge } from '#/components/badge'
import { Button } from '#/components/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '#/components/collapsible'
import { Input } from '#/components/input'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '#/components/pagination'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#/components/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '#/components/table'
import { cn } from '#/lib/utils'
import {
  CalendarIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  FilterIcon,
  GlobeIcon,
  SearchIcon,
} from 'lucide-react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type AuditAction = 'create' | 'update' | 'delete' | 'read'

export interface AuditEvent {
  id: string
  actor: {
    name: string
    email: string
    avatar?: string
  }
  action: AuditAction
  resource: string
  resourceId: string
  details?: Record<string, unknown>
  ipAddress: string
  userAgent: string
  createdAt: Date
}

export interface AuditFilters {
  dateFrom?: string
  dateTo?: string
  action?: AuditAction | ''
  actor?: string
  resource?: string
}

const ITEMS_PER_PAGE = 10

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface AuditLogContextValue {
  events: AuditEvent[]
  filters: AuditFilters
  setFilters: (value: SetStateAction<AuditFilters>) => void
  totalCount: number
  page: number
  setPage: (value: SetStateAction<number>) => void
  filteredEvents: AuditEvent[]
}

const AuditLogContext = createContext<AuditLogContextValue | null>(null)

export const useAuditLog = () => {
  const ctx = useContext(AuditLogContext)
  if (!ctx) {
    throw new Error('AuditLog components must be used within AuditLog')
  }
  return ctx
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSecs < 60) return 'just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return date.toLocaleDateString()
}

function getActionBadge(action: AuditAction): {
  variant: 'default' | 'destructive' | 'outline' | 'secondary'
  className: string
} {
  switch (action) {
    case 'create':
      return { variant: 'default', className: 'bg-green-500/15 text-green-700 dark:text-green-400' }
    case 'update':
      return { variant: 'secondary', className: 'bg-blue-500/15 text-blue-700 dark:text-blue-400' }
    case 'delete':
      return { variant: 'destructive', className: '' }
    case 'read':
      return { variant: 'outline', className: 'text-muted-foreground' }
  }
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

// ---------------------------------------------------------------------------
// AuditLog — root container + context provider
// ---------------------------------------------------------------------------

export type AuditLogProps = ComponentProps<'div'> & {
  events: AuditEvent[]
  children?: ReactNode
  onLoadMore?: () => void
}

export const AuditLog = memo(
  ({ className, events, children, onLoadMore, ...props }: AuditLogProps) => {
    const [filters, setFilters] = useState<AuditFilters>({})
    const [page, setPage] = useState(1)

    const filteredEvents = useMemo(() => {
      return events.filter((event) => {
        if (filters.action && event.action !== filters.action) return false
        if (filters.actor && !event.actor.name.toLowerCase().includes(filters.actor.toLowerCase()))
          return false
        if (
          filters.resource &&
          !event.resource.toLowerCase().includes(filters.resource.toLowerCase())
        )
          return false
        if (filters.dateFrom && event.createdAt < new Date(filters.dateFrom)) return false
        if (filters.dateTo) {
          const dateTo = new Date(filters.dateTo)
          dateTo.setHours(23, 59, 59, 999)
          if (event.createdAt > dateTo) return false
        }
        return true
      })
    }, [events, filters])

    // Reset page when filters change via this wrapper
    const handleFiltersChange = useCallback((value: SetStateAction<AuditFilters>) => {
      setFilters(value)
      setPage(1)
    }, [])

    const totalCount = filteredEvents.length
    const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE))
    const paginatedEvents = filteredEvents.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

    const contextValue = useMemo<AuditLogContextValue>(
      () => ({
        events: paginatedEvents,
        filters,
        setFilters: handleFiltersChange,
        totalCount,
        page,
        setPage,
        filteredEvents,
      }),
      [paginatedEvents, filters, handleFiltersChange, totalCount, page],
    )

    return (
      <AuditLogContext.Provider value={contextValue}>
        <div data-slot="audit-log" className={cn('w-full space-y-6', className)} {...props}>
          {children ?? (
            <>
              <AuditLogFilter />
              <AuditLogList />
            </>
          )}
        </div>
      </AuditLogContext.Provider>
    )
  },
)

// ---------------------------------------------------------------------------
// AuditLogFilter — filter bar
// ---------------------------------------------------------------------------

export type AuditLogFilterProps = ComponentProps<'div'>

export const AuditLogFilter = ({ className, ...props }: AuditLogFilterProps) => {
  const { filters, setFilters } = useAuditLog()

  const updateFilter = useCallback(
    (key: keyof AuditFilters, value: string) => {
      setFilters((prev) => {
        if (!value) {
          const next = { ...prev }
          delete next[key]
          return next
        }
        return { ...prev, [key]: value }
      })
    },
    [setFilters],
  )

  return (
    <div
      data-slot="audit-log-filter"
      className={cn('flex flex-wrap items-center gap-3 rounded-lg border bg-card p-4', className)}
      {...props}
    >
      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <FilterIcon className="size-4" />
        Filters
      </div>

      <Input
        type="date"
        className="w-36"
        value={filters.dateFrom ?? ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          updateFilter('dateFrom', e.target.value)
        }
        aria-label="Date from"
      />

      <Input
        type="date"
        className="w-36"
        value={filters.dateTo ?? ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          updateFilter('dateTo', e.target.value)
        }
        placeholder="To"
        aria-label="Date to"
      />

      <Select value={filters.action ?? ''} onValueChange={(v: string) => updateFilter('action', v)}>
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Action" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="">All Actions</SelectItem>
          <SelectItem value="create">Create</SelectItem>
          <SelectItem value="update">Update</SelectItem>
          <SelectItem value="delete">Delete</SelectItem>
          <SelectItem value="read">Read</SelectItem>
        </SelectContent>
      </Select>

      <Input
        className="w-40"
        placeholder="Actor name…"
        value={filters.actor ?? ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateFilter('actor', e.target.value)}
        aria-label="Filter by actor"
      />

      <Input
        className="w-40"
        placeholder="Resource…"
        value={filters.resource ?? ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          updateFilter('resource', e.target.value)
        }
        aria-label="Filter by resource"
      />
    </div>
  )
}

// ---------------------------------------------------------------------------
// AuditLogList — filtered, paginated table
// ---------------------------------------------------------------------------

export type AuditLogListProps = ComponentProps<'div'>

export const AuditLogList = ({ className, ...props }: AuditLogListProps) => {
  const { events, totalCount, page, setPage } = useAuditLog()
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE))

  if (totalCount === 0) {
    return (
      <div
        data-slot="audit-log-list"
        className={cn(
          'flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center',
          className,
        )}
        {...props}
      >
        <SearchIcon className="mb-3 size-8 text-muted-foreground" />
        <p className="text-sm font-medium">No audit events found</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Try adjusting your filters or check back later.
        </p>
      </div>
    )
  }

  return (
    <div data-slot="audit-log-list" className={cn('space-y-4', className)} {...props}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[220px]">Actor</TableHead>
            <TableHead>Action</TableHead>
            <TableHead>Resource</TableHead>
            <TableHead className="w-[120px]">When</TableHead>
            <TableHead className="w-[140px]">IP Address</TableHead>
            <TableHead className="w-0" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {events.map((event) => (
            <AuditLogItem key={event.id} event={event} />
          ))}
        </TableBody>
      </Table>

      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => setPage((p: number) => Math.max(1, p - 1))}
                aria-disabled={page <= 1}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <PaginationItem key={p}>
                <PaginationLink isActive={p === page} onClick={() => setPage(p)}>
                  {p}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                onClick={() => setPage((p: number) => Math.min(totalPages, p + 1))}
                aria-disabled={page >= totalPages}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// AuditLogItem — expandable event row
// ---------------------------------------------------------------------------

export type AuditLogItemProps = ComponentProps<'tr'> & {
  event: AuditEvent
}

export const AuditLogItem = ({ className, event, ...props }: AuditLogItemProps) => {
  const [open, setOpen] = useState(false)
  const badgeStyle = getActionBadge(event.action)

  return (
    <Collapsible asChild open={open} onOpenChange={setOpen}>
      <>
        <TableRow data-slot="audit-log-item" className={cn(className)} {...props}>
          <TableCell>
            <CollapsibleTrigger asChild>
              <button className="flex items-center gap-3 text-left">
                <Avatar className="size-8">
                  <AvatarFallback className="text-xs">
                    {getInitials(event.actor.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{event.actor.name}</span>
                  <span className="text-xs text-muted-foreground">{event.actor.email}</span>
                </div>
              </button>
            </CollapsibleTrigger>
          </TableCell>
          <TableCell>
            <CollapsibleTrigger asChild>
              <button className="text-left">
                <Badge
                  variant={badgeStyle.variant}
                  className={cn(badgeStyle.className, 'capitalize')}
                >
                  {event.action}
                </Badge>
              </button>
            </CollapsibleTrigger>
          </TableCell>
          <TableCell>
            <CollapsibleTrigger asChild>
              <button className="text-left">
                <span className="text-sm">{event.resource}</span>
                <span className="ml-1.5 text-xs text-muted-foreground font-mono">
                  {event.resourceId}
                </span>
              </button>
            </CollapsibleTrigger>
          </TableCell>
          <TableCell>
            <CollapsibleTrigger asChild>
              <button className="flex items-center gap-1.5 text-left text-sm text-muted-foreground">
                <CalendarIcon className="size-3" />
                {formatRelativeTime(event.createdAt)}
              </button>
            </CollapsibleTrigger>
          </TableCell>
          <TableCell>
            <CollapsibleTrigger asChild>
              <button className="flex items-center gap-1.5 text-left text-xs text-muted-foreground font-mono">
                <GlobeIcon className="size-3" />
                {event.ipAddress}
              </button>
            </CollapsibleTrigger>
          </TableCell>
          <TableCell>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="icon-xs">
                {open ? (
                  <ChevronUpIcon className="size-4" />
                ) : (
                  <ChevronDownIcon className="size-4" />
                )}
              </Button>
            </CollapsibleTrigger>
          </TableCell>
        </TableRow>
        <CollapsibleContent asChild>
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={6} className="p-0">
              <AuditLogDetail event={event} />
            </TableCell>
          </TableRow>
        </CollapsibleContent>
      </>
    </Collapsible>
  )
}

// ---------------------------------------------------------------------------
// AuditLogDetail — expanded event detail view
// ---------------------------------------------------------------------------

export type AuditLogDetailProps = ComponentProps<'div'> & {
  event: AuditEvent
}

export const AuditLogDetail = ({ className, event, ...props }: AuditLogDetailProps) => {
  const isUpdate = event.action === 'update'

  return (
    <div
      data-slot="audit-log-detail"
      className={cn('space-y-4 border-t bg-muted/30 px-6 py-4 text-sm', className)}
      {...props}
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase">Resource ID</p>
          <p className="font-mono text-xs">{event.resourceId}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase">IP Address</p>
          <p className="font-mono text-xs">{event.ipAddress}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase">User Agent</p>
          <p className="truncate text-xs text-muted-foreground">{event.userAgent}</p>
        </div>
      </div>

      {isUpdate && event.details && (
        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground uppercase">Change Details</p>
          <pre className="max-h-[200px] overflow-auto rounded-md border bg-background p-3 text-xs font-mono leading-relaxed">
            {JSON.stringify(event.details, null, 2)}
          </pre>
        </div>
      )}

      {!isUpdate && event.details && (
        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground uppercase">Details</p>
          <pre className="max-h-[200px] overflow-auto rounded-md border bg-background p-3 text-xs font-mono leading-relaxed">
            {JSON.stringify(event.details, null, 2)}
          </pre>
        </div>
      )}

      {!event.details && (
        <div>
          <p className="text-xs text-muted-foreground">No additional details available.</p>
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export type { AuditLogContextValue }
