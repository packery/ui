'use client'

import { Badge } from '#/components/badge'
import { Button } from '#/components/button'
import { Popover, PopoverContent, PopoverTrigger } from '#/components/popover'
import { Separator } from '#/components/separator'
import { Switch } from '#/components/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/tabs'
import { cn } from '#/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  AlertTriangleIcon,
  ArchiveIcon,
  BellIcon,
  CheckIcon,
  CheckCircleIcon,
  InfoIcon,
  XCircleIcon,
} from 'lucide-react'
import type { ComponentProps } from 'react'
import { createContext, memo, useCallback, useContext, useMemo, useState } from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type NotificationType = 'info' | 'success' | 'warning' | 'error'

export interface Notification {
  id: string
  type: NotificationType
  title: string
  description?: string
  read: boolean
  archived?: boolean
  createdAt: Date
  actionUrl?: string
}

export interface NotificationCategory {
  id: string
  label: string
  description: string
  enabled: boolean
  channels: ('email' | 'push' | 'inApp')[]
}

// ---------------------------------------------------------------------------
// CVA
// ---------------------------------------------------------------------------

const notificationItemVariants = cva(
  'flex items-start gap-3 rounded-md border bg-card p-4 text-sm transition-colors hover:bg-muted/50 cursor-pointer',
  {
    variants: {
      type: {
        info: 'border-l-2 border-l-blue-500 [&_svg]:text-blue-500',
        success: 'border-l-2 border-l-green-500 [&_svg]:text-green-500',
        warning: 'border-l-2 border-l-amber-500 [&_svg]:text-amber-500',
        error: 'border-l-2 border-l-red-500 [&_svg]:text-red-500',
      },
    },
    defaultVariants: {
      type: 'info',
    },
  },
)

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHours = Math.floor(diffMin / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSec < 60) return 'just now'
  if (diffMin < 60) return `${diffMin} min ago`
  if (diffHours < 24) return `${diffHours} hours ago`
  return `${diffDays} days ago`
}

const typeIcons: Record<NotificationType, typeof InfoIcon> = {
  info: InfoIcon,
  success: CheckCircleIcon,
  warning: AlertTriangleIcon,
  error: XCircleIcon,
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface NotificationContextValue {
  notifications: Notification[]
  unreadCount: number
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  archive: (id: string) => void
  preferences: NotificationCategory[]
}

const NotificationContext = createContext<NotificationContextValue | null>(null)

export const useNotifications = () => {
  const ctx = useContext(NotificationContext)
  if (!ctx) {
    throw new Error('Notification components must be used within NotificationCenter')
  }
  return ctx
}

// ---------------------------------------------------------------------------
// NotificationCenter — container + provider
// ---------------------------------------------------------------------------

export type NotificationCenterProps = ComponentProps<'div'> & {
  notifications: Notification[]
  preferences?: NotificationCategory[]
  onMarkAsRead?: (id: string) => void
  onMarkAllAsRead?: () => void
  onArchive?: (id: string) => void
}

export const NotificationCenter = memo(
  ({
    className,
    notifications: notificationsProp,
    preferences: preferencesProp,
    onMarkAsRead,
    onMarkAllAsRead,
    onArchive,
    children,
    ...props
  }: NotificationCenterProps) => {
    const [internalNotifications, setInternalNotifications] = useState(notificationsProp)

    const isControlled = onMarkAsRead !== undefined
    const notifications = isControlled ? notificationsProp : internalNotifications

    const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications])

    const markAsRead = useCallback(
      (id: string) => {
        if (onMarkAsRead) {
          onMarkAsRead(id)
        } else {
          setInternalNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
          )
        }
      },
      [onMarkAsRead],
    )

    const markAllAsRead = useCallback(() => {
      if (onMarkAllAsRead) {
        onMarkAllAsRead()
      } else {
        setInternalNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
      }
    }, [onMarkAllAsRead])

    const archive = useCallback(
      (id: string) => {
        if (onArchive) {
          onArchive(id)
        } else {
          setInternalNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, read: true, archived: true } : n)),
          )
        }
      },
      [onArchive],
    )

    const contextValue = useMemo<NotificationContextValue>(
      () => ({
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        archive,
        preferences: preferencesProp ?? [],
      }),
      [notifications, unreadCount, markAsRead, markAllAsRead, archive, preferencesProp],
    )

    return (
      <NotificationContext.Provider value={contextValue}>
        <div data-slot="notification-center" className={cn('w-full', className)} {...props}>
          {children}
        </div>
      </NotificationContext.Provider>
    )
  },
)

