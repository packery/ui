import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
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
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
  args: { defaultValue: [50], max: 100, step: 1, className: 'w-64' },
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

/** Default slider at 50%. */
export const Default: Story = {}

/** Slider with custom range (0–50). */
export const CustomRange: Story = {
  args: { defaultValue: [25], min: 0, max: 50 },
}

/** Slider with step increments of 10. */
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

/** Volume control — live value display with contextual icon. */
export const VolumeControl: Story = {
  render: () => {
    const [volume, setVolume] = useState([70])
    const icon = volume[0] === 0 ? '🔇' : volume[0] < 40 ? '🔈' : volume[0] < 80 ? '🔉' : '🔊'
    return (
      <div className="flex w-64 flex-col gap-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Volume</span>
          <span className="tabular-nums text-muted-foreground">
            {icon} {volume[0]}%
          </span>
        </div>
        <Slider value={volume} onValueChange={setVolume} max={100} step={1} />
      </div>
    )
  },
}

/** Price range filter — dual-thumb with min/max currency labels. */
export const PriceRange: Story = {
  render: () => {
    const [range, setRange] = useState([20, 80])
    return (
      <div className="flex w-64 flex-col gap-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Price range</span>
          <span className="tabular-nums text-muted-foreground">
            ${range[0]} – ${range[1]}
          </span>
        </div>
        <Slider value={range} onValueChange={setRange} min={0} max={100} step={5} />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>$0</span>
          <span>$100</span>
        </div>
      </div>
    )
  },
}
