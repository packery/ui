import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './badge'

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'],
    },
    children: {
      control: 'text',
    },
    asChild: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  args: {
    children: 'Badge',
    variant: 'default',
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

/** Primary badge for common tags and labels. */
export const Default: Story = {}

/** Secondary badge for lower-emphasis metadata. */
export const Secondary: Story = {
  args: { variant: 'secondary' },
}

/** Destructive badge for failures and blocking states. */
export const Destructive: Story = {
  args: { variant: 'destructive', children: 'Failed' },
}

/** Outline badge for subtle bordered annotations. */
export const Outline: Story = {
  args: { variant: 'outline' },
}

/** Ghost badge for lightweight, low-contrast context. */
export const Ghost: Story = {
  args: { variant: 'ghost' },
}

/** Link badge for inline, text-like tag affordances. */
export const Link: Story = {
  args: { variant: 'link' },
}

/** Common status chips displayed together in a compact row. */
export const StatusChipsRow: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Badge variant="default">Active</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="outline">Queued</Badge>
      <Badge variant="destructive">Blocked</Badge>
    </div>
  ),
}

/** Notification-style chips that pair labels with small counts. */
export const NotificationChips: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Inbox (12)</Badge>
      <Badge variant="secondary">Mentions (3)</Badge>
      <Badge variant="ghost">Archived (27)</Badge>
      <Badge variant="link">View all</Badge>
    </div>
  ),
}
