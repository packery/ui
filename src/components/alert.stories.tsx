import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { Alert, AlertAction, AlertDescription, AlertTitle } from './alert'
import { Button } from './button'
import { CircleAlert, TriangleAlert } from 'lucide-react'

const onReviewStorage = fn()

const meta = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive'],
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
  },
  args: {
    variant: 'default',
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

/**
 * The default alert for general informational feedback.
 */
export const Default: Story = {
  render: (args) => (
    <Alert {...args}>
      <CircleAlert />
      <AlertTitle>Scheduled maintenance</AlertTitle>
      <AlertDescription>
        Service window starts on 2026-04-20 at 02:00 UTC and is expected to last 15 minutes.
      </AlertDescription>
    </Alert>
  ),
}

/**
 * Use the destructive variant to highlight critical problems.
 */
export const Destructive: Story = {
  args: {
    variant: 'destructive',
  },
  render: (args) => (
    <Alert {...args}>
      <TriangleAlert />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        We could not charge invoice INV-1042. Update your billing method to avoid service interruption.
      </AlertDescription>
    </Alert>
  ),
}

/**
 * Composed alert with title, description, and action area.
 */
export const WithAction: Story = {
  render: (args) => (
    <Alert {...args}>
      <CircleAlert />
      <AlertTitle>Storage almost full</AlertTitle>
      <AlertDescription>
        Workspace usage reached 92% of the 10 GB limit. Review large files to keep uploads available.
      </AlertDescription>
      <AlertAction>
        <Button variant="outline" size="sm" onClick={onReviewStorage}>
          Review
        </Button>
      </AlertAction>
    </Alert>
  ),
}
