import preview from '#/.storybook/preview'
// import type { Meta, StoryObj } from '@storybook/react'
import { Button } from '#/components/button'
import { Input } from '#/components/input'
import { Label } from '#/components/label'
import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from '#/components/sheet'

const meta = preview.meta({
  title: 'Components/Sheet',
  component: Sheet,
  subcomponents: {
    Sheet,
    SheetTrigger,
    SheetClose,
    SheetContent,
    SheetHeader,
    SheetFooter,
    SheetTitle,
    SheetDescription,
  },
  parameters: { layout: 'centered' },
})

export default meta
// type Story = StoryObj<typeof Sheet>

export const Default = meta.story({
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit Profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you are done.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 px-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input id="name" defaultValue="Pedro Duarte" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="username" className="text-right">
              Username
            </Label>
            <Input id="username" defaultValue="@peduarte" className="col-span-3" />
          </div>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button type="submit">Save changes</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
})

export const SideLeft = meta.story({
  name: 'Side: Left',
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Left</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Left Sheet</SheetTitle>
          <SheetDescription>This sheet slides in from the left side.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
})

export const SideTop = meta.story({
  name: 'Side: Top',
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Top</Button>
      </SheetTrigger>
      <SheetContent side="top">
        <SheetHeader>
          <SheetTitle>Top Sheet</SheetTitle>
          <SheetDescription>This sheet slides in from the top.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
})

export const SideBottom = meta.story({
  name: 'Side: Bottom',
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Bottom</Button>
      </SheetTrigger>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Bottom Sheet</SheetTitle>
          <SheetDescription>This sheet slides in from the bottom.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
})
// import type { Meta, StoryObj } from '@storybook/react'

// import {
//   Sheet,
//   SheetClose,
//   SheetContent,
//   SheetDescription,
//   SheetFooter,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from '#/components/sheet'
// import { expect, userEvent, waitFor, within } from 'storybook/test'

// /**
//  * Extends the Dialog component to display content that complements the main
//  * content of the screen.
//  */
// const meta: Meta<typeof Sheet> = {
//   title: 'Components/Sheet',
//   component: Sheet,
//   tags: ['autodocs'],
//   argTypes: {
//     side: {
//       options: ['top', 'bottom', 'left', 'right'],
//       control: {
//         type: 'radio',
//       },
//     },
//   },
//   args: {
//     side: 'right',
//   },
//   render: (args) => (
//     <Sheet>
//       <SheetTrigger>Open</SheetTrigger>
//       <SheetContent {...args}>
//         <SheetHeader>
//           <SheetTitle>Are you absolutely sure?</SheetTitle>
//           <SheetDescription>
//             This action cannot be undone. This will permanently delete your account and remove your
//             data from our servers.
//           </SheetDescription>
//         </SheetHeader>
//         <SheetFooter>
//           <SheetClose className="hover:underline">Cancel</SheetClose>
//           <SheetClose className="rounded bg-primary px-4 py-2 text-primary-foreground">
//             Submit
//           </SheetClose>
//         </SheetFooter>
//       </SheetContent>
//     </Sheet>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof SheetContent>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the sheet.
//  */
// export const Default: Story = {}

// export const ShouldOpenCloseWithSubmit: Story = {
//   name: 'when clicking Submit button, should close the sheet',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)

//     await step('open the sheet', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /open/i }))
//       const sheet = await canvasBody.findByRole('dialog')
//       await waitFor(() => {
//         expect(sheet).toHaveAttribute('data-open')
//       })
//     })

//     await step('close the sheet', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /submit/i }))
//       await waitFor(() => {
//         expect(canvasBody.queryByRole('dialog')).not.toBeInTheDocument()
//       })
//     })
//   },
// }

// export const ShouldOpenCloseWithCancel: Story = {
//   name: 'when clicking Cancel button, should close the sheet',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)

//     await step('open the sheet', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /open/i }))
//       const sheet = await canvasBody.findByRole('dialog')
//       await waitFor(() => {
//         expect(sheet).toHaveAttribute('data-open')
//       })
//     })

//     await step('close the sheet', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /cancel/i }))
//       await waitFor(() => {
//         expect(canvasBody.queryByRole('dialog')).not.toBeInTheDocument()
//       })
//     })
//   },
// }

// export const ShouldOpenCloseWithClose: Story = {
//   name: 'when clicking Close icon, should close the sheet',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)

//     await step('open the sheet', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /open/i }))
//       const sheet = await canvasBody.findByRole('dialog')
//       await waitFor(() => {
//         expect(sheet).toHaveAttribute('data-open')
//       })
//     })

//     await step('close the sheet', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /close/i }))
//       await waitFor(() => {
//         expect(canvasBody.queryByRole('dialog')).not.toBeInTheDocument()
//       })
//     })
//   },
// }
