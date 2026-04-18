import type { Meta, StoryObj } from '@storybook/react'
import { CalendarDaysIcon } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '#/components/avatar'
import { Button } from '#/components/button'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '#/components/hover-card'

const meta = {
  title: 'Components/HoverCard',
  component: HoverCard,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof HoverCard>

export default meta
type Story = StoryObj<typeof meta>

/** Profile card that appears when hovering a username link. */
export const Default: Story = {
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger asChild>
        <Button variant="link">@packery_ui</Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="flex justify-between space-x-4">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>PK</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">@packery_ui</h4>
            <p className="text-sm">
              A beautifully designed component library built with Radix UI and Tailwind CSS.
            </p>
            <div className="flex items-center pt-2">
              <CalendarDaysIcon className="mr-2 h-4 w-4 opacity-70" />
              <span className="text-xs text-muted-foreground">Joined April 2024</span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
}

/** Hover card aligned to the start of the trigger. */
export const AlignStart: Story = {
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger asChild>
        <Button variant="link">Hover for details</Button>
      </HoverCardTrigger>
      <HoverCardContent align="start">
        <div className="space-y-2">
          <h4 className="text-sm font-semibold">Component Library</h4>
          <p className="text-sm text-muted-foreground">
            Accessible, customizable components for building modern UIs.
          </p>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
}

/** Hover card with rich content including stats. */
export const WithStats: Story = {
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger asChild>
        <Button variant="outline" size="sm">
          View Repository
        </Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Avatar size="sm">
              <AvatarFallback>PK</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">Packery/ui</p>
              <p className="text-xs text-muted-foreground">Public repository</p>
            </div>
          </div>
          <p className="text-sm">A component library with Storybook documentation.</p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span>⭐ 128</span>
            <span>🍴 24</span>
            <span>TypeScript</span>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
}
