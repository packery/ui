import type { Meta, StoryObj } from '@storybook/react'
import { Switch } from './switch'
import { Label } from './label'

const meta = {
  title: 'Components/Switch',
  component: Switch,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['default', 'sm'],
    },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { size: 'default' },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

/** Default switch. */
export const Default: Story = {}

/** Checked switch. */
export const Checked: Story = {
  args: { defaultChecked: true },
}

/** Small size switch. */
export const Small: Story = {
  args: { size: 'sm' },
}

/** Disabled switch. */
export const Disabled: Story = {
  args: { disabled: true },
}

/** Switch with label. */
export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Switch id="airplane" />
      <Label htmlFor="airplane">Airplane Mode</Label>
    </div>
  ),
}
