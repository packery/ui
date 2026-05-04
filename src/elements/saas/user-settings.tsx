/**
 * USER SETTINGS — Account settings, profile, security, notifications, danger zone
 *
 * @domain saas
 * @element user-settings
 *
 * API (6 sub-components):
 *   UserSettings            'use client' — root container, vertical tabs layout
 *   UserSettingsSection      'use client' — labeled section with title + description + content
 *   UserSettingsProfile     'use client' — avatar upload, name, email, bio
 *   UserSettingsSecurity    'use client' — password change, 2FA toggle, session management
 *   UserSettingsNotifications 'use client' — email/push/in-app notification toggles per category
 *   UserSettingsDangerZone  'use client' — delete account, export data, deactivate
 *
 * Types exported:
 *   UserSettingsSectionProps extends React.ComponentProps<'div'>
 *
 *   UserProfile { avatar?, name, email, bio? }
 *   SecuritySettings { has2FA, lastPasswordChange, activeSessions: number }
 *   NotificationCategory { id, label, description, email: boolean, push: boolean, inApp: boolean }
 *
 * Dependencies:
 *   #/components/button, #/components/input, #/components/switch, #/components/select,
 *   #/components/separator, #/components/avatar, #/components/card, #/components/tabs
 *   lucide-react (User, Shield, Bell, AlertTriangle, Download, Trash2)
 *
 * data-slot:
 *   user-settings, user-settings-section, user-settings-profile,
 *   user-settings-security, user-settings-notifications, user-settings-danger-zone
 *
 * Notes:
 *   - UserSettings uses Tabs for vertical tab navigation (Profile | Security | Notifications | Danger)
 *   - UserSettingsProfile uses Avatar + Input fields with save button
 *   - UserSettingsSecurity shows 2FA setup flow (Dialog with QR code / recovery codes)
 *   - UserSettingsNotifications renders a list of Switch toggles grouped by category
 *   - UserSettingsDangerZone has visually distinct red-bordered sections with confirm dialogs
 *   - All form fields use controlled inputs with useState
 */

'use client'

import { Avatar, AvatarFallback, AvatarImage } from '#/components/avatar'
import { Button } from '#/components/button'
import { Card } from '#/components/card'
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
import { Separator } from '#/components/separator'
import { Switch } from '#/components/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/tabs'
import { cn } from '#/lib/utils'
import {
  AlertTriangleIcon,
  BellIcon,
  DownloadIcon,
  ShieldIcon,
  Trash2Icon,
  UserIcon,
} from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { createContext, memo, useCallback, useContext, useMemo, useState } from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface UserProfile {
  avatar?: string
  name: string
  email: string
  bio?: string
}

export interface SecuritySettings {
  has2FA: boolean
  lastPasswordChange: Date
  activeSessions: number
}

export interface NotificationCategory {
  id: string
  label: string
  description: string
  email: boolean
  push: boolean
  inApp: boolean
}

type SettingsTab = 'profile' | 'security' | 'notifications' | 'danger-zone'

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface UserSettingsContextValue {
  profile: UserProfile
  securitySettings: SecuritySettings
  notificationCategories: NotificationCategory[]
  onProfileSave?: (profile: UserProfile) => void
  onPasswordChange?: (passwords: { current: string; new: string; confirm: string }) => void
  on2FAToggle?: (enabled: boolean) => void
  onNotificationToggle?: (id: string, channel: 'email' | 'push' | 'inApp', value: boolean) => void
  onDeleteAccount?: () => void
  onExportData?: () => void
  onDeactivateAccount?: () => void
  onLogoutAllSessions?: () => void
}

const UserSettingsContext = createContext<UserSettingsContextValue | null>(null)

const useUserSettings = () => {
  const ctx = useContext(UserSettingsContext)
  if (!ctx) {
    throw new Error('UserSettings components must be used within UserSettings')
  }
  return ctx
}

// ---------------------------------------------------------------------------
// UserSettings — root container
// ---------------------------------------------------------------------------

export type UserSettingsProps = ComponentProps<'div'> & {
  profile: UserProfile
  securitySettings: SecuritySettings
  notificationCategories: NotificationCategory[]
  defaultTab?: SettingsTab
  onProfileSave?: (profile: UserProfile) => void
  onPasswordChange?: (passwords: { current: string; new: string; confirm: string }) => void
  on2FAToggle?: (enabled: boolean) => void
  onNotificationToggle?: (id: string, channel: 'email' | 'push' | 'inApp', value: boolean) => void
  onDeleteAccount?: () => void
  onExportData?: () => void
  onDeactivateAccount?: () => void
  onLogoutAllSessions?: () => void
}

