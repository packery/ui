import type { Meta, StoryObj } from '@storybook/react'

import {
  TeamInvite,
  TeamManager,
  TeamMemberItem,
  TeamMemberList,
  TeamMemberRole,
  TeamPermissions,
} from '#/elements/saas/team-management'
import type {
  RolePermissions,
  TeamInvite as TTeamInvite,
  TeamMember,
} from '#/elements/saas/team-management'

const meta: Meta<typeof TeamManager> = {
  title: 'Elements/Saas/TeamManagement',
  component: TeamManager,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof TeamManager>

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

const sampleMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@acme.com',
    role: 'owner',
    joinedAt: new Date('2025-01-15'),
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@acme.com',
    role: 'admin',
    joinedAt: new Date('2025-03-20'),
  },
  {
    id: '3',
    name: 'Carol White',
    email: 'carol@acme.com',
    role: 'admin',
    joinedAt: new Date('2025-06-01'),
  },
  {
    id: '4',
    name: 'Dan Brown',
    email: 'dan@acme.com',
    role: 'member',
    joinedAt: new Date('2025-08-12'),
  },
  {
    id: '5',
    name: 'Eve Davis',
    email: 'eve@acme.com',
    role: 'viewer',
    joinedAt: new Date('2025-11-01'),
  },
]

const sampleInvites: TTeamInvite[] = [
  {
    id: 'inv-1',
    email: 'frank@acme.com',
    role: 'member',
    status: 'pending',
    invitedAt: new Date('2026-04-28'),
  },
  {
    id: 'inv-2',
    email: 'grace@acme.com',
    role: 'admin',
    status: 'pending',
    invitedAt: new Date('2026-05-01'),
  },
]

const samplePermissions: RolePermissions[] = [
  {
    role: 'owner',
    permissions: [
      'manage_members',
      'manage_billing',
      'manage_roles',
      'delete_workspace',
      'manage_integrations',
      'view_analytics',
    ],
  },
  {
    role: 'admin',
    permissions: ['manage_members', 'manage_billing', 'manage_integrations', 'view_analytics'],
  },
  {
    role: 'member',
    permissions: ['view_members', 'create_content', 'edit_content', 'view_analytics'],
  },
  {
    role: 'viewer',
    permissions: ['view_members', 'view_content', 'view_analytics'],
  },
]

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <TeamManager
      className="max-w-4xl mx-auto my-12"
      members={sampleMembers}
      invites={sampleInvites}
      currentUserRole="admin"
      onUpdateRole={(id, role) => console.log('Update role:', id, role)}
      onRemoveMember={(id) => console.log('Remove member:', id)}
      onSendInvite={(email, role) => console.log('Send invite:', email, role)}
      onRevokeInvite={(id) => console.log('Revoke invite:', id)}
    />
  ),
}

export const InviteDialog: Story = {
  render: () => (
    <TeamManager
      className="max-w-4xl mx-auto my-12"
      members={sampleMembers}
      currentUserRole="admin"
      onUpdateRole={(id, role) => console.log('Update role:', id, role)}
      onRemoveMember={(id) => console.log('Remove member:', id)}
      onSendInvite={(email, role) => console.log('Send invite:', email, role)}
      onRevokeInvite={(id) => console.log('Revoke invite:', id)}
    >
      <div className="flex justify-center pt-4">
        <TeamInvite onOpenChange={(open) => console.log('Invite dialog:', open)} />
      </div>
    </TeamManager>
  ),
}

export const PermissionsView: Story = {
  render: () => (
    <TeamManager
      className="max-w-4xl mx-auto my-12"
      members={sampleMembers}
      currentUserRole="admin"
      onUpdateRole={(id, role) => console.log('Update role:', id, role)}
      onRemoveMember={(id) => console.log('Remove member:', id)}
      onSendInvite={(email, role) => console.log('Send invite:', email, role)}
      onRevokeInvite={(id) => console.log('Revoke invite:', id)}
    >
      <TeamPermissions permissions={samplePermissions} className="mt-8" />
    </TeamManager>
  ),
}

export const SearchFilter: Story = {
  render: () => (
    <TeamManager
      className="max-w-4xl mx-auto my-12"
      members={sampleMembers}
      invites={sampleInvites}
      currentUserRole="admin"
      onUpdateRole={(id, role) => console.log('Update role:', id, role)}
      onRemoveMember={(id) => console.log('Remove member:', id)}
      onSendInvite={(email, role) => console.log('Send invite:', email, role)}
      onRevokeInvite={(id) => console.log('Revoke invite:', id)}
    />
  ),
}

export const MemberItem: Story = {
  render: () => (
    <TeamManager
      className="max-w-4xl mx-auto my-12"
      members={sampleMembers}
      currentUserRole="admin"
      onUpdateRole={(id, role) => console.log('Update role:', id, role)}
      onRemoveMember={(id) => console.log('Remove member:', id)}
      onSendInvite={(email, role) => console.log('Send invite:', email, role)}
      onRevokeInvite={(id) => console.log('Revoke invite:', id)}
    >
      <TeamMemberList className="mt-8" />
    </TeamManager>
  ),
}

export const RoleBadges: Story = {
  render: () => (
    <div className="flex gap-3 items-center p-8">
      <TeamMemberRole role="owner" />
      <TeamMemberRole role="admin" />
      <TeamMemberRole role="member" />
      <TeamMemberRole role="viewer" />
    </div>
  ),
}
