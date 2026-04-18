import type { Meta, StoryObj } from '@storybook/react'
import { Skeleton } from './skeleton'

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

/** Default skeleton placeholder. */
export const Default: Story = {
  args: { className: 'h-4 w-48' },
}

/** Circle skeleton for avatars. */
export const Circle: Story = {
  args: { className: 'size-12 rounded-full' },
}

/** Card skeleton layout. */
export const Card: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Skeleton className="h-32 w-64 rounded-lg" />
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-4 w-32" />
    </div>
  ),
}