export const UserSettings = memo(
  ({
    className,
    profile,
    securitySettings,
    notificationCategories,
    defaultTab = 'profile',
    onProfileSave,
    onPasswordChange,
    on2FAToggle,
    onNotificationToggle,
    onDeleteAccount,
    onExportData,
    onDeactivateAccount,
    onLogoutAllSessions,
    ...props
  }: UserSettingsProps) => {
    const contextValue = useMemo(
      () => ({
        profile,
        securitySettings,
        notificationCategories,
        onProfileSave,
        onPasswordChange,
        on2FAToggle,
        onNotificationToggle,
        onDeleteAccount,
        onExportData,
        onDeactivateAccount,
        onLogoutAllSessions,
      }),
      [
        profile,
        securitySettings,
        notificationCategories,
        onProfileSave,
        onPasswordChange,
        on2FAToggle,
        onNotificationToggle,
        onDeleteAccount,
        onExportData,
        onDeactivateAccount,
        onLogoutAllSessions,
      ],
    )

    return (
      <UserSettingsContext.Provider value={contextValue}>
        <div data-slot="user-settings" className={cn('flex flex-col gap-6', className)} {...props}>
          <Tabs defaultValue={defaultTab} orientation="vertical" className="flex gap-6">
            <TabsList variant="line" className="min-w-40">
              <TabsTrigger value="profile">
                <UserIcon />
                Profile
              </TabsTrigger>
              <TabsTrigger value="security">
                <ShieldIcon />
                Security
              </TabsTrigger>
              <TabsTrigger value="notifications">
                <BellIcon />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="danger-zone">
                <AlertTriangleIcon />
                Danger Zone
              </TabsTrigger>
            </TabsList>
            <TabsContent value="profile" className="flex-1">
              <UserSettingsProfile />
            </TabsContent>
            <TabsContent value="security" className="flex-1">
              <UserSettingsSecurity />
            </TabsContent>
            <TabsContent value="notifications" className="flex-1">
              <UserSettingsNotifications />
            </TabsContent>
            <TabsContent value="danger-zone" className="flex-1">
              <UserSettingsDangerZone />
            </TabsContent>
          </Tabs>
        </div>
      </UserSettingsContext.Provider>
    )
  },
)

// ---------------------------------------------------------------------------
// UserSettingsSection
// ---------------------------------------------------------------------------

export type UserSettingsSectionProps = ComponentProps<'div'> & {
  title: string
  description?: string
  children?: ReactNode
}

export const UserSettingsSection = ({
  className,
  title,
  description,
  children,
  ...props
}: UserSettingsSectionProps) => (
  <div
    data-slot="user-settings-section"
    className={cn('flex flex-col gap-4', className)}
    {...props}
  >
    <div className="flex flex-col gap-1">
      <h3 className="text-base font-medium">{title}</h3>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
    </div>
    {children}
    <Separator />
  </div>
)

// ---------------------------------------------------------------------------
// UserSettingsProfile
// ---------------------------------------------------------------------------

export type UserSettingsProfileProps = ComponentProps<'div'>

