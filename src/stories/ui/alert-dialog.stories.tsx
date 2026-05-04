import preview from '#/.storybook/preview'
// import type { Meta, StoryObj } from '@storybook/react'
// import { userEvent, within } from 'storybook/test'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '#/components/alert-dialog'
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
import { BluetoothIcon, Trash2Icon } from 'lucide-react'

const meta = preview.meta({
  title: 'Components/AlertDialog',
  tags: ['autodocs'],
  component: AlertDialog,
  subcomponents: {
    // AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
    AlertDialogTrigger,
  },

  // argTypes: {}
  // tags: ['autodocs'],
  // argTypes: {},
  // render: (args) => (
  //   <AlertDialog {...args}>
  //     <AlertDialogTrigger>Open</AlertDialogTrigger>
  //     <AlertDialogContent>
  //       <AlertDialogHeader>
  //         <AlertDialogTitle>Are you sure absolutely sure?</AlertDialogTitle>
  //         <AlertDialogDescription>
  //           This action cannot be undone. This will permanently delete your account and remove your
  //           data from our servers.
  //         </AlertDialogDescription>
  //       </AlertDialogHeader>
  //       <AlertDialogFooter>
  //         <AlertDialogCancel>Cancel</AlertDialogCancel>
  //         <AlertDialogAction>Continue</AlertDialogAction>
  //       </AlertDialogFooter>
  //     </AlertDialogContent>
  //   </AlertDialog>
  // ),
  // parameters: {
  //   layout: 'centered',
  // },
})

// const meta = {
//   title: 'Components/AlertDialog',
//   component: AlertDialog,
//   tags: ['autodocs'],
//   argTypes: {},
//   render: (args) => (
//     <AlertDialog {...args}>
//       <AlertDialogTrigger>Open</AlertDialogTrigger>
//       <AlertDialogContent>
//         <AlertDialogHeader>
//           <AlertDialogTitle>Are you sure absolutely sure?</AlertDialogTitle>
//           <AlertDialogDescription>
//             This action cannot be undone. This will permanently delete your account and remove your
//             data from our servers.
//           </AlertDialogDescription>
//         </AlertDialogHeader>
//         <AlertDialogFooter>
//           <AlertDialogCancel>Cancel</AlertDialogCancel>
//           <AlertDialogAction>Continue</AlertDialogAction>
//         </AlertDialogFooter>
//       </AlertDialogContent>
//     </AlertDialog>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof AlertDialog>

export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the alert dialog.
//  */
// export const Default: Story = {}

// export const ShouldOpenClose: Story = {
//   name: 'when alert dialog trigger is pressed, should open the dialog and be able to close it',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, canvas, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)

//     await step('open the alert dialog', async () => {
//       await userEvent.click(
//         await canvas.getByRole('button', {
//           name: /open/i,
//         }),
//       )
//     })

//     await step('close the alert dialog', async () => {
//       await userEvent.click(
//         await canvasBody.getByRole('button', {
//           name: /cancel/i,
//         }),
//         { delay: 100 },
//       )
//     })
//   },
// }

export const AlertDialogBasic = meta.story(() => {
  return (
    // <Example title="Basic" className="items-center">
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Default</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your account and remove your
            data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    // </Example>
  )
})

export const AlertDialogSmall = meta.story(() => {
  return (
    // <Example title="Small" className="items-center">
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Small</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Allow accessory to connect?</AlertDialogTitle>
          <AlertDialogDescription>
            Do you want to allow the USB accessory to connect to this device?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Don&apos;t allow</AlertDialogCancel>
          <AlertDialogAction>Allow</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    // </Example>
  )
})

export const AlertDialogWithMedia = meta.story(() => {
  return (
    // <Example title="With Media" className="items-center">
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Default (Media)</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <BluetoothIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete your account and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    // </Example>
  )
})

export const AlertDialogSmallWithMedia = meta.story(() => {
  return (
    // <Example title="Small With Media" className="items-center">
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Small (Media)</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia>
            <BluetoothIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Allow accessory to connect?</AlertDialogTitle>
          <AlertDialogDescription>
            Do you want to allow the USB accessory to connect to this device?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Don&apos;t allow</AlertDialogCancel>
          <AlertDialogAction>Allow</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    // </Example>
  )
})

export const AlertDialogDestructive = meta.story(() => {
  return (
    // <Example title="Destructive" className="items-center">
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete Chat</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete chat?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete this chat conversation. View <a href="#">Settings</a>{' '}
            delete any memories saved during this chat.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="ghost">Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    // </Example>
  )
})

export const AlertDialogInDialog = meta.story(() => {
  return (
    // <Example title="In Dialog" className="items-center">
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Alert Dialog Example</DialogTitle>
          <DialogDescription>Click the button below to open an alert dialog.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button>Open Alert Dialog</Button>
            </AlertDialogTrigger>
            <AlertDialogContent size="sm">
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your account and remove
                  your data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    // </Example>
  )
})
