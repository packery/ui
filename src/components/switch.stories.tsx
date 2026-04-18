import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { Switch } from './switch'
import { Label } from './label'

const meta = {
  title: 'Components/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['default', 'sm'],
    },
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    checked: {
      table: {
        disable: true,
      },
    },
    className: {
      table: {
        disable: true,
      },
    },
    onCheckedChange: {
      control: false,
    },
  },
  args: {
    size: 'default',
    disabled: false,
    defaultChecked: false,
    onCheckedChange: fn(),
  },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

/** Use the default switch for standard binary preference toggles. */
export const Default: Story = {}

/** Use `defaultChecked` to present an initially enabled preference. */
export const Checked: Story = {
  args: { defaultChecked: true },
}

/** Use the compact `sm` size in dense interfaces like table rows. */
export const Small: Story = {
  args: { size: 'sm' },
}

/** Disable the switch when the setting is unavailable or managed elsewhere. */
export const Disabled: Story = {
  args: { disabled: true },
}

/** Pair each switch with a text label to preserve accessible context. */
export const WithLabel: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Switch id="airplane" {...args} />
      <Label htmlFor="airplane">Airplane Mode</Label>
    </div>
  ),
}

/** Compose a realistic notification settings row with label, helper copy, and toggle. */
export const NotificationSettingRow: Story = {
  args: { defaultChecked: true },
  render: (args) => (
    <div className="w-[360px] rounded-md border p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Label htmlFor="email-notifications" className="text-sm font-medium">
            Email notifications
          </Label>
          <p className="text-sm text-muted-foreground">
            Receive updates when your report is ready.
          </p>
        </div>
        <Switch id="email-notifications" {...args} />
      </div>
    </div>
  ),
}
