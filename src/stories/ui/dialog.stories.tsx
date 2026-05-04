import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '#/components/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#/components/dialog'

const meta: Meta<typeof Dialog> = {
  title: 'Components/Dialog',
  component: Dialog,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Dialog>

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit Profile</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="name" className="text-right text-sm font-medium">
              Name
            </label>
            <input
              id="name"
              defaultValue="Pedro Duarte"
              className="border-input bg-background col-span-3 rounded-md border px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="username" className="text-right text-sm font-medium">
              Username
            </label>
            <input
              id="username"
              defaultValue="@peduarte"
              className="border-input bg-background col-span-3 rounded-md border px-3 py-2 text-sm"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const WithCloseButton: Story = {
  name: 'With Close Button (Default)',
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent showCloseButton>
        <DialogHeader>
          <DialogTitle>Notification Settings</DialogTitle>
          <DialogDescription>
            Configure how you receive notifications. The close button in the top-right corner is
            shown by default.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 text-sm">Notification preferences would go here.</div>
      </DialogContent>
    </Dialog>
  ),
}

export const WithoutCloseButton: Story = {
  name: 'Without Close Button',
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Terms of Service</DialogTitle>
          <DialogDescription>
            Please review and accept the terms of service to continue.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 text-sm">
          Terms of service content would go here. The close button is hidden so the user must
          interact with the footer actions.
        </div>
        <DialogFooter>
          <DialogFooter showCloseButton>
            <Button>Accept</Button>
          </DialogFooter>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}
// import { expect, userEvent, waitFor, within } from 'storybook/test'
// import type { Meta, StoryObj } from '@storybook/react'

// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from '#/components/dialog'

// /**
//  * A window overlaid on either the primary window or another dialog window,
//  * rendering the content underneath inert.
//  */
// const meta = {
//   title: 'Components/Dialog',
//   component: Dialog,
//   tags: ['autodocs'],
//   argTypes: {},
//   render: (args) => (
//     <Dialog {...args}>
//       <DialogTrigger>Open</DialogTrigger>
//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>Are you absolutely sure?</DialogTitle>
//           <DialogDescription>
//             This action cannot be undone. This will permanently delete your account and remove your
//             data from our servers.
//           </DialogDescription>
//         </DialogHeader>
//         <DialogFooter className="gap-4">
//           <DialogClose className="hover:underline">Cancel</DialogClose>
//           <DialogClose className="rounded bg-primary px-4 py-2 text-primary-foreground">
//             Continue
//           </DialogClose>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Dialog>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the dialog.
//  */
// export const Default: Story = {}

// export const ShouldOpenCloseWithContinue: Story = {
//   name: 'when clicking Continue button, should close the dialog',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)

//     await step('Open the dialog', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /open/i }))
//       const dialog = await canvasBody.findByRole('dialog')
//       await waitFor(() => {
//         expect(dialog).toHaveAttribute('data-open')
//       })
//     })

//     await step('Close the dialog', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /continue/i }))
//       await waitFor(() => {
//         expect(canvasBody.queryByRole('dialog')).not.toBeInTheDocument()
//       })
//     })
//   },
// }

// export const ShouldOpenCloseWithCancel: Story = {
//   name: 'when clicking Cancel button, should close the dialog',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)

//     await step('Open the dialog', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /open/i }))
//       const dialog = await canvasBody.findByRole('dialog')
//       await waitFor(() => {
//         expect(dialog).toHaveAttribute('data-open')
//       })
//     })

//     await step('Close the dialog', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /cancel/i }))
//       await waitFor(() => {
//         expect(canvasBody.queryByRole('dialog')).not.toBeInTheDocument()
//       })
//     })
//   },
// }

// export const ShouldOpenCloseCross: Story = {
//   name: 'when clicking Close icon, should close the dialog',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)

//     await step('Open the dialog', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /open/i }))
//       const dialog = await canvasBody.findByRole('dialog')
//       await waitFor(() => {
//         expect(dialog).toHaveAttribute('data-open')
//       })
//     })

//     await step('Close the dialog', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /close/i }))
//       await waitFor(() => {
//         expect(canvasBody.queryByRole('dialog')).not.toBeInTheDocument()
//       })
//     })
//   },
// }
