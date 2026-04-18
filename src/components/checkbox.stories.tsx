import type { Meta, StoryObj } from '@storybook/react'
import { Checkbox } from './checkbox'
import { Label } from './label'

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

/** Default unchecked checkbox. */
export const Default: Story = {}

/** Checked checkbox. */
export const Checked: Story = {
  args: { defaultChecked: true },
}

/** Disabled checkbox. */
export const Disabled: Story = {
  args: { disabled: true },
}

/** Disabled and checked. */
export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true },
}

/** Checkbox with label. */
export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  ),
}

/** Invalid checkbox. */
export const Invalid: Story = {
  args: { 'aria-invalid': true },
}
