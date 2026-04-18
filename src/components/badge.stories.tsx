import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './badge'

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'],
    },
    asChild: { table: { disable: true } },
  },
  args: { children: 'Badge', variant: 'default' },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

/** The default badge style, used for primary labels. */
export const Default: Story = {}

/** Use `secondary` for less prominent labels. */
export const Secondary: Story = {
  args: { variant: 'secondary' },
}

/** Use `destructive` to indicate errors or warnings. */
export const Destructive: Story = {
  args: { variant: 'destructive', children: 'Error' },
}

/** Use `outline` for a subtle bordered style. */
export const Outline: Story = {
  args: { variant: 'outline' },
}

/** Use `ghost` for minimal emphasis. */
export const Ghost: Story = {
  args: { variant: 'ghost' },
}

/** Use `link` for text-only badge that looks like a link. */
export const Link: Story = {
  args: { variant: 'link' },
}
