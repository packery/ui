import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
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

/** Custom colored spinner using the primary color token. */
export const CustomColor: Story = {
  args: { className: 'size-6 text-primary' },
}

/** Spinner embedded in a button — replaces button text during async action. */
export const InButton: Story = {
  render: () => {
    const [loading, setLoading] = useState(false)

    const handleClick = () => {
      setLoading(true)
      setTimeout(() => setLoading(false), 2000)
    }

    return (
      <button
        className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60"
        disabled={loading}
        onClick={handleClick}
      >
        {loading && <Spinner className="size-4" />}
        {loading ? 'Saving…' : 'Save changes'}
      </button>
    )
  },
}

/** Full-page loading overlay — blocks interaction while content loads. */
export const LoadingOverlay: Story = {
  render: () => (
    <div className="relative h-40 w-64 overflow-hidden rounded-lg border bg-card">
      <div className="p-4">
        <div className="h-4 w-32 rounded bg-muted" />
        <div className="mt-2 h-3 w-48 rounded bg-muted" />
        <div className="mt-2 h-3 w-40 rounded bg-muted" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-background/80 backdrop-blur-sm">
        <div className="flex flex-col items-center gap-2">
          <Spinner className="size-6 text-primary" />
          <span className="text-xs text-muted-foreground">Loading data…</span>
        </div>
      </div>
    </div>
  ),
}
