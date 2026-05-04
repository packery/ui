import type { Meta, StoryObj } from '@storybook/react'

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '#/components/drawer'
import { Button } from '#/components/button'

const meta: Meta<typeof Drawer> = {
  title: 'Components/Drawer',
  component: Drawer,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Drawer>

export const Default: Story = {
  name: 'Goal Tracker',
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Set Goal</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Move Goal</DrawerTitle>
            <DrawerDescription>Set your daily activity goal.</DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="text-7xl font-bold tracking-tighter">350</div>
            <div className="text-muted-foreground text-sm">calories/day</div>
          </div>
          <DrawerFooter>
            <Button>Submit</Button>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  ),
}

export const DirectionRight: Story = {
  name: 'Direction: Right',
  render: () => (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <Button variant="outline">Open Right</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Right Drawer</DrawerTitle>
          <DrawerDescription>This drawer slides in from the right side.</DrawerDescription>
        </DrawerHeader>
        <div className="p-4 text-sm">Drawer content goes here.</div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

export const DirectionLeft: Story = {
  name: 'Direction: Left',
  render: () => (
    <Drawer direction="left">
      <DrawerTrigger asChild>
        <Button variant="outline">Open Left</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Left Drawer</DrawerTitle>
          <DrawerDescription>This drawer slides in from the left side.</DrawerDescription>
        </DrawerHeader>
        <div className="p-4 text-sm">Drawer content goes here.</div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

export const DirectionTop: Story = {
  name: 'Direction: Top',
  render: () => (
    <Drawer direction="top">
      <DrawerTrigger asChild>
        <Button variant="outline">Open Top</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Top Drawer</DrawerTitle>
          <DrawerDescription>This drawer slides in from the top.</DrawerDescription>
        </DrawerHeader>
        <div className="p-4 text-sm">Drawer content goes here.</div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'

// import {
//   Drawer,
//   DrawerClose,
//   DrawerContent,
//   DrawerDescription,
//   DrawerFooter,
//   DrawerHeader,
//   DrawerTitle,
//   DrawerTrigger,
// } from '#/components/drawer'
// import { expect, fn, userEvent, within } from 'storybook/test'

// /**
//  * A drawer component for React.
//  */
// const meta = {
//   title: 'Components/Drawer',
//   component: Drawer,
//   tags: ['autodocs'],
//   args: {
//     onOpenChange: fn(),
//   },
//   render: (args) => (
//     <Drawer {...args}>
//       <DrawerTrigger>Open</DrawerTrigger>
//       <DrawerContent>
//         <DrawerHeader>
//           <DrawerTitle>Are you sure absolutely sure?</DrawerTitle>
//           <DrawerDescription>This action cannot be undone.</DrawerDescription>
//         </DrawerHeader>
//         <DrawerFooter>
//           <DrawerClose className="rounded bg-primary px-4 py-2 text-primary-foreground">
//             Submit
//           </DrawerClose>
//           <DrawerClose className="hover:underline">Cancel</DrawerClose>
//         </DrawerFooter>
//       </DrawerContent>
//     </Drawer>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Drawer>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the drawer.
//  */
// export const Default: Story = {}

// export const ShouldOpenCloseWithSubmit: Story = {
//   name: 'when clicking Submit button, should close the drawer',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ args, canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)

//     await step('Open the drawer', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /open/i }))
//       await expect(args.onOpenChange).toHaveBeenCalled()

//       const dialog = await canvasBody.findByRole('dialog')
//       expect(dialog).toBeInTheDocument()
//       expect(dialog).toHaveAttribute('data-state', 'open')
//     })

//     await step('Close the drawer', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /submit/i }), {
//         delay: 100,
//       })
//       await expect(args.onOpenChange).toHaveBeenCalled()
//       expect(await canvasBody.findByRole('dialog')).toHaveAttribute('data-state', 'closed')
//     })
//   },
// }

// export const ShouldOpenCloseWithCancel: Story = {
//   name: 'when clicking Cancel button, should close the drawer',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ args, canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)

//     await step('Open the drawer', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /open/i }))
//       await expect(args.onOpenChange).toHaveBeenCalled()

//       const dialog = await canvasBody.findByRole('dialog')
//       expect(dialog).toBeInTheDocument()
//       expect(dialog).toHaveAttribute('data-state', 'open')
//     })

//     await step('Close the drawer', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /cancel/i }), {
//         delay: 100,
//       })
//       await expect(args.onOpenChange).toHaveBeenCalled()
//       expect(await canvasBody.findByRole('dialog')).toHaveAttribute('data-state', 'closed')
//     })
//   },
// }
