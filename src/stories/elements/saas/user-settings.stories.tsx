import type { Meta, StoryObj } from '@storybook/react'

import {
  UserSettings,
  UserSettingsSection,
  UserSettingsProfile,
  UserSettingsSecurity,
  UserSettingsNotifications,
  UserSettingsDangerZone,
} from '#/elements/saas/user-settings'
import type {
  UserProfile,
  SecuritySettings,
  NotificationCategory,
} from '#/elements/saas/user-settings'

const meta: Meta<typeof UserSettings> = {
  title: 'Elements/Saas/UserSettings',
  component: UserSettings,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof UserSettings>

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

const sampleProfile: UserProfile = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  bio: 'Full-stack developer & open source enthusiast. Building the future of SaaS.',
}

const sampleSecurity: SecuritySettings = {
  has2FA: false,
  lastPasswordChange: new Date('2026-03-15'),
  activeSessions: 3,
}

const sampleNotificationCategories: NotificationCategory[] = [
  {
    id: 'billing',
    label: 'Billing',
    description: 'Payment receipts, invoices, and subscription changes',
    email: true,
    push: false,
    inApp: true,
  },
  {
    id: 'security',
    label: 'Security',
    description: 'Password changes, 2FA alerts, and suspicious login attempts',
    email: true,
    push: true,
    inApp: true,
  },
  {
    id: 'product',
    label: 'Product Updates',
    description: 'New features, improvements, and product announcements',
    email: true,
    push: false,
    inApp: true,
  },
  {
    id: 'social',
    label: 'Social',
    description: 'Comments, mentions, and collaboration invites',
    email: false,
    push: true,
    inApp: true,
  },
  {
    id: 'marketing',
    label: 'Marketing',
    description: 'Tips, tutorials, and promotional offers',
    email: false,
    push: false,
    inApp: false,
  },
]

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <UserSettings
      className="max-w-3xl mx-auto my-12"
      profile={sampleProfile}
      securitySettings={sampleSecurity}
      notificationCategories={sampleNotificationCategories}
      onProfileSave={(profile) => console.log('Profile saved:', profile)}
      onPasswordChange={(passwords) => console.log('Password change:', passwords)}
      on2FAToggle={(enabled) => console.log('2FA toggled:', enabled)}
      onNotificationToggle={(id, channel, value) =>
        console.log('Notification toggle:', { id, channel, value })
      }
      onDeleteAccount={() => console.log('Delete account requested')}
      onExportData={() => console.log('Export data requested')}
      onDeactivateAccount={() => console.log('Deactivate account requested')}
      onLogoutAllSessions={() => console.log('Logout all sessions requested')}
    />
  ),
}

export const ProfileTab: Story = {
  render: () => (
    <UserSettings
      className="max-w-3xl mx-auto my-12"
      profile={sampleProfile}
      securitySettings={sampleSecurity}
      notificationCategories={sampleNotificationCategories}
      defaultTab="profile"
      onProfileSave={(profile) => console.log('Profile saved:', profile)}
      onPasswordChange={(passwords) => console.log('Password change:', passwords)}
      on2FAToggle={(enabled) => console.log('2FA toggled:', enabled)}
      onNotificationToggle={(id, channel, value) =>
        console.log('Notification toggle:', { id, channel, value })
      }
      onDeleteAccount={() => console.log('Delete account requested')}
      onExportData={() => console.log('Export data requested')}
      onDeactivateAccount={() => console.log('Deactivate account requested')}
      onLogoutAllSessions={() => console.log('Logout all sessions requested')}
    />
  ),
}

export const SecurityTab: Story = {
  render: () => (
    <UserSettings
      className="max-w-3xl mx-auto my-12"
      profile={sampleProfile}
      securitySettings={sampleSecurity}
      notificationCategories={sampleNotificationCategories}
      defaultTab="security"
      onProfileSave={(profile) => console.log('Profile saved:', profile)}
      onPasswordChange={(passwords) => console.log('Password change:', passwords)}
      on2FAToggle={(enabled) => console.log('2FA toggled:', enabled)}
      onNotificationToggle={(id, channel, value) =>
        console.log('Notification toggle:', { id, channel, value })
      }
      onDeleteAccount={() => console.log('Delete account requested')}
      onExportData={() => console.log('Export data requested')}
      onDeactivateAccount={() => console.log('Deactivate account requested')}
      onLogoutAllSessions={() => console.log('Logout all sessions requested')}
    />
  ),
}

export const DangerZoneTab: Story = {
  render: () => (
    <UserSettings
      className="max-w-3xl mx-auto my-12"
      profile={sampleProfile}
      securitySettings={sampleSecurity}
      notificationCategories={sampleNotificationCategories}
      defaultTab="danger-zone"
      onProfileSave={(profile) => console.log('Profile saved:', profile)}
      onPasswordChange={(passwords) => console.log('Password change:', passwords)}
      on2FAToggle={(enabled) => console.log('2FA toggled:', enabled)}
      onNotificationToggle={(id, channel, value) =>
        console.log('Notification toggle:', { id, channel, value })
      }
      onDeleteAccount={() => console.log('Delete account requested')}
      onExportData={() => console.log('Export data requested')}
      onDeactivateAccount={() => console.log('Deactivate account requested')}
      onLogoutAllSessions={() => console.log('Logout all sessions requested')}
    />
  ),
}
