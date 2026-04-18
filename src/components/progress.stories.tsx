import type { Meta, StoryObj } from '@storybook/react'
import { Progress } from './progress'

const meta = {
  title: 'Components/Progress',
  component: Progress,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
  },
  args: { value: 50, className: 'w-64' },
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

/** Progress at 50%. */
export const Default: Story = {}

/** Empty progress (0%). */
export const Empty: Story = {
  args: { value: 0 },
}

/** Full progress (100%). */
export const Full: Story = {
  args: { value: 100 },
}

/** Progress at 25%. */
export const Quarter: Story = {
  args: { value: 25 },
}

/** Progress at 75%. */
export const ThreeQuarters: Story = {
  args: { value: 75 },
}
