import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '#/components/button'
import { Input } from '#/components/input'
import { Label } from '#/components/label'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '#/components/popover'

const meta: Meta<typeof Popover> = {
  title: 'Components/Popover',
  component: Popover,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Popover>

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
        </PopoverHeader>
        <div className="grid gap-4 pt-4">
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="width">Width</Label>
            <Input id="width" defaultValue="100%" className="col-span-2 h-8" />
          </div>
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="maxWidth">Max. width</Label>
            <Input id="maxWidth" defaultValue="300px" className="col-span-2 h-8" />
          </div>
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="height">Height</Label>
            <Input id="height" defaultValue="25px" className="col-span-2 h-8" />
          </div>
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="maxHeight">Max. height</Label>
            <Input id="maxHeight" defaultValue="none" className="col-span-2 h-8" />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
}

export const WithForm: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button>Update Email</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <PopoverHeader>
          <PopoverTitle>Email Address</PopoverTitle>
          <PopoverDescription>Change your account email address.</PopoverDescription>
        </PopoverHeader>
        <div className="flex flex-col gap-4 pt-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="name@example.com" />
          </div>
          <Button size="sm">Save Changes</Button>
        </div>
      </PopoverContent>
    </Popover>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'
// import { expect, userEvent, waitFor, within } from 'storybook/test'

// import { Button } from '#/components/button'
// import {
//   Popover,
//   PopoverContent,
//   PopoverDescription,
//   PopoverHeader,
//   PopoverTitle,
//   PopoverTrigger,
// } from '#/components/popover'

// /**
//  * Displays rich content in a portal, triggered by a button.
//  */
// const meta = {
//   title: 'Components/Popover',
//   component: Popover,
//   tags: ['autodocs'],
//   argTypes: {
//     side: {
//       control: 'select',
//       options: ['top', 'right', 'bottom', 'left'],
//       description: 'The preferred side of the trigger to render against',
//     },
//     align: {
//       control: 'select',
//       options: ['start', 'center', 'end'],
//       description: 'The alignment of the popover relative to the trigger',
//     },
//     sideOffset: {
//       control: 'number',
//       description: 'The distance in pixels from the trigger',
//     },
//     alignOffset: {
//       control: 'number',
//       description: 'The offset in pixels from the alignment edge',
//     },
//   },
//   args: {
//     side: 'bottom',
//     align: 'center',
//     sideOffset: 4,
//     alignOffset: 0,
//   },
//   render: (args) => (
//     <Popover>
//       <PopoverTrigger asChild>
//         <Button variant="outline">Open Popover</Button>
//       </PopoverTrigger>
//       <PopoverContent
//         side={args.side}
//         align={args.align}
//         sideOffset={args.sideOffset}
//         alignOffset={args.alignOffset}
//       >
//         <PopoverHeader>
//           <PopoverTitle>Popover Title</PopoverTitle>
//           <PopoverDescription>
//             This popover can be positioned using the controls.
//           </PopoverDescription>
//         </PopoverHeader>
//       </PopoverContent>
//     </Popover>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Popover>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the popover.
//  */
// export const Default: Story = {}

// /**
//  * Popover positioned to the top.
//  */
// export const Top: Story = {
//   args: {
//     side: 'top',
//   },
// }

// /**
//  * Popover positioned to the left.
//  */
// export const Left: Story = {
//   args: {
//     side: 'left',
//   },
// }

// /**
//  * Popover positioned to the right.
//  */
// export const Right: Story = {
//   args: {
//     side: 'right',
//   },
// }

// /**
//  * Popover with start alignment.
//  */
// export const AlignStart: Story = {
//   args: {
//     align: 'start',
//   },
// }

// /**
//  * Popover with end alignment.
//  */
// export const AlignEnd: Story = {
//   args: {
//     align: 'end',
//   },
// }

// export const ShouldOpenClose: Story = {
//   name: 'when clicking the trigger, should open and close the popover',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)

//     await step('click the trigger to open the popover', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /open/i }))
//       expect(await canvasBody.findByRole('dialog')).toBeInTheDocument()
//     })

//     await step('click the trigger to close the popover', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /open/i }))
//       await waitFor(() => {
//         expect(canvasBody.queryByRole('dialog')).not.toBeInTheDocument()
//       })
//     })
//   },
// }
