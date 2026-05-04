import type { Meta, StoryObj } from '@storybook/react'
import { CalendarDays } from 'lucide-react'

import { HoverCard, HoverCardContent, HoverCardTrigger } from '#/components/hover-card'
import { Button } from '#/components/button'

const meta: Meta<typeof HoverCard> = {
  title: 'Components/HoverCard',
  component: HoverCard,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof HoverCard>

export const Default: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link">@nextjs</Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex justify-between space-x-4">
          <div className="bg-muted flex size-10 items-center justify-center rounded-full text-sm font-bold">
            N
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">@nextjs</h4>
            <p className="text-sm">The React Framework – created and maintained by @vercel.</p>
            <div className="flex items-center pt-2">
              <CalendarDays className="text-muted-foreground mr-2 size-4" />
              <span className="text-muted-foreground text-xs">Joined December 2021</span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
}

export const TextTrigger: Story = {
  name: 'Text Link Trigger',
  render: () => (
    <div className="text-sm">
      Learn more about{' '}
      <HoverCard>
        <HoverCardTrigger asChild>
          <a href="#" className="font-medium underline underline-offset-4">
            Radix Primitives
          </a>
        </HoverCardTrigger>
        <HoverCardContent className="w-80">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Radix Primitives</h4>
            <p className="text-sm">
              An open-source UI component library for building high-quality, accessible design
              systems and web apps.
            </p>
            <p className="text-muted-foreground text-xs">radix-ui.com/primitives</p>
          </div>
        </HoverCardContent>
      </HoverCard>{' '}
      to get started.
    </div>
  ),
}

export const CustomAlignment: Story = {
  name: 'Custom Alignment',
  render: () => (
    <div className="flex gap-8">
      <HoverCard>
        <HoverCardTrigger asChild>
          <Button variant="outline" size="sm">
            Align Start
          </Button>
        </HoverCardTrigger>
        <HoverCardContent align="start" className="w-64">
          <p className="text-sm">This hover card is aligned to the start of the trigger.</p>
        </HoverCardContent>
      </HoverCard>
      <HoverCard>
        <HoverCardTrigger asChild>
          <Button variant="outline" size="sm">
            Align End
          </Button>
        </HoverCardTrigger>
        <HoverCardContent align="end" className="w-64">
          <p className="text-sm">This hover card is aligned to the end of the trigger.</p>
        </HoverCardContent>
      </HoverCard>
    </div>
  ),
}
// import { expect, userEvent, waitFor, within } from 'storybook/test'
// import type { Meta, StoryObj } from '@storybook/react'

// import { HoverCard, HoverCardContent, HoverCardTrigger } from '#/components/hover-card'

// /**
//  * For sighted users to preview content available behind a link.
//  */
// const meta = {
//   title: 'Components/HoverCard',
//   component: HoverCard,
//   tags: ['autodocs'],
//   argTypes: {},
//   args: {},
//   render: (args) => (
//     <HoverCard {...args}>
//       <HoverCardTrigger>Hover</HoverCardTrigger>
//       <HoverCardContent>The React Framework - created and maintained by @vercel.</HoverCardContent>
//     </HoverCard>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof HoverCard>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the hover card.
//  */
// export const Default: Story = {}

// /**
//  * Use the `delay` and `closeDelay` props to control the delay before the
//  * hover card opens and closes.
//  */
// export const Instant: Story = {
//   render: (args) => (
//     <HoverCard {...args} delay={0} closeDelay={0}>
//       <HoverCardTrigger>Hover</HoverCardTrigger>
//       <HoverCardContent>The React Framework - created and maintained by @vercel.</HoverCardContent>
//     </HoverCard>
//   ),
// }

// export const ShouldShowOnHover: Story = {
//   name: 'when hovering over trigger, should show hover card content',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)

//     await step('Hover over the trigger element', async () => {
//       await userEvent.hover(await canvasBody.findByText(/hover/i))
//       await waitFor(() =>
//         expect(
//           canvasElement.ownerDocument.body.querySelector('[data-slot=hover-card-content]'),
//         ).toBeVisible(),
//       )
//     })
//     await step('Unhover the trigger element', async () => {
//       await userEvent.unhover(await canvasBody.findByText(/hover/i))
//       await waitFor(() =>
//         expect(
//           canvasElement.ownerDocument.body.querySelector('[data-slot=hover-card-content]'),
//         ).toBeNull(),
//       )
//     })
//   },
// }
