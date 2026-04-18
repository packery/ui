import type { Meta, StoryObj } from '@storybook/react'
import { Slider } from './slider'

const meta = {
  title: 'Components/Slider',
  component: Slider,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
  },
  args: { defaultValue: [50], max: 100, step: 1, className: 'w-64' },
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

/** Default slider. */
export const Default: Story = {}

/** Slider with custom range. */
export const CustomRange: Story = {
  args: { defaultValue: [25], min: 0, max: 50 },
}

/** Slider with step. */
export const WithStep: Story = {
  args: { defaultValue: [20], step: 10 },
}

/** Range slider with two thumbs. */
export const Range: Story = {
  args: { defaultValue: [25, 75] },
}

/** Disabled slider. */
export const Disabled: Story = {
  args: { disabled: true },
}