export const UserSettingsProfile = ({ className, ...props }: UserSettingsProfileProps) => {
  const { profile, onProfileSave } = useUserSettings()

  const [name, setName] = useState(profile.name)
  const [email, setEmail] = useState(profile.email)
  const [bio, setBio] = useState(profile.bio ?? '')

  const handleSave = useCallback(() => {
    onProfileSave?.({ avatar: profile.avatar, name, email, bio })
  }, [onProfileSave, profile.avatar, name, email, bio])

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()

  return (
    <div
      data-slot="user-settings-profile"
      className={cn('flex flex-col gap-6', className)}
      {...props}
    >
      <UserSettingsSection title="Profile" description="Update your personal information.">
        <div className="flex items-center gap-4">
          <Avatar size="lg">
            {profile.avatar ? <AvatarImage src={profile.avatar} alt={name} /> : null}
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium">{name}</span>
            <span className="text-xs text-muted-foreground">{email}</span>
          </div>
        </div>
      </UserSettingsSection>

      <UserSettingsSection title="Name">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="profile-name">Full name</Label>
          <Input
            id="profile-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
          />
        </div>
      </UserSettingsSection>

      <UserSettingsSection title="Email">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="profile-email">Email address</Label>
          <Input
            id="profile-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@example.com"
          />
        </div>
      </UserSettingsSection>

      <UserSettingsSection title="Bio" description="A short description about yourself.">
        <textarea
          id="profile-bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell us about yourself..."
          rows={3}
          className="min-h-[80px] w-full rounded-md border border-input bg-transparent px-2.5 py-1.5 text-sm shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </UserSettingsSection>

      <div className="flex justify-end">
        <Button onClick={handleSave}>Save changes</Button>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// UserSettingsSecurity
// ---------------------------------------------------------------------------

export type UserSettingsSecurityProps = ComponentProps<'div'>

export const UserSettingsSecurity = ({ className, ...props }: UserSettingsSecurityProps) => {
  const { securitySettings, onPasswordChange, on2FAToggle, onLogoutAllSessions } = useUserSettings()

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [twoFAOpen, setTwoFAOpen] = useState(false)
  const [local2FA, setLocal2FA] = useState(securitySettings.has2FA)

  const handlePasswordChange = useCallback(() => {
    onPasswordChange?.({
      current: currentPassword,
      new: newPassword,
      confirm: confirmPassword,
    })
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
  }, [onPasswordChange, currentPassword, newPassword, confirmPassword])

  const handle2FAToggle = useCallback(
    (enabled: boolean) => {
      if (enabled && !local2FA) {
        setTwoFAOpen(true)
      } else {
        setLocal2FA(enabled)
        on2FAToggle?.(enabled)
      }
    },
    [local2FA, on2FAToggle],
  )

  const handle2FAConfirm = useCallback(() => {
    setLocal2FA(true)
    on2FAToggle?.(true)
    setTwoFAOpen(false)
  }, [on2FAToggle])

  const lastChangedLabel = securitySettings.lastPasswordChange.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div
      data-slot="user-settings-security"
      className={cn('flex flex-col gap-6', className)}
      {...props}
    >
      <UserSettingsSection
        title="Change Password"
        description={`Last changed on ${lastChangedLabel}.`}
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="current-password">Current password</Label>
            <Input
              id="current-password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="new-password">New password</Label>
            <Input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="confirm-password">Confirm new password</Label>
            <Input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
            />
          </div>
          <div className="flex justify-end">
            <Button onClick={handlePasswordChange}>Update password</Button>
          </div>
        </div>
      </UserSettingsSection>

      <UserSettingsSection
        title="Two-Factor Authentication"
        description="Add an extra layer of security to your account."
      >
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">Authenticator app</span>
            <span className="text-xs text-muted-foreground">
              {local2FA ? 'Enabled' : 'Disabled'}
            </span>
          </div>
          <Switch checked={local2FA} onCheckedChange={handle2FAToggle} />
        </div>

        <Dialog open={twoFAOpen} onOpenChange={setTwoFAOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Set up Two-Factor Authentication</DialogTitle>
              <DialogDescription>
                Scan the QR code with your authenticator app (Google Authenticator, Authy,
                1Password, etc.) and enter the verification code below.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="flex size-36 items-center justify-center rounded-lg border border-dashed border-muted-foreground/30 bg-muted">
                <span className="text-xs text-muted-foreground">QR Code Placeholder</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Can&apos;t scan? Use the setup key:{' '}
                <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                  ABCD-EFGH-IJKL-MNOP
                </code>
              </p>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setTwoFAOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handle2FAConfirm}>Verify & Enable</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </UserSettingsSection>

      <UserSettingsSection
        title="Sessions"
        description={`${securitySettings.activeSessions} active session${securitySettings.activeSessions === 1 ? '' : 's'}.`}
      >
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">Active sessions</span>
            <span className="text-xs text-muted-foreground">
              Log out of all other sessions except this one.
            </span>
          </div>
          <Button variant="outline" size="sm" onClick={onLogoutAllSessions}>
            Log out all sessions
          </Button>
        </div>
      </UserSettingsSection>
    </div>
  )
}

// ---------------------------------------------------------------------------
// UserSettingsNotifications
// ---------------------------------------------------------------------------

export type UserSettingsNotificationsProps = ComponentProps<'div'>

export const UserSettingsNotifications = ({
  className,
  ...props
}: UserSettingsNotificationsProps) => {
  const { notificationCategories, onNotificationToggle } = useUserSettings()

  const [categories, setCategories] = useState(notificationCategories)

  const handleToggle = useCallback(
    (id: string, channel: 'email' | 'push' | 'inApp', value: boolean) => {
      setCategories((prev) =>
        prev.map((cat) => (cat.id === id ? { ...cat, [channel]: value } : cat)),
      )
      onNotificationToggle?.(id, channel, value)
    },
    [onNotificationToggle],
  )

  return (
    <div
      data-slot="user-settings-notifications"
      className={cn('flex flex-col gap-6', className)}
      {...props}
    >
      <UserSettingsSection
        title="Notification Preferences"
        description="Choose how and when you want to be notified."
      />

      {categories.map((category) => (
        <UserSettingsSection
          key={category.id}
          title={category.label}
          description={category.description}
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <Label>Email</Label>
              <Switch
                checked={category.email}
                onCheckedChange={(v) => handleToggle(category.id, 'email', v)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label>Push</Label>
              <Switch
                checked={category.push}
                onCheckedChange={(v) => handleToggle(category.id, 'push', v)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label>In-app</Label>
              <Switch
                checked={category.inApp}
                onCheckedChange={(v) => handleToggle(category.id, 'inApp', v)}
              />
            </div>
          </div>
        </UserSettingsSection>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// UserSettingsDangerZone
// ---------------------------------------------------------------------------

export type UserSettingsDangerZoneProps = ComponentProps<'div'>

export const UserSettingsDangerZone = ({ className, ...props }: UserSettingsDangerZoneProps) => {
  const { onDeleteAccount, onExportData, onDeactivateAccount } = useUserSettings()

  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deactivateOpen, setDeactivateOpen] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState('')
  const [deactivateConfirm, setDeactivateConfirm] = useState('')

  const handleDelete = useCallback(() => {
    onDeleteAccount?.()
    setDeleteOpen(false)
    setDeleteConfirm('')
  }, [onDeleteAccount])

  const handleDeactivate = useCallback(() => {
    onDeactivateAccount?.()
    setDeactivateOpen(false)
    setDeactivateConfirm('')
  }, [onDeactivateAccount])

  return (
    <div
      data-slot="user-settings-danger-zone"
      className={cn('flex flex-col gap-6', className)}
      {...props}
    >
      <UserSettingsSection
        title="Danger Zone"
        description="Irreversible actions. Please proceed with caution."
      />

      <Card className="border-destructive/30 bg-destructive/5">
        <div className="flex flex-col gap-4 px-6 pb-6">
          <div>
            <h4 className="text-sm font-medium text-destructive">Delete Account</h4>
            <p className="text-xs text-muted-foreground">
              Permanently delete your account and all associated data. This action cannot be undone.
            </p>
          </div>
          <div className="flex justify-end">
            <Button variant="destructive" size="sm" onClick={() => setDeleteOpen(true)}>
              <Trash2Icon />
              Delete Account
            </Button>
          </div>
        </div>
      </Card>

      <Card className="border-destructive/30 bg-destructive/5">
        <div className="flex flex-col gap-4 px-6 pb-6">
          <div>
            <h4 className="text-sm font-medium text-destructive">Deactivate Account</h4>
            <p className="text-xs text-muted-foreground">
              Temporarily deactivate your account. You can reactivate it later by logging in.
            </p>
          </div>
          <div className="flex justify-end">
            <Button variant="destructive" size="sm" onClick={() => setDeactivateOpen(true)}>
              Deactivate Account
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex flex-col gap-4 px-6 pb-6">
          <div>
            <h4 className="text-sm font-medium">Export Data</h4>
            <p className="text-xs text-muted-foreground">
              Download a copy of all your data in JSON format.
            </p>
          </div>
          <div className="flex justify-end">
            <Button variant="outline" size="sm" onClick={onExportData}>
              <DownloadIcon />
              Export Data
            </Button>
          </div>
        </div>
      </Card>

      {/* Delete Account Confirm Dialog */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-destructive">Delete Account</DialogTitle>
            <DialogDescription>
              This action is permanent and cannot be undone. All your data, including projects,
              settings, and history, will be permanently removed.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="delete-confirm">
              Type <span className="font-semibold">DELETE</span> to confirm
            </Label>
            <Input
              id="delete-confirm"
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
              placeholder="DELETE"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteConfirm !== 'DELETE'}
            >
              Delete Account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Deactivate Account Confirm Dialog */}
      <Dialog open={deactivateOpen} onOpenChange={setDeactivateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Deactivate Account</DialogTitle>
            <DialogDescription>
              Your account will be deactivated. You can reactivate it at any time by logging back
              in. Your data will be preserved.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="deactivate-confirm">
              Type <span className="font-semibold">DEACTIVATE</span> to confirm
            </Label>
            <Input
              id="deactivate-confirm"
              value={deactivateConfirm}
              onChange={(e) => setDeactivateConfirm(e.target.value)}
              placeholder="DEACTIVATE"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeactivateOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeactivate}
              disabled={deactivateConfirm !== 'DEACTIVATE'}
            >
              Deactivate Account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
