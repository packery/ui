import type { Meta, StoryObj } from '@storybook/react'
import { Separator } from './separator'

const meta = {
  title: 'Components/Separator',
  component: Separator,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
    decorative: { control: 'boolean' },
  },
  args: { orientation: 'horizontal' },
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

/** Horizontal separator dividing content. */
export const Horizontal: Story = {
  render: (args) => (
    <div className="w-64">
      <p className="text-sm">Content above</p>
      <Separator {...args} className="my-4" />
      <p className="text-sm">Content below</p>
    </div>
  ),
}

/** Vertical separator between inline elements. */
export const Vertical: Story = {
  render: (args) => (
    <div className="flex h-8 items-center gap-4">
      <span className="text-sm">Left</span>
      <Separator {...args} orientation="vertical" />
      <span className="text-sm">Right</span>
    </div>
  ),
}
