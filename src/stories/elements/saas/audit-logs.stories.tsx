import type { Meta, StoryObj } from '@storybook/react'

import {
  AuditLog,
  AuditLogDetail,
  AuditLogFilter,
  AuditLogItem,
  AuditLogList,
} from '#/elements/saas/audit-logs'
import type { AuditEvent } from '#/elements/saas/audit-logs'

const meta: Meta<typeof AuditLog> = {
  title: 'Elements/SaaS/AuditLogs',
  component: AuditLog,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof AuditLog>

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

const now = new Date()

const sampleEvents: AuditEvent[] = [
  {
    id: 'evt_001',
    actor: { name: 'Alice Johnson', email: 'alice@example.com' },
    action: 'create',
    resource: 'Project',
    resourceId: 'proj_123',
    details: { name: 'New Website', status: 'active' },
    ipAddress: '192.168.1.10',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    createdAt: new Date(now.getTime() - 5 * 60 * 1000),
  },
  {
    id: 'evt_002',
    actor: { name: 'Bob Smith', email: 'bob@example.com' },
    action: 'update',
    resource: 'User',
    resourceId: 'usr_456',
    details: { before: { role: 'member' }, after: { role: 'admin' } },
    ipAddress: '10.0.0.42',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    createdAt: new Date(now.getTime() - 15 * 60 * 1000),
  },
  {
    id: 'evt_003',
    actor: { name: 'Alice Johnson', email: 'alice@example.com' },
    action: 'delete',
    resource: 'Document',
    resourceId: 'doc_789',
    details: { title: 'Draft Proposal', deletedBy: 'alice@example.com' },
    ipAddress: '192.168.1.10',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    createdAt: new Date(now.getTime() - 30 * 60 * 1000),
  },
  {
    id: 'evt_004',
    actor: { name: 'Carol Davis', email: 'carol@example.com' },
    action: 'read',
    resource: 'Report',
    resourceId: 'rpt_101',
    ipAddress: '172.16.0.88',
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64)',
    createdAt: new Date(now.getTime() - 60 * 60 * 1000),
  },
  {
    id: 'evt_005',
    actor: { name: 'Bob Smith', email: 'bob@example.com' },
    action: 'create',
    resource: 'API Key',
    resourceId: 'key_202',
    details: { scopes: ['read', 'write'], name: 'Production Key' },
    ipAddress: '10.0.0.42',
    userAgent: 'PostmanRuntime/7.36.0',
    createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000),
  },
  {
    id: 'evt_006',
    actor: { name: 'Diana Lee', email: 'diana@example.com' },
    action: 'update',
    resource: 'Settings',
    resourceId: 'set_303',
    details: { before: { theme: 'light' }, after: { theme: 'dark' } },
    ipAddress: '192.168.5.23',
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',
    createdAt: new Date(now.getTime() - 3 * 60 * 60 * 1000),
  },
  {
    id: 'evt_007',
    actor: { name: 'Alice Johnson', email: 'alice@example.com' },
    action: 'read',
    resource: 'Invoice',
    resourceId: 'inv_404',
    ipAddress: '192.168.1.10',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    createdAt: new Date(now.getTime() - 4 * 60 * 60 * 1000),
  },
  {
    id: 'evt_008',
    actor: { name: 'Eve Wilson', email: 'eve@example.com' },
    action: 'delete',
    resource: 'Webhook',
    resourceId: 'wh_505',
    details: { url: 'https://example.com/hooks', events: ['user.created', 'user.deleted'] },
    ipAddress: '172.16.0.10',
    userAgent: 'curl/8.1.2',
    createdAt: new Date(now.getTime() - 6 * 60 * 60 * 1000),
  },
  {
    id: 'evt_009',
    actor: { name: 'Bob Smith', email: 'bob@example.com' },
    action: 'update',
    resource: 'Project',
    resourceId: 'proj_123',
    details: { before: { status: 'draft' }, after: { status: 'active' } },
    ipAddress: '10.0.0.42',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    createdAt: new Date(now.getTime() - 8 * 60 * 60 * 1000),
  },
  {
    id: 'evt_010',
    actor: { name: 'Carol Davis', email: 'carol@example.com' },
    action: 'create',
    resource: 'Team',
    resourceId: 'team_606',
    details: { name: 'Engineering', members: 8 },
    ipAddress: '172.16.0.88',
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64)',
    createdAt: new Date(now.getTime() - 12 * 60 * 60 * 1000),
  },
  {
    id: 'evt_011',
    actor: { name: 'Frank Brown', email: 'frank@example.com' },
    action: 'read',
    resource: 'Dashboard',
    resourceId: 'dash_707',
    ipAddress: '192.168.10.5',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    createdAt: new Date(now.getTime() - 18 * 60 * 60 * 1000),
  },
  {
    id: 'evt_012',
    actor: { name: 'Diana Lee', email: 'diana@example.com' },
    action: 'update',
    resource: 'User',
    resourceId: 'usr_808',
    details: { before: { email: 'old@example.com' }, after: { email: 'new@example.com' } },
    ipAddress: '192.168.5.23',
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',
    createdAt: new Date(now.getTime() - 24 * 60 * 60 * 1000),
  },
  {
    id: 'evt_013',
    actor: { name: 'Alice Johnson', email: 'alice@example.com' },
    action: 'delete',
    resource: 'Document',
    resourceId: 'doc_909',
    details: { title: 'Old Draft', reason: 'No longer needed' },
    ipAddress: '192.168.1.10',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'evt_014',
    actor: { name: 'Eve Wilson', email: 'eve@example.com' },
    action: 'create',
    resource: 'Webhook',
    resourceId: 'wh_010',
    details: { url: 'https://api.example.com/events', events: ['*'] },
    ipAddress: '172.16.0.10',
    userAgent: 'curl/8.1.2',
    createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'evt_015',
    actor: { name: 'Bob Smith', email: 'bob@example.com' },
    action: 'read',
    resource: 'Audit Log',
    resourceId: 'audit_111',
    ipAddress: '10.0.0.42',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
  },
]

// ---------------------------------------------------------------------------
// Helper: render function
// ---------------------------------------------------------------------------

function AuditLogStory({ events }: { events: AuditEvent[] }) {
  return (
    <AuditLog events={events}>
      <AuditLogFilter />
      <AuditLogList />
    </AuditLog>
  )
}

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => <AuditLogStory events={sampleEvents} />,
}

export const FilteredView: Story = {
  render: () => <AuditLogStory events={sampleEvents} />,
}

export const ExpandedRow: Story = {
  render: () => <AuditLogStory events={sampleEvents} />,
}

export const EmptyState: Story = {
  render: () => <AuditLogStory events={[]} />,
}

export const PaginatedView: Story = {
  render: () => <AuditLogStory events={sampleEvents} />,
}

export const SingleEvent: Story = {
  render: () => {
    const event = sampleEvents.find((e) => e.action === 'update')!
    return (
      <AuditLog events={[event]}>
        <AuditLogList />
      </AuditLog>
    )
  },
}

export const CreateOnlyEvents: Story = {
  render: () => {
    const createEvents = sampleEvents.filter((e) => e.action === 'create')
    return <AuditLogStory events={createEvents} />
  },
}
