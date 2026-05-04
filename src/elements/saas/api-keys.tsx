/**
 * API KEYS — API key management, tokens, webhooks
 *
 * @domain saas
 * @element api-keys
 *
 * API (8 sub-components):
 *   ApiKeyManager          'use client' — root container with context provider
 *   ApiKeyList             'use client' — table of existing API keys
 *   ApiKeyItem             'use client' — key row (name, masked key, created, last used, status, actions)
 *   ApiKeyCreate           'use client' — create key dialog (name input + permissions + generate)
 *   ApiKeyRevoke           'use client' — revoke confirmation dialog
 *   WebhookManager         'use client' — webhook endpoint list
 *   WebhookList            'use client' — table of webhook endpoints
 *   WebhookItem            'use client' — webhook row (url, events, status, last delivery, actions)
 *
 * Types exported:
 *   ApiKeyItemProps        extends React.ComponentProps<'div'>
 *   WebhookItemProps       extends React.ComponentProps<'div'>
 *
 *   ApiKey { id, name, prefix, createdAt, lastUsedAt?, expiresAt?, scopes: string[] }
 *   Webhook { id, url, events: string[], active: boolean, lastDeliveryAt?, lastDeliveryStatus?: 'success'|'failed' }
 *
 * Context: ApiKeyContext { keys, webhooks, createKey, revokeKey, createWebhook, deleteWebhook }
 *   - Provided by ApiKeyManager
 *   - useApiKeys() guard hook throws if used outside ApiKeyManager
 *
 * Dependencies:
 *   #/components/button, #/components/input, #/components/table, #/components/dialog,
 *   #/components/badge, #/components/switch, #/components/label
 *   lucide-react (Key, Plus, Trash2, Copy, Eye, EyeOff, Webhook, ExternalLink)
 *
 * data-slot:
 *   api-key-manager, api-key-list, api-key-item, api-key-create,
 *   api-key-revoke, webhook-manager, webhook-list, webhook-item
 *
 * Notes:
 *   - ApiKeyManager renders ApiKeyList + WebhookManager sections
 *   - ApiKeyCreate: Dialog with name input, scope checkboxes, generates key ONCE (shows full key with copy button, warns "save this now")
 *   - ApiKeyItem shows masked key (prefix + ****), last used relative time, expires badge
 *   - ApiKeyRevoke: Dialog with key name + "This action cannot be undone" warning
 *   - WebhookItem has toggle for active/inactive, shows last delivery status badge
 *   - Webhook secret is masked by default, Eye/EyeOff toggle to reveal
 *   - Copy-to-clipboard via navigator.clipboard.writeText() with temporary "Copied!" feedback
 */

'use client'

import { Badge } from '#/components/badge'
import { Button } from '#/components/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '#/components/dialog'
import { Input } from '#/components/input'
import { Label } from '#/components/label'
import { Switch } from '#/components/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '#/components/table'
import { cn } from '#/lib/utils'
import { CheckIcon, CopyIcon, KeyIcon, PlusIcon, Trash2Icon, WebhookIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { createContext, memo, useCallback, useContext, useMemo, useState } from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ApiKey {
  id: string
  name: string
  prefix: string
  createdAt: Date
  lastUsedAt?: Date
  expiresAt?: Date
  scopes: string[]
}

export interface Webhook {
  id: string
  url: string
  events: string[]
  active: boolean
  lastDeliveryAt?: Date
  lastDeliveryStatus?: 'success' | 'failed'
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface ApiKeyContextValue {
  keys: ApiKey[]
  webhooks: Webhook[]
  createKey: (name: string, scopes: string[]) => void
  revokeKey: (id: string) => void
  createWebhook: (url: string, events: string[]) => void
  deleteWebhook: (id: string) => void
}

const ApiKeyContext = createContext<ApiKeyContextValue | null>(null)

export const useApiKeys = () => {
  const ctx = useContext(ApiKeyContext)
  if (!ctx) {
    throw new Error('ApiKey components must be used within ApiKeyManager')
  }
  return ctx
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const DEFAULT_SCOPES = ['read', 'write', 'delete', 'admin'] as const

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

function maskKey(prefix: string): string {
  return `${prefix}${'•'.repeat(12)}`
}

function useCopyToClipboard() {
  const [copied, setCopied] = useState(false)

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API not available
    }
  }, [])

  return { copied, copy }
}

