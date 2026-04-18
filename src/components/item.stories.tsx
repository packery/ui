import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { Archive, Bell, CalendarClock, CheckCircle2, MoreHorizontal, Star } from 'lucide-react'

import { Button } from './button'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from './item'

const onOpenClick = fn()
const onArchiveClick = fn()
const onSnoozeClick = fn()

const meta = {
  title: 'Components/Item',
  component: Item,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline', 'muted'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'xs'],
    },
    className: {
      table: {
        disable: true,
      },
    },
    asChild: {
      table: {
        disable: true,
      },
    },
    children: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    variant: 'outline',
    size: 'default',
  },
} satisfies Meta<typeof Item>

export default meta
type Story = StoryObj<typeof meta>

/** A single item row with media, content, and trailing actions. */
export const Default: Story = {
  render: (args) => (
    <Item {...args} className="max-w-xl">
      <ItemMedia variant="icon">
        <Bell className="text-muted-foreground" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Security alert</ItemTitle>
        <ItemDescription>
          New sign-in from Safari on macOS. Review this activity if it was not you.
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="ghost" size="sm" onClick={onOpenClick}>
          View
        </Button>
      </ItemActions>
    </Item>
  ),
}

/** Compact density for constrained layouts such as side panels. */
export const Compact: Story = {
  args: {
    size: 'sm',
  },
  render: (args) => (
    <Item {...args} className="max-w-xl">
      <ItemMedia variant="icon">
        <CheckCircle2 className="text-emerald-600" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Deploy completed</ItemTitle>
        <ItemDescription>
          Production release v2.14.0 finished successfully in 3m 42s.
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <span className="text-xs text-muted-foreground">2m ago</span>
      </ItemActions>
    </Item>
  ),
}

/** A realistic inbox-style list using composed item building blocks. */
export const InboxList: Story = {
  render: (args) => (
    <ItemGroup className="max-w-3xl">
      <Item {...args}>
        <ItemHeader>
          <ItemTitle>Design review notes</ItemTitle>
          <span className="text-xs text-muted-foreground">09:24 AM</span>
        </ItemHeader>
        <ItemMedia variant="icon">
          <Star className="text-amber-500" />
        </ItemMedia>
        <ItemContent>
          <ItemDescription>
            Added comments on spacing, heading hierarchy, and keyboard focus states for the settings
            page.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="ghost" size="icon-sm" title="Archive" onClick={onArchiveClick}>
            <Archive />
          </Button>
          <Button variant="ghost" size="icon-sm" title="Snooze" onClick={onSnoozeClick}>
            <CalendarClock />
          </Button>
        </ItemActions>
      </Item>

      <ItemSeparator />

      <Item {...args} variant="muted">
        <ItemMedia variant="icon">
          <Bell className="text-muted-foreground" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Incident #4821 escalated</ItemTitle>
          <ItemDescription>
            Error rates crossed 5% in eu-west-1. Pager duty notified and runbook attached.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-xs text-muted-foreground">Assigned to Platform Team</span>
          <ItemActions>
            <Button variant="outline" size="xs" onClick={onArchiveClick}>
              Archive
            </Button>
            <Button size="xs" onClick={onSnoozeClick}>
              Snooze 1h
            </Button>
          </ItemActions>
        </ItemFooter>
      </Item>

      <ItemSeparator />

      <Item {...args} size="xs">
        <ItemContent>
          <ItemTitle>Weekly planning agenda</ItemTitle>
          <ItemDescription>
            Roadmap review, rollout risks, and dependencies for next sprint.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="ghost" size="icon-xs" title="More actions" onClick={onArchiveClick}>
            <MoreHorizontal />
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  ),
}
