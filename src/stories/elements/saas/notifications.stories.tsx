import type { Meta, StoryObj } from '@storybook/react'

import {
  NotificationBell,
  NotificationCenter,
  NotificationInbox,
  NotificationItem,
  NotificationPreferences,
} from '#/elements/saas/notifications'
import type { Notification, NotificationCategory } from '#/elements/saas/notifications'

const meta: Meta<typeof NotificationCenter> = {
  title: 'Elements/Saas/Notifications',
  component: NotificationCenter,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof NotificationCenter>

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

const sampleNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'info',
    title: 'Welcome to the platform!',
    description: 'Get started by completing your profile and onboarding steps.',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 5), // 5 min ago
  },
  {
    id: 'n2',
    type: 'success',
    title: 'Payment received',
    description: 'Your invoice #INV-2024-042 has been paid successfully.',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 min ago
  },
  {
    id: 'n3',
    type: 'warning',
    title: 'Storage almost full',
    description: 'You have used 92% of your storage quota. Consider upgrading.',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
  },
  {
    id: 'n4',
    type: 'error',
    title: 'Deployment failed',
    description: 'The latest deployment to production has failed. Check the logs for details.',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
  },
  {
    id: 'n5',
    type: 'info',
    title: 'New team member joined',
    description: 'Maria Silva has accepted your invitation and joined the workspace.',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
  },
  {
    id: 'n6',
    type: 'success',
    title: 'Backup completed',
    description: 'Your scheduled database backup has completed successfully.',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
  },
]

const samplePreferences: NotificationCategory[] = [
  {
    id: 'billing',
    label: 'Billing & Payments',
    description: 'Invoices, payment confirmations, and subscription updates.',
    enabled: true,
    channels: ['email', 'inApp'],
  },
  {
    id: 'security',
    label: 'Security',
    description: 'Login alerts, password changes, and suspicious activity.',
    enabled: true,
    channels: ['email', 'push', 'inApp'],
  },
  {
    id: 'deployments',
    label: 'Deployments',
    description: 'Build status, deployment results, and environment changes.',
    enabled: true,
    channels: ['push', 'inApp'],
  },
  {
    id: 'marketing',
    label: 'Product Updates',
    description: 'New features, tips, and product announcements.',
    enabled: false,
    channels: ['email'],
  },
]

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <NotificationCenter notifications={sampleNotifications} preferences={samplePreferences}>
      <div className="mx-auto max-w-2xl">
        <NotificationInbox />
        <NotificationPreferences className="mt-8" />
      </div>
    </NotificationCenter>
  ),
}

export const BellOnly: Story = {
  render: () => (
    <div className="flex justify-center">
      <NotificationBell notifications={sampleNotifications} />
    </div>
  ),
}

export const Preferences: Story = {
  name: 'Preferences Only',
  render: () => (
    <NotificationCenter notifications={[]} preferences={samplePreferences}>
      <div className="mx-auto max-w-2xl">
        <NotificationPreferences />
      </div>
    </NotificationCenter>
  ),
}

export const EmptyState: Story = {
  render: () => (
    <NotificationCenter notifications={[]} preferences={[]}>
      <div className="mx-auto max-w-2xl">
        <NotificationInbox />
      </div>
    </NotificationCenter>
  ),
}

export const SingleItem: Story = {
  name: 'Single Notification Item',
  render: () => {
    const notification: Notification = {
      id: 'demo',
      type: 'warning',
      title: 'Trial expiring soon',
      description: 'Your free trial ends in 3 days. Add a payment method to continue.',
      read: false,
      createdAt: new Date(),
    }

    return (
      <NotificationCenter notifications={[notification]} preferences={[]}>
        <div className="mx-auto max-w-md">
          <NotificationItem notification={notification} />
        </div>
      </NotificationCenter>
    )
  },
}
