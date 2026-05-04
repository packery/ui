import type { Meta, StoryObj } from '@storybook/react'
import { Inbox, Plus } from 'lucide-react'

import { Button } from '#/components/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '#/components/empty'

const meta: Meta<typeof Empty> = {
  title: 'Components/Empty',
  component: Empty,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Empty>

export const Default: Story = {
  render: () => (
    <Empty className="w-120">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Inbox className="text-muted-foreground size-12" />
        </EmptyMedia>
        <EmptyTitle>No results found</EmptyTitle>
        <EmptyDescription>
          Try adjusting your search or filters to find what you're looking for.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
}

export const WithAction: Story = {
  render: () => (
    <Empty className="w-120">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Plus />
        </EmptyMedia>
        <EmptyTitle>No projects</EmptyTitle>
        <EmptyDescription>Create your first project to get started.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>
          <Plus />
          New Project
        </Button>
      </EmptyContent>
    </Empty>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'
// import { Bell, Cloud, PlusIcon, RefreshCcwIcon, SearchIcon } from 'lucide-react'

// import { Avatar, AvatarFallback, AvatarImage } from '#/components/avatar'
// import { Button } from '#/components/button'
// import {
//   Empty,
//   EmptyContent,
//   EmptyDescription,
//   EmptyHeader,
//   EmptyMedia,
//   EmptyTitle,
// } from '#/components/empty'
// import { InputGroup, InputGroupAddon, InputGroupInput } from '#/components/input-group'
// import { Kbd } from '#/components/kbd'

// /**
//  * Use the Empty component to display a empty state.
//  */
// const meta: Meta<typeof Empty> = {
//   title: 'Components/Empty',
//   component: Empty,
//   tags: ['autodocs'],
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Empty>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default empty state with icon media and actions.
//  */
// export const Default: Story = {
//   args: {
//     className: 'border border-dashed',
//   },
//   render: (args) => (
//     <Empty {...args}>
//       <EmptyHeader>
//         <EmptyMedia variant="icon">
//           <Cloud />
//         </EmptyMedia>
//         <EmptyTitle>Cloud Storage Empty</EmptyTitle>
//         <EmptyDescription>
//           Upload files to your cloud storage to access them anywhere.
//         </EmptyDescription>
//       </EmptyHeader>
//       <EmptyContent>
//         <Button variant="outline" size="sm">
//           Upload Files
//         </Button>
//       </EmptyContent>
//     </Empty>
//   ),
// }

// /**
//  * Use the bg-* and bg-gradient-* utilities to add a background to the empty state.
//  */
// export const Background: Story = {
//   args: {
//     className: 'from-muted/50 to-background h-full bg-gradient-to-b from-30%',
//   },
//   render: (args) => (
//     <Empty {...args}>
//       <EmptyHeader>
//         <EmptyMedia variant="icon">
//           <Bell />
//         </EmptyMedia>
//         <EmptyTitle>No Notifications</EmptyTitle>
//         <EmptyDescription>
//           You&apos;re all caught up. New notifications will appear here.
//         </EmptyDescription>
//       </EmptyHeader>
//       <EmptyContent>
//         <Button variant="outline" size="sm">
//           <RefreshCcwIcon />
//           Refresh
//         </Button>
//       </EmptyContent>
//     </Empty>
//   ),
// }

// /**
//  * Use the EmptyMedia component to display an avatar in the empty state.
//  */
// export const WithAvatar: Story = {
//   render: (args) => (
//     <Empty {...args}>
//       <EmptyHeader>
//         <EmptyMedia variant="default">
//           <Avatar className="size-12">
//             <AvatarImage src="https://github.com/shadcn.png" className="grayscale" />
//             <AvatarFallback>LR</AvatarFallback>
//           </Avatar>
//         </EmptyMedia>
//         <EmptyTitle>User Offline</EmptyTitle>
//         <EmptyDescription>
//           This user is currently offline. You can leave a message to notify them or try again later.
//         </EmptyDescription>
//       </EmptyHeader>
//       <EmptyContent>
//         <Button size="sm">Leave Message</Button>
//       </EmptyContent>
//     </Empty>
//   ),
// }

// /**
//  * Use the EmptyMedia component to display an avatar group in the empty state.
//  */
// export const AvatarGroup: Story = {
//   render: (args) => (
//     <Empty {...args}>
//       <EmptyHeader>
//         <EmptyMedia>
//           <div className="flex -space-x-2 *:data-[slot=avatar]:size-12 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background *:data-[slot=avatar]:grayscale">
//             <Avatar>
//               <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
//               <AvatarFallback>CN</AvatarFallback>
//             </Avatar>
//             <Avatar>
//               <AvatarImage src="https://github.com/maxleiter.png" alt="@maxleiter" />
//               <AvatarFallback>LR</AvatarFallback>
//             </Avatar>
//             <Avatar>
//               <AvatarImage src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
//               <AvatarFallback>ER</AvatarFallback>
//             </Avatar>
//           </div>
//         </EmptyMedia>
//         <EmptyTitle>No Team Members</EmptyTitle>
//         <EmptyDescription>Invite your team to collaborate on this project.</EmptyDescription>
//       </EmptyHeader>
//       <EmptyContent>
//         <Button size="sm">
//           <PlusIcon />
//           Invite Members
//         </Button>
//       </EmptyContent>
//     </Empty>
//   ),
// }

// /**
//  * You can add an InputGroup component to the EmptyContent component.
//  */
// export const WithInputGroup: Story = {
//   render: (args) => (
//     <Empty {...args}>
//       <EmptyHeader>
//         <EmptyTitle>404 - Not Found</EmptyTitle>
//         <EmptyDescription>
//           The page you&apos;re looking for doesn&apos;t exist. Try searching for what you need
//           below.
//         </EmptyDescription>
//       </EmptyHeader>
//       <EmptyContent>
//         <InputGroup className="sm:w-3/4">
//           <InputGroupInput placeholder="Try searching for pages..." />
//           <InputGroupAddon>
//             <SearchIcon />
//           </InputGroupAddon>
//           <InputGroupAddon align="inline-end">
//             <Kbd>/</Kbd>
//           </InputGroupAddon>
//         </InputGroup>
//         <EmptyDescription>
//           Need help? <a href="#">Contact support</a>
//         </EmptyDescription>
//       </EmptyContent>
//     </Empty>
//   ),
// }
