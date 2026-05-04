import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '#/components/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#/components/card'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  render: () => (
    <Card className="w-95">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm">This is the card content area. You can place any content here.</p>
      </CardContent>
      <CardFooter>
        <Button>Submit</Button>
      </CardFooter>
    </Card>
  ),
}

export const FullComposition: Story = {
  render: () => (
    <Card className="w-105">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm">
            ✕
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              placeholder="Name of your project"
              className="border-input bg-background h-9 rounded-md border px-3 text-sm"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="framework">
              Framework
            </label>
            <select
              id="framework"
              className="border-input bg-background h-9 rounded-md border px-3 text-sm"
            >
              <option>Next.js</option>
              <option>Remix</option>
              <option>Astro</option>
            </select>
          </div>
        </div>
      </CardContent>
      <CardFooter className="justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'
// import { BellRing } from 'lucide-react'

// import { Button } from '#/components/button'
// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from '#/components/card'

// const notifications = [
//   {
//     title: 'Your call has been confirmed.',
//     description: '1 hour ago',
//   },
//   {
//     title: 'You have a new message!',
//     description: '1 hour ago',
//   },
//   {
//     title: 'Your subscription is expiring soon!',
//     description: '2 hours ago',
//   },
// ]

// /**
//  * Displays a card with header, content, and footer.
//  */
// const meta = {
//   title: 'Components/Card',
//   component: Card,
//   tags: ['autodocs'],
//   argTypes: {},
//   args: {
//     className: 'w-96',
//   },
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Card>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the card.
//  */
// export const Default: Story = {
//   render: (args) => (
//     <Card {...args}>
//       <CardHeader>
//         <CardTitle>Notifications</CardTitle>
//         <CardDescription>You have 3 unread messages.</CardDescription>
//       </CardHeader>
//       <CardContent className="grid gap-4">
//         {notifications.map((notification, index) => (
//           <div key={index} className="flex items-center gap-4">
//             <BellRing className="size-6" />
//             <div>
//               <p>{notification.title}</p>
//               <p className="text-foreground/60">{notification.description}</p>
//             </div>
//           </div>
//         ))}
//       </CardContent>
//       <CardFooter>
//         <Button variant="link">Close</Button>
//       </CardFooter>
//     </Card>
//   ),
// }

// /**
//  * Use the `CardAction` component to add interactive elements in the header.
//  */
// export const WithCardAction: Story = {
//   render: (args) => (
//     <Card {...args}>
//       <CardHeader>
//         <CardTitle>Team Settings</CardTitle>
//         <CardDescription>Manage your team preferences</CardDescription>
//         <CardAction>
//           <Button size="sm" variant="outline">
//             Edit
//           </Button>
//         </CardAction>
//       </CardHeader>
//       <CardContent>
//         <p>Configure team members, permissions, and notifications.</p>
//       </CardContent>
//       <CardFooter>
//         <Button variant="ghost">Cancel</Button>
//         <Button className="ml-auto">Save Changes</Button>
//       </CardFooter>
//     </Card>
//   ),
// }

// /**
//  * A minimal card with only content, no header or footer.
//  */
// export const MinimalCard: Story = {
//   render: (args) => (
//     <Card {...args}>
//       <CardContent>
//         <p className="text-sm">
//           This is a minimal card with only content. Perfect for displaying simple information
//           without the need for a header or footer.
//         </p>
//       </CardContent>
//     </Card>
//   ),
// }

// /**
//  * A card with only a header section, no content or footer.
//  */
// export const HeaderOnly: Story = {
//   render: (args) => (
//     <Card {...args}>
//       <CardHeader>
//         <CardTitle>Quick Stats</CardTitle>
//         <CardDescription>Your account summary at a glance. Click for details.</CardDescription>
//       </CardHeader>
//     </Card>
//   ),
// }
