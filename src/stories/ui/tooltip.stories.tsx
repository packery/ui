import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '#/components/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '#/components/tooltip'

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  subcomponents: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger },
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Tooltip>

export const Default: Story = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Add to library</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
}

export const SideBottom: Story = {
  name: 'Side: Bottom',
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Bottom</Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          <p>Tooltip on bottom</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
}

export const SideLeft: Story = {
  name: 'Side: Left',
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Left</Button>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p>Tooltip on left</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
}

export const SideRight: Story = {
  name: 'Side: Right',
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Right</Button>
        </TooltipTrigger>
        <TooltipContent side="right">
          <p>Tooltip on right</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
}

// import type { Meta, StoryObj } from '@storybook/react'
// import { Plus } from 'lucide-react'

// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '#/components/tooltip'
// import { expect, userEvent, waitFor, within } from 'storybook/test'

// /**
//  * A popup that displays information related to an element when the element
//  * receives keyboard focus or the mouse hovers over it.
//  */
// const meta: Meta<typeof TooltipContent> = {
//   title: 'Components/Tooltip',
//   component: TooltipContent,
//   tags: ['autodocs'],
//   argTypes: {
//     side: {
//       options: ['top', 'bottom', 'left', 'right'],
//       control: {
//         type: 'radio',
//       },
//     },
//     children: {
//       control: 'text',
//     },
//   },
//   args: {
//     side: 'top',
//     children: 'Add to library',
//   },
//   parameters: {
//     layout: 'centered',
//   },
//   render: (args) => (
//     <TooltipProvider>
//       <Tooltip>
//         <TooltipTrigger>
//           <Plus className="h-4 w-4" />
//           <span className="sr-only">Add</span>
//         </TooltipTrigger>
//         <TooltipContent {...args} />
//       </Tooltip>
//     </TooltipProvider>
//   ),
// } satisfies Meta<typeof TooltipContent>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the tooltip.
//  */
// export const Default: Story = {}

// /**
//  * Use the `bottom` side to display the tooltip below the element.
//  */
// export const Bottom: Story = {
//   args: {
//     side: 'bottom',
//   },
// }

// /**
//  * Use the `left` side to display the tooltip to the left of the element.
//  */
// export const Left: Story = {
//   args: {
//     side: 'left',
//   },
// }

// /**
//  * Use the `right` side to display the tooltip to the right of the element.
//  */
// export const Right: Story = {
//   args: {
//     side: 'right',
//   },
// }

// export const ShouldShowOnHover: Story = {
//   name: 'when hovering over trigger, should show hover tooltip content',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)
//     const triggerBtn = await canvasBody.findByRole('button', { name: /add/i })

//     await step('hover over trigger', async () => {
//       await userEvent.hover(triggerBtn)
//       await waitFor(() =>
//         expect(
//           canvasElement.ownerDocument.body.querySelector('[data-slot=tooltip-content]'),
//         ).toBeVisible(),
//       )
//     })

//     await step('unhover trigger', async () => {
//       await userEvent.unhover(triggerBtn)
//       await waitFor(() => {
//         const tooltipElement = canvasElement.ownerDocument.body.querySelector(
//           '[data-slot=tooltip-content]',
//         )
//         expect(tooltipElement).toBeNull()
//       })
//     })
//   },
// }
