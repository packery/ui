import type { Meta, StoryObj } from '@storybook/react'
import { Spinner } from './spinner'

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    className: { control: 'text' },
  },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

/** Default spinner with animated rotation. */
export const Default: Story = {}

/** Small spinner using size-3 class. */
export const Small: Story = {
  args: { className: 'size-3' },
}

/** Large spinner using size-8 class. */
export const Large: Story = {
  args: { className: 'size-8' },
}

/** Custom colored spinner. */
export const CustomColor: Story = {
  args: { className: 'size-6 text-primary' },
}
