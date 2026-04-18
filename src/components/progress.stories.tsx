import type { Meta, StoryObj } from '@storybook/react'
import { useEffect, useState } from 'react'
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

/** Empty progress bar (0%). */
export const Empty: Story = {
  args: { value: 0 },
}

/** Fully complete progress bar (100%). */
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

/** Animated upload progress — increments automatically to simulate a file upload. */
export const UploadProgress: Story = {
  render: () => {
    const [value, setValue] = useState(0)
    const done = value >= 100

    useEffect(() => {
      if (done) return
      const id = setInterval(() => setValue((v) => Math.min(v + 2, 100)), 80)
      return () => clearInterval(id)
    }, [done])

    return (
      <div className="flex w-64 flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">{done ? 'Upload complete' : 'Uploading…'}</span>
          <span className="tabular-nums text-muted-foreground">{value}%</span>
        </div>
        <Progress value={value} />
        {done && (
          <p className="text-xs text-muted-foreground">report-q4-2024.pdf uploaded successfully</p>
        )}
      </div>
    )
  },
}

/** Step progress — shows discrete steps in a multi-step form. */
export const StepProgress: Story = {
  render: () => {
    const steps = ['Account', 'Profile', 'Payment', 'Review']
    const [step, setStep] = useState(1)
    const percent = Math.round((step / steps.length) * 100)

    return (
      <div className="flex w-64 flex-col gap-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">
            Step {step} of {steps.length}
          </span>
          <span className="text-muted-foreground">{steps[step - 1]}</span>
        </div>
        <Progress value={percent} />
        <div className="flex gap-2">
          <button
            className="rounded px-2 py-1 text-xs ring-1 ring-border disabled:opacity-40"
            disabled={step === 1}
            onClick={() => setStep((s) => s - 1)}
          >
            Back
          </button>
          <button
            className="rounded px-2 py-1 text-xs ring-1 ring-border disabled:opacity-40"
            disabled={step === steps.length}
            onClick={() => setStep((s) => s + 1)}
          >
            Next
          </button>
        </div>
      </div>
    )
  },
}