// ---------------------------------------------------------------------------
// NotificationInbox — tabbed notification list
// ---------------------------------------------------------------------------

export type NotificationInboxProps = ComponentProps<'div'>

export const NotificationInbox = ({ className, ...props }: NotificationInboxProps) => {
  const { notifications, unreadCount, markAllAsRead } = useNotifications()

  const allNotifications = useMemo(
    () => [...notifications].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
    [notifications],
  )

  const unreadNotifications = useMemo(
    () => allNotifications.filter((n) => !n.read),
    [allNotifications],
  )

  const archivedNotifications = useMemo(
    () => allNotifications.filter((n) => n.archived),
    [allNotifications],
  )

  return (
    <div data-slot="notification-inbox" className={cn('flex flex-col gap-4', className)} {...props}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Notifications</h3>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={markAllAsRead}>
            <CheckIcon />
            Mark all as read
          </Button>
        )}
      </div>

      <Tabs defaultValue="all">
        <TabsList variant="line">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">
            Unread
            {unreadCount > 0 && (
              <Badge variant="secondary" className="ml-1 text-xs">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          {allNotifications.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">No notifications</p>
          ) : (
            <div className="flex flex-col gap-2">
              {allNotifications.map((notification) => (
                <NotificationItem key={notification.id} notification={notification} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="unread">
          {unreadNotifications.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">No unread notifications</p>
          ) : (
            <div className="flex flex-col gap-2">
              {unreadNotifications.map((notification) => (
                <NotificationItem key={notification.id} notification={notification} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="archived">
          {archivedNotifications.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">No archived notifications</p>
          ) : (
            <div className="flex flex-col gap-2">
              {archivedNotifications.map((notification) => (
                <NotificationItem key={notification.id} notification={notification} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

// ---------------------------------------------------------------------------
// NotificationItem — single notification row
// ---------------------------------------------------------------------------

export type NotificationItemProps = ComponentProps<'div'> &
  VariantProps<typeof notificationItemVariants> & {
    notification: Notification
  }

export const NotificationItem = ({ className, notification, ...props }: NotificationItemProps) => {
  const { markAsRead, archive } = useNotifications()
  const Icon = typeIcons[notification.type]

  const handleClick = useCallback(() => {
    if (!notification.read) {
      markAsRead(notification.id)
    }
    if (notification.actionUrl) {
      window.open(notification.actionUrl, '_blank')
    }
  }, [notification, markAsRead])

  const handleArchive = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      archive(notification.id)
    },
    [notification.id, archive],
  )

  const handleMarkRead = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      markAsRead(notification.id)
    },
    [notification.id, markAsRead],
  )

  return (
    <div
      data-slot="notification-item"
      className={cn(
        notificationItemVariants({ type: notification.type }),
        notification.read && 'opacity-60',
        className,
      )}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleClick()
        }
      }}
      {...props}
    >
      <Icon className="mt-0.5 size-5 shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="font-medium truncate">{notification.title}</p>
          <span className="shrink-0 text-xs text-muted-foreground">
            {formatRelativeTime(notification.createdAt)}
          </span>
        </div>
        {notification.description && (
          <p className="mt-0.5 text-muted-foreground line-clamp-2">{notification.description}</p>
        )}
        <div className="mt-2 flex items-center gap-2">
          {!notification.read && (
            <Button variant="ghost" size="xs" onClick={handleMarkRead}>
              <CheckIcon />
              Mark read
            </Button>
          )}
          <Button variant="ghost" size="xs" onClick={handleArchive}>
            <ArchiveIcon />
            Archive
          </Button>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// NotificationPreferences — per-category toggle settings
// ---------------------------------------------------------------------------

export type NotificationPreferencesProps = ComponentProps<'div'>

export const NotificationPreferences = ({ className, ...props }: NotificationPreferencesProps) => {
  const { preferences } = useNotifications()

  if (preferences.length === 0) {
    return (
      <div data-slot="notification-preferences" className={cn(className)} {...props}>
        <p className="text-muted-foreground text-sm">No notification preferences configured.</p>
      </div>
    )
  }

  return (
    <div
      data-slot="notification-preferences"
      className={cn('flex flex-col gap-4', className)}
      {...props}
    >
      <h3 className="text-lg font-semibold">Notification Preferences</h3>
      {preferences.map((category) => (
        <div key={category.id} className="flex flex-col gap-3 rounded-md border bg-card p-4">
          <div>
            <p className="font-medium">{category.label}</p>
            <p className="text-sm text-muted-foreground">{category.description}</p>
          </div>
          <Separator />
          <div className="flex flex-wrap gap-4">
            {(['email', 'push', 'inApp'] as const).map((channel) => (
              <label key={channel} className="flex items-center gap-2 text-sm">
                <Switch
                  checked={category.channels.includes(channel)}
                  aria-label={`${channel} notifications for ${category.label}`}
                />
                <span className="text-muted-foreground">
                  {channel === 'inApp' ? 'In-app' : channel === 'email' ? 'Email' : 'Push'}
                </span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// NotificationBell — standalone bell icon with unread badge
// ---------------------------------------------------------------------------

export type NotificationBellProps = ComponentProps<'div'> & {
  notifications?: Notification[]
  unreadCount?: number
}

export const NotificationBell = ({
  className,
  notifications: bellNotifications,
  unreadCount: externalUnreadCount,
  ...props
}: NotificationBellProps) => {
  const [open, setOpen] = useState(false)

  // Try to use context if inside NotificationCenter, fall back to props
  let contextNotifications: Notification[] | undefined
  let contextUnreadCount: number | undefined
  try {
    const ctx = useNotifications()
    contextNotifications = ctx.notifications
    contextUnreadCount = ctx.unreadCount
  } catch {
    // Not inside NotificationCenter — use props
  }

  const notifications = contextNotifications ?? bellNotifications ?? []
  const unreadCount =
    contextUnreadCount ?? externalUnreadCount ?? notifications.filter((n) => !n.read).length

  return (
    <div data-slot="notification-bell" className={cn('relative', className)} {...props}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="relative">
            <BellIcon className="size-5" />
            {unreadCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 flex size-4 items-center justify-center p-0 text-[10px]"
              >
                {unreadCount > 9 ? '9+' : unreadCount}
              </Badge>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-96 max-h-96 overflow-y-auto p-0" align="end">
          <div className="flex flex-col gap-2 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Notifications</h3>
              {unreadCount > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {unreadCount} unread
                </Badge>
              )}
            </div>
            <Separator />
            {notifications.length === 0 ? (
              <p className="py-4 text-center text-xs text-muted-foreground">No notifications</p>
            ) : (
              <div className="flex flex-col gap-1 max-h-64 overflow-y-auto">
                {notifications
                  .filter((n) => !n.archived)
                  .slice(0, 5)
                  .map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        'flex items-start gap-2 rounded-md p-2 text-xs transition-colors hover:bg-muted',
                        n.read && 'opacity-60',
                      )}
                    >
                      {(() => {
                        const Icon = typeIcons[n.type]
                        return <Icon className="mt-0.5 size-3.5 shrink-0" />
                      })()}
                      <div className="min-w-0 flex-1">
                        <p className="font-medium truncate">{n.title}</p>
                        {n.description && (
                          <p className="text-muted-foreground line-clamp-1">{n.description}</p>
                        )}
                        <span className="text-muted-foreground">
                          {formatRelativeTime(n.createdAt)}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export { notificationItemVariants, formatRelativeTime, typeIcons }
export type { NotificationContextValue }
