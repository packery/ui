import type { Meta, StoryObj } from '@storybook/react'
import { toast } from 'sonner'
import { Button } from './button'
import { Toaster } from './sonner'

/**
 * Sonner toast notifications. The `Toaster` component renders the toast container;
 * use `toast()` from 'sonner' to trigger toasts programmatically.
 *
 * Note: this component uses `next-themes` internally. In Storybook the theme
 * defaults to 'system'. Use the decorator below to mount the Toaster.
 */
const meta = {
  title: 'Components/Sonner',
  component: Toaster,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-3">
        <Story />
        <Toaster />
      </div>
    ),
  ],
} satisfies Meta<typeof Toaster>

export default meta
type Story = StoryObj<typeof meta>

/** Default success toast. */
export const Success: Story = {
  render: () => (
    <Button onClick={() => toast.success('File saved successfully')}>Show Success</Button>
  ),
}

/** Error toast for destructive feedback. */
export const Error: Story = {
  render: () => (
    <Button variant="destructive" onClick={() => toast.error('Failed to delete file')}>
      Show Error
    </Button>
  ),
}

/** Info toast for neutral messages. */
export const Info: Story = {
  render: () => (
    <Button variant="outline" onClick={() => toast.info('New version available')}>
      Show Info
    </Button>
  ),
}

/** Warning toast for cautionary messages. */
export const Warning: Story = {
  render: () => (
    <Button variant="outline" onClick={() => toast.warning('Storage almost full')}>
      Show Warning
    </Button>
  ),
}

/** Loading toast that resolves to success — useful for async operations. */
export const LoadingToPromise: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() => {
        const promise = new Promise<void>((resolve) => setTimeout(resolve, 2000))
        toast.promise(promise, {
          loading: 'Uploading…',
          success: 'Upload complete',
          error: 'Upload failed',
        })
      }}
    >
      Show Loading → Success
    </Button>
  ),
}

/** All toast types side by side. */
export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" onClick={() => toast.success('Saved')}>
        Success
      </Button>
      <Button size="sm" variant="destructive" onClick={() => toast.error('Error')}>
        Error
      </Button>
      <Button size="sm" variant="outline" onClick={() => toast.info('Info')}>
        Info
      </Button>
      <Button size="sm" variant="outline" onClick={() => toast.warning('Warning')}>
        Warning
      </Button>
      <Button size="sm" variant="secondary" onClick={() => toast('Default message')}>
        Default
      </Button>
    </div>
  ),
}
