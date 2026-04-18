import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'
import { fn } from 'storybook/test'
import { Button } from './button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card'

type CardStoryArgs = ComponentProps<typeof Card> & {
  onUpgradeClick?: () => void
  onDismissClick?: () => void
}

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['default', 'sm'],
    },
    className: {
      table: {
        disable: true,
      },
    },
    children: {
      table: {
        disable: true,
      },
    },
    onUpgradeClick: {
      control: false,
      table: {
        category: 'Actions',
      },
    },
    onDismissClick: {
      control: false,
      table: {
        category: 'Actions',
      },
    },
  },
  args: {
    size: 'default',
  },
} satisfies Meta<CardStoryArgs>

export default meta
type Story = StoryObj<CardStoryArgs>

/**
 * The default card provides a balanced layout with title, description, and content.
 */
export const Default: Story = {
  render: (args) => (
    <Card {...args} className="w-[380px]">
      <CardHeader>
        <CardTitle>Team Performance</CardTitle>
        <CardDescription>Weekly update for the product squad.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Velocity improved by 12% compared to last sprint.</p>
      </CardContent>
    </Card>
  ),
}

/**
 * The compact card uses reduced spacing for dense UIs like side panels.
 */
export const Small: Story = {
  args: {
    size: 'sm',
  },
  render: (args) => (
    <Card {...args} className="w-[320px]">
      <CardHeader>
        <CardTitle>Deployment Status</CardTitle>
        <CardDescription>Production environment</CardDescription>
      </CardHeader>
      <CardContent>
        <p>All systems operational.</p>
      </CardContent>
    </Card>
  ),
}

/**
 * A composed scenario with realistic header, content metrics, and footer actions.
 */
export const UsageSummary: Story = {
  args: {
    onUpgradeClick: fn(),
    onDismissClick: fn(),
  },
  render: ({ onUpgradeClick, onDismissClick, ...args }) => (
    <Card {...args} className="w-[420px]">
      <CardHeader className="border-b">
        <CardTitle>Usage Summary</CardTitle>
        <CardDescription>Billing period: Apr 01 - Apr 30</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm" onClick={onDismissClick}>
            Dismiss
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">API requests</span>
          <span className="font-medium">84,120 / 100,000</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Storage</span>
          <span className="font-medium">42 GB / 50 GB</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Team seats</span>
          <span className="font-medium">9 / 10</span>
        </div>
      </CardContent>
      <CardFooter className="justify-end gap-2 border-t">
        <Button variant="secondary" onClick={onDismissClick}>
          Maybe later
        </Button>
        <Button onClick={onUpgradeClick}>Upgrade plan</Button>
      </CardFooter>
    </Card>
  ),
}
