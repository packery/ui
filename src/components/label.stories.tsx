import type { Meta, StoryObj } from '@storybook/react'
import { Label } from './label'
import { Input } from './input'

const meta = {
  title: 'Components/Label',
  component: Label,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { children: 'Email' },
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

/** Default label. */
export const Default: Story = {}

/** Label with input field. */
export const WithInput: Story = {
  render: () => (
    <div className="grid w-64 gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input type="email" id="email" placeholder="you@example.com" />
    </div>
  ),
}

/** Disabled state (via group). */
export const Disabled: Story = {
  render: () => (
    <div className="group grid w-64 gap-1.5" data-disabled="true">
      <Label htmlFor="disabled">Disabled field</Label>
      <Input id="disabled" disabled placeholder="Disabled" />
    </div>
  ),
}