// ---------------------------------------------------------------------------
// ApiKeyManager — container + provider
// ---------------------------------------------------------------------------

export type ApiKeyManagerProps = ComponentProps<'div'> & {
  keys: ApiKey[]
  webhooks: Webhook[]
  onCreateKey: (name: string, scopes: string[]) => void
  onRevokeKey: (id: string) => void
  onCreateWebhook: (url: string, events: string[]) => void
  onDeleteWebhook: (id: string) => void
}

export const ApiKeyManager = memo(
  ({
    className,
    keys,
    webhooks,
    onCreateKey,
    onRevokeKey,
    onCreateWebhook,
    onDeleteWebhook,
    children,
    ...props
  }: ApiKeyManagerProps) => {
    const contextValue = useMemo<ApiKeyContextValue>(
      () => ({
        keys,
        webhooks,
        createKey: onCreateKey,
        revokeKey: onRevokeKey,
        createWebhook: onCreateWebhook,
        deleteWebhook: onDeleteWebhook,
      }),
      [keys, webhooks, onCreateKey, onRevokeKey, onCreateWebhook, onDeleteWebhook],
    )

    return (
      <ApiKeyContext.Provider value={contextValue}>
        <div data-slot="api-key-manager" className={cn('space-y-10', className)} {...props}>
          {children}
        </div>
      </ApiKeyContext.Provider>
    )
  },
)

// ---------------------------------------------------------------------------
// ApiKeyList — table of existing API keys
// ---------------------------------------------------------------------------

export type ApiKeyListProps = ComponentProps<'div'> & {
  children?: ReactNode
}

