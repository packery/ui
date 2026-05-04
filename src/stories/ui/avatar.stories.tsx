import type { Meta, StoryObj } from '@storybook/react'

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '#/components/avatar'

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Avatar>

export const WithImage: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  ),
}

export const WithFallback: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="/broken-image.jpg" alt="@user" />
      <AvatarFallback>AB</AvatarFallback>
    </Avatar>
  ),
}

export const Group: Story = {
  render: () => (
    <AvatarGroup>
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>CD</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'

// import { Avatar, AvatarFallback, AvatarImage } from '#/components/avatar'

// /**
//  * An image element with a fallback for representing the user.
//  */
// const meta = {
//   title: 'Components/Avatar',
//   component: Avatar,
//   tags: ['autodocs'],
//   argTypes: {
//     size: {
//       type: 'string',
//       description: 'The size of the avatar.',

//       control: 'select',
//       options: ['default', 'sm', 'lg'],
//     },
//   },
//   render: (args) => (
//     <Avatar {...args}>
//       <AvatarImage src="https://github.com/shadcn.png" />
//       <AvatarFallback>CN</AvatarFallback>
//     </Avatar>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Avatar>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the avatar.
//  */
// export const Default: Story = {}
