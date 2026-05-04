import type { Meta, StoryObj } from '@storybook/react'

import { Rating, RatingItem } from '#/components/rating'

const meta: Meta<typeof Rating> = {
  title: 'Components/Rating',
  component: Rating,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Rating>

export const Default: Story = {
  render: () => <Rating defaultValue={3} />,
}

export const ReadOnly: Story = {
  render: () => <Rating defaultValue={4} readOnly />,
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Rating defaultValue={3} size="sm" />
      <Rating defaultValue={3} size="md" />
      <Rating defaultValue={3} size="lg" />
    </div>
  ),
}

export const Numeric: Story = {
  render: () => <Rating defaultValue={4} variant="numeric" />,
}

export const Emoji: Story = {
  render: () => <Rating defaultValue={3} variant="emoji" />,
}

export const Empty: Story = {
  render: () => <Rating defaultValue={0} />,
}

export const Full: Story = {
  render: () => <Rating defaultValue={5} readOnly />,
}