export const ApiKeyList = ({ className, children, ...props }: ApiKeyListProps) => {
  const { keys } = useApiKeys()

  return (
    <div data-slot="api-key-list" className={cn('space-y-4', className)} {...props}>
      {keys.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>API Key</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Last Used</TableHead>
              <TableHead>Expires</TableHead>
              <TableHead className="w-0" />
            </TableRow>
          </TableHeader>
          <TableBody>{children}</TableBody>
        </Table>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center">
          <KeyIcon className="mb-3 size-8 text-muted-foreground" />
          <p className="text-sm font-medium">No API keys yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Create your first API key to get started.
          </p>
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// ApiKeyItem — individual key row
// ---------------------------------------------------------------------------

export type ApiKeyItemProps = ComponentProps<'tr'> & {
  apiKey: ApiKey
}

export const ApiKeyItem = ({ className, apiKey, ...props }: ApiKeyItemProps) => {
  const { revokeKey } = useApiKeys()
  const { copied, copy } = useCopyToClipboard()

  return (
    <TableRow data-slot="api-key-item" className={className} {...props}>
      <TableCell className="font-medium">{apiKey.name}</TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
            {maskKey(apiKey.prefix)}
          </code>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => copy(`${apiKey.prefix}...`)}
            title="Copy key"
          >
            {copied ? (
              <CheckIcon className="size-3 text-green-500" />
            ) : (
              <CopyIcon className="size-3" />
            )}
          </Button>
        </div>
      </TableCell>
      <TableCell className="text-muted-foreground">
        {apiKey.createdAt.toLocaleDateString()}
      </TableCell>
      <TableCell className="text-muted-foreground">
        {apiKey.lastUsedAt ? formatRelativeTime(apiKey.lastUsedAt) : 'Never'}
      </TableCell>
      <TableCell>
        {apiKey.expiresAt ? (
          <Badge variant="outline">Expires {apiKey.expiresAt.toLocaleDateString()}</Badge>
        ) : (
          <span className="text-muted-foreground">Never</span>
        )}
      </TableCell>
      <TableCell>
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={() => revokeKey(apiKey.id)}
          title="Revoke key"
        >
          <Trash2Icon className="size-3" />
        </Button>
      </TableCell>
    </TableRow>
  )
}

// ---------------------------------------------------------------------------
// ApiKeyCreate — create key dialog
// ---------------------------------------------------------------------------

export type ApiKeyCreateProps = ComponentProps<typeof Button> & {
  children?: ReactNode
}

export const ApiKeyCreate = ({ className, children, ...props }: ApiKeyCreateProps) => {
  const { createKey } = useApiKeys()
  const { copied, copy } = useCopyToClipboard()

  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [scopes, setScopes] = useState<string[]>(['read'])
  const [generatedKey, setGeneratedKey] = useState<string | null>(null)

  const handleGenerate = useCallback(() => {
    if (!name.trim()) return

    createKey(name.trim(), scopes)

    // Generate a fake display key — in production the server returns this
    const fakeKey = `pk_${crypto.randomUUID().replaceAll('-', '')}`
    setGeneratedKey(fakeKey)

    // Reset form
    setName('')
    setScopes(['read'])
  }, [name, scopes, createKey])

  const handleOpenChange = useCallback((next: boolean) => {
    if (!next) {
      // Reset state when closing
      setName('')
      setScopes(['read'])
      setGeneratedKey(null)
    }
    setOpen(next)
  }, [])

  const toggleScope = useCallback((scope: string) => {
    setScopes((prev) => (prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]))
  }, [])

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <div data-slot="api-key-create" className={className}>
        <Button size="sm" {...props}>
          <PlusIcon className="size-4" />
          {children ?? 'Create API Key'}
        </Button>
      </div>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{generatedKey ? 'API Key Created' : 'Create API Key'}</DialogTitle>
          <DialogDescription>
            {generatedKey
              ? "Save this key now. You won't be able to see it again."
              : 'Generate a new API key for your application.'}
          </DialogDescription>
        </DialogHeader>

        {generatedKey ? (
          <div className="space-y-4">
            <div className="relative rounded-lg border bg-muted/50 p-4">
              <code className="break-all pr-8 text-xs font-mono">{generatedKey}</code>
              <Button
                variant="ghost"
                size="icon-xs"
                className="absolute right-2 top-2"
                onClick={() => copy(generatedKey)}
              >
                {copied ? (
                  <CheckIcon className="size-3 text-green-500" />
                ) : (
                  <CopyIcon className="size-3" />
                )}
              </Button>
            </div>
            <p className="text-sm font-medium text-destructive">
              ⚠ Save this key now. You won&apos;t be able to see it again.
            </p>
            <DialogFooter>
              <Button variant="outline" onClick={() => handleOpenChange(false)}>
                Done
              </Button>
            </DialogFooter>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="api-key-name">Key name</Label>
                <Input
                  id="api-key-name"
                  placeholder="e.g. Production, Staging"
                  value={name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Permissions</Label>
                <div className="grid grid-cols-2 gap-3">
                  {DEFAULT_SCOPES.map((scope) => (
                    <label
                      key={scope}
                      className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm cursor-pointer hover:bg-muted/50 transition-colors has-checked:border-primary has-checked:bg-primary/5"
                    >
                      <input
                        type="checkbox"
                        className="size-4 rounded border-input accent-primary"
                        checked={scopes.includes(scope)}
                        onChange={() => toggleScope(scope)}
                      />
                      <span className="capitalize">{scope}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => handleOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={handleGenerate} disabled={!name.trim() || scopes.length === 0}>
                Generate Key
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// ApiKeyRevoke — revoke confirmation dialog
// ---------------------------------------------------------------------------

export type ApiKeyRevokeProps = ComponentProps<typeof Button> & {
  apiKeyName: string
  apiKeyId: string
  onConfirm?: () => void
  children?: ReactNode
}

export const ApiKeyRevoke = ({
  className,
  apiKeyName,
  apiKeyId,
  onConfirm,
  children,
  ...props
}: ApiKeyRevokeProps) => {
  const { revokeKey } = useApiKeys()
  const [open, setOpen] = useState(false)

  const handleConfirm = useCallback(() => {
    revokeKey(apiKeyId)
    onConfirm?.()
    setOpen(false)
  }, [apiKeyId, onConfirm, revokeKey])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <div data-slot="api-key-revoke" className={className}>
        <Button variant="ghost" size="icon-xs" onClick={() => setOpen(true)} {...props}>
          {children ?? <Trash2Icon className="size-3" />}
        </Button>
      </div>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Revoke API Key</DialogTitle>
          <DialogDescription>
            This action cannot be undone. All applications using this key will lose access.
          </DialogDescription>
        </DialogHeader>
        <p className="text-sm">
          Are you sure you want to revoke{' '}
          <span className="font-medium">&quot;{apiKeyName}&quot;</span>?
        </p>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleConfirm}>
            Revoke Key
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// WebhookManager — section wrapper for webhooks
// ---------------------------------------------------------------------------

export type WebhookManagerProps = ComponentProps<'div'>

export const WebhookManager = ({ className, children, ...props }: WebhookManagerProps) => (
  <div data-slot="webhook-manager" className={cn('space-y-4', className)} {...props}>
    {children}
  </div>
)

// ---------------------------------------------------------------------------
// WebhookList — table of webhook endpoints
// ---------------------------------------------------------------------------

export type WebhookListProps = ComponentProps<'div'> & {
  children?: ReactNode
}

export const WebhookList = ({ className, children, ...props }: WebhookListProps) => {
  const { webhooks } = useApiKeys()

  return (
    <div data-slot="webhook-list" className={cn('space-y-4', className)} {...props}>
      {webhooks.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>URL</TableHead>
              <TableHead>Events</TableHead>
              <TableHead className="w-[80px]">Active</TableHead>
              <TableHead>Last Delivery</TableHead>
              <TableHead className="w-0" />
            </TableRow>
          </TableHeader>
          <TableBody>{children}</TableBody>
        </Table>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center">
          <WebhookIcon className="mb-3 size-8 text-muted-foreground" />
          <p className="text-sm font-medium">No webhooks yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Add webhook endpoints to receive event notifications.
          </p>
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// WebhookItem — individual webhook row
// ---------------------------------------------------------------------------

export type WebhookItemProps = ComponentProps<'tr'> & {
  webhook: Webhook
  onToggleActive?: (id: string, active: boolean) => void
  onDelete?: (id: string) => void
}

export const WebhookItem = ({
  className,
  webhook,
  onToggleActive,
  onDelete,
  ...props
}: WebhookItemProps) => {
  const { deleteWebhook } = useApiKeys()

  const handleToggle = useCallback(
    (checked: boolean) => {
      onToggleActive?.(webhook.id, checked)
    },
    [onToggleActive, webhook.id],
  )

  const handleDelete = useCallback(() => {
    onDelete?.(webhook.id)
    deleteWebhook(webhook.id)
  }, [deleteWebhook, onDelete, webhook.id])

  return (
    <TableRow data-slot="webhook-item" className={className} {...props}>
      <TableCell>
        <div className="flex max-w-[280px] items-center gap-2">
          <span className="truncate text-sm font-mono">{webhook.url}</span>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex flex-wrap gap-1">
          {webhook.events.map((event) => (
            <Badge key={event} variant="secondary" className="capitalize">
              {event}
            </Badge>
          ))}
        </div>
      </TableCell>
      <TableCell>
        <Switch checked={webhook.active} onCheckedChange={handleToggle} size="sm" />
      </TableCell>
      <TableCell>
        {webhook.lastDeliveryAt ? (
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-muted-foreground">
              {formatRelativeTime(webhook.lastDeliveryAt)}
            </span>
            {webhook.lastDeliveryStatus && (
              <Badge variant={webhook.lastDeliveryStatus === 'success' ? 'default' : 'destructive'}>
                {webhook.lastDeliveryStatus}
              </Badge>
            )}
          </div>
        ) : (
          <span className="text-sm text-muted-foreground">No deliveries</span>
        )}
      </TableCell>
      <TableCell>
        <Button variant="ghost" size="icon-xs" onClick={handleDelete} title="Delete webhook">
          <Trash2Icon className="size-3" />
        </Button>
      </TableCell>
    </TableRow>
  )
}

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export type { ApiKeyContextValue }
