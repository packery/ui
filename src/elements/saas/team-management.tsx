'use client'

import { Avatar, AvatarFallback, AvatarImage } from '#/components/avatar'
import { Badge } from '#/components/badge'
import { Button } from '#/components/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#/components/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#/components/dropdown-menu'
import { Input } from '#/components/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#/components/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '#/components/table'
import { cn } from '#/lib/utils'
import { Crown, Mail, MoreHorizontal, Search, Shield, Trash2, UserPlus } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { createContext, memo, useCallback, useContext, useMemo, useState } from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface TeamMember {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'owner' | 'admin' | 'member' | 'viewer'
  joinedAt: Date
}

export interface TeamInvite {
  id: string
  email: string
  role: TeamMember['role']
  status: 'pending' | 'accepted' | 'expired'
  invitedAt: Date
}

export interface RolePermissions {
  role: TeamMember['role']
  permissions: string[]
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface TeamContextValue {
  members: TeamMember[]
  invites: TeamInvite[]
  currentUserRole: TeamMember['role']
  updateRole: (memberId: string, role: TeamMember['role']) => void
  removeMember: (memberId: string) => void
  sendInvite: (email: string, role: TeamMember['role']) => void
  revokeInvite: (inviteId: string) => void
}

const TeamContext = createContext<TeamContextValue | null>(null)

export const useTeam = () => {
  const ctx = useContext(TeamContext)
  if (!ctx) {
    throw new Error('Team components must be used within TeamManager')
  }
  return ctx
}

// ---------------------------------------------------------------------------
// Role helpers
// ---------------------------------------------------------------------------

const ROLE_LABELS: Record<TeamMember['role'], string> = {
  owner: 'Owner',
  admin: 'Admin',
  member: 'Member',
  viewer: 'Viewer',
}

const ROLE_STYLES: Record<TeamMember['role'], string> = {
  owner: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  admin: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  member: 'border-border text-foreground',
  viewer: 'text-muted-foreground',
}

const ROLE_ORDER: TeamMember['role'][] = ['owner', 'admin', 'member', 'viewer']

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

const formatDate = (date: Date) => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

// ---------------------------------------------------------------------------
// TeamManager — root container with context provider
// ---------------------------------------------------------------------------

export type TeamManagerProps = ComponentProps<'div'> & {
  members: TeamMember[]
  invites?: TeamInvite[]
  currentUserRole?: TeamMember['role']
  onUpdateRole?: (memberId: string, role: TeamMember['role']) => void
  onRemoveMember?: (memberId: string) => void
  onSendInvite?: (email: string, role: TeamMember['role']) => void
  onRevokeInvite?: (inviteId: string) => void
}

export const TeamManager = memo(
  ({
    className,
    members,
    invites = [],
    currentUserRole = 'admin',
    onUpdateRole,
    onRemoveMember,
    onSendInvite,
    onRevokeInvite,
    children,
    ...props
  }: TeamManagerProps) => {
    const [search, setSearch] = useState('')
    const [roleFilter, setRoleFilter] = useState<TeamMember['role'] | 'all'>('all')

    const filteredMembers = useMemo(() => {
      return members.filter((m) => {
        const matchesSearch =
          !search ||
          m.name.toLowerCase().includes(search.toLowerCase()) ||
          m.email.toLowerCase().includes(search.toLowerCase())
        const matchesRole = roleFilter === 'all' || m.role === roleFilter
        return matchesSearch && matchesRole
      })
    }, [members, search, roleFilter])

    const contextValue = useMemo<TeamContextValue>(
      () => ({
        members,
        invites,
        currentUserRole,
        updateRole: onUpdateRole ?? (() => {}),
        removeMember: onRemoveMember ?? (() => {}),
        sendInvite: onSendInvite ?? (() => {}),
        revokeInvite: onRevokeInvite ?? (() => {}),
      }),
      [
        members,
        invites,
        currentUserRole,
        onUpdateRole,
        onRemoveMember,
        onSendInvite,
        onRevokeInvite,
      ],
    )

    const [inviteOpen, setInviteOpen] = useState(false)
    const [inviteEmail, setInviteEmail] = useState('')
    const [inviteRole, setInviteRole] = useState<TeamMember['role']>('member')

    const handleSendInvite = useCallback(() => {
      if (!inviteEmail.trim()) return
      contextValue.sendInvite(inviteEmail.trim(), inviteRole)
      setInviteEmail('')
      setInviteRole('member')
      setInviteOpen(false)
    }, [inviteEmail, inviteRole, contextValue])

    return (
      <TeamContext.Provider value={contextValue}>
        <div data-slot="team-manager" className={cn('w-full space-y-6', className)} {...props}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute inset-y-0 start-2.5 size-4 text-muted-foreground" />
                <Input
                  className="ps-8 w-64"
                  placeholder="Search members..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Select
                value={roleFilter}
                onValueChange={(v) => setRoleFilter(v as TeamMember['role'] | 'all')}
              >
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="All roles" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All roles</SelectItem>
                  {ROLE_ORDER.map((role) => (
                    <SelectItem key={role} value={role}>
                      {ROLE_LABELS[role]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
              <DialogTrigger asChild>
                <Button>
                  <UserPlus />
                  Invite Member
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Invite team member</DialogTitle>
                  <DialogDescription>Send an invitation email to join your team.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input
                      type="email"
                      placeholder="colleague@company.com"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Role</label>
                    <Select
                      value={inviteRole}
                      onValueChange={(v) => setInviteRole(v as TeamMember['role'])}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {ROLE_ORDER.filter((r) => r !== 'owner').map((role) => (
                          <SelectItem key={role} value={role}>
                            {ROLE_LABELS[role]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleSendInvite}>Send Invite</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div data-slot="team-member-list" className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12" />
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMembers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                      No members found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredMembers.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell>
                        <Avatar size="sm">
                          {member.avatar && <AvatarImage src={member.avatar} alt={member.name} />}
                          <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
                        </Avatar>
                      </TableCell>
                      <TableCell className="font-medium">{member.name}</TableCell>
                      <TableCell className="text-muted-foreground">{member.email}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn('capitalize', ROLE_STYLES[member.role])}
                        >
                          {ROLE_LABELS[member.role]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(member.joinedAt)}
                      </TableCell>
                      <TableCell>
                        {member.role !== 'owner' && (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon-sm">
                                <MoreHorizontal />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() =>
                                  contextValue.updateRole(
                                    member.id,
                                    member.role === 'admin' ? 'member' : 'admin',
                                  )
                                }
                              >
                                <Shield />
                                Change Role
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                variant="destructive"
                                onClick={() => contextValue.removeMember(member.id)}
                              >
                                <Trash2 />
                                Remove
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {invites.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Pending Invites</h3>
              <div data-slot="team-invite" className="rounded-md border divide-y">
                {invites.map((invite) => (
                  <div key={invite.id} className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Mail className="size-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{invite.email}</p>
                        <p className="text-xs text-muted-foreground">
                          {ROLE_LABELS[invite.role]} · Invited {formatDate(invite.invitedAt)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant="outline"
                        className={cn(
                          invite.status === 'pending' &&
                            'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
                          invite.status === 'accepted' &&
                            'bg-green-500/10 text-green-500 border-green-500/20',
                          invite.status === 'expired' && 'bg-muted text-muted-foreground',
                        )}
                      >
                        {invite.status}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => contextValue.revokeInvite(invite.id)}
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {children}
        </div>
      </TeamContext.Provider>
    )
  },
)

// ---------------------------------------------------------------------------
// TeamMemberList — table/list of members with search + filter
// ---------------------------------------------------------------------------

export type TeamMemberListProps = ComponentProps<'div'>

export const TeamMemberList = ({ className, ...props }: TeamMemberListProps) => {
  const { members } = useTeam()

  return (
    <div data-slot="team-member-list" className={cn('rounded-md border', className)} {...props}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12" />
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                No members found
              </TableCell>
            </TableRow>
          ) : (
            members.map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <Avatar size="sm">
                    {member.avatar && <AvatarImage src={member.avatar} alt={member.name} />}
                    <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
                  </Avatar>
                </TableCell>
                <TableCell className="font-medium">{member.name}</TableCell>
                <TableCell className="text-muted-foreground">{member.email}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn('capitalize', ROLE_STYLES[member.role])}>
                    {ROLE_LABELS[member.role]}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(member.joinedAt)}
                </TableCell>
                <TableCell>
                  {member.role !== 'owner' && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                          <MoreHorizontal />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() =>
                            useTeam().updateRole(
                              member.id,
                              member.role === 'admin' ? 'member' : 'admin',
                            )
                          }
                        >
                          <Shield />
                          Change Role
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => useTeam().removeMember(member.id)}
                        >
                          <Trash2 />
                          Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

// ---------------------------------------------------------------------------
// TeamMemberItem — member row
// ---------------------------------------------------------------------------

export type TeamMemberItemProps = ComponentProps<'tr'> & {
  member: TeamMember
}

export const TeamMemberItem = ({ className, member, ...props }: TeamMemberItemProps) => {
  const { updateRole, removeMember } = useTeam()

  return (
    <TableRow data-slot="team-member-item" className={className} {...props}>
      <TableCell>
        <Avatar size="sm">
          {member.avatar && <AvatarImage src={member.avatar} alt={member.name} />}
          <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
        </Avatar>
      </TableCell>
      <TableCell className="font-medium">{member.name}</TableCell>
      <TableCell className="text-muted-foreground">{member.email}</TableCell>
      <TableCell>
        <TeamMemberRole role={member.role} />
      </TableCell>
      <TableCell className="text-muted-foreground">{formatDate(member.joinedAt)}</TableCell>
      <TableCell>
        {member.role !== 'owner' && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => updateRole(member.id, member.role === 'admin' ? 'member' : 'admin')}
              >
                <Shield />
                Change Role
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onClick={() => removeMember(member.id)}>
                <Trash2 />
                Remove
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </TableCell>
    </TableRow>
  )
}

// ---------------------------------------------------------------------------
// TeamMemberRole — role badge (color-coded)
// ---------------------------------------------------------------------------

export type TeamMemberRoleProps = ComponentProps<'div'> & {
  role: TeamMember['role']
}

export const TeamMemberRole = ({ className, role, ...props }: TeamMemberRoleProps) => (
  <div data-slot="team-member-role" className={cn('inline-flex', className)} {...props}>
    <Badge variant="outline" className={cn('capitalize', ROLE_STYLES[role])}>
      {ROLE_LABELS[role]}
    </Badge>
  </div>
)

// ---------------------------------------------------------------------------
// TeamInvite — invite form
// ---------------------------------------------------------------------------

export type TeamInviteProps = ComponentProps<typeof Dialog> & {
  trigger?: ReactNode
}

export const TeamInvite = ({ trigger, children, ...props }: TeamInviteProps) => {
  const { sendInvite } = useTeam()
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<TeamMember['role']>('member')

  const handleSend = useCallback(() => {
    if (!email.trim()) return
    sendInvite(email.trim(), role)
    setEmail('')
    setRole('member')
    setOpen(false)
  }, [email, role, sendInvite])

  return (
    <Dialog open={open} onOpenChange={setOpen} {...props}>
      {trigger ?? (
        <DialogTrigger asChild>
          <Button>
            <UserPlus />
            Invite Member
          </Button>
        </DialogTrigger>
      )}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite team member</DialogTitle>
          <DialogDescription>Send an invitation email to join your team.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <Input
              type="email"
              placeholder="colleague@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Role</label>
            <Select value={role} onValueChange={(v) => setRole(v as TeamMember['role'])}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ROLE_ORDER.filter((r) => r !== 'owner').map((r) => (
                  <SelectItem key={r} value={r}>
                    {ROLE_LABELS[r]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSend}>Send Invite</Button>
        </DialogFooter>
      </DialogContent>
      {children}
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// TeamPermissions — permission matrix
// ---------------------------------------------------------------------------

export type TeamPermissionsProps = ComponentProps<'div'> & {
  permissions: RolePermissions[]
}

export const TeamPermissions = ({ className, permissions, ...props }: TeamPermissionsProps) => (
  <div data-slot="team-permissions" className={cn('space-y-4', className)} {...props}>
    <h3 className="text-sm font-medium">Role Permissions</h3>
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Role</TableHead>
            <TableHead>Permissions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {permissions.map((rp) => (
            <TableRow key={rp.role}>
              <TableCell>
                <Badge variant="outline" className={cn('capitalize', ROLE_STYLES[rp.role])}>
                  {ROLE_LABELS[rp.role]}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1.5">
                  {rp.permissions.map((perm) => (
                    <Badge key={perm} variant="secondary" className="text-xs">
                      {perm}
                    </Badge>
                  ))}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  </div>
)

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export type { TeamContextValue }
