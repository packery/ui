import type { Meta, StoryObj } from '@storybook/react'

import { Skeleton } from '#/components/skeleton'

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Skeleton>

export const Default: Story = {
  render: () => <Skeleton className="h-4 w-62.5" />,
}

export const Circle: Story = {
  render: () => <Skeleton className="size-12 rounded-full" />,
}

export const CardSkeleton: Story = {
  render: () => (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-31.25 w-62.5 rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-62.5" />
        <Skeleton className="h-4 w-50" />
      </div>
    </div>
  ),
}

export const TextBlock: Story = {
  render: () => (
    <div className="space-y-2">
      <Skeleton className="h-4 w-75" />
      <Skeleton className="h-4 w-65" />
      <Skeleton className="h-4 w-70" />
      <Skeleton className="h-4 w-55" />
    </div>
  ),
}

export const ProfileSkeleton: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-37.5" />
        <Skeleton className="h-4 w-25" />
      </div>
    </div>
  ),
}

export const FormSkeleton: Story = {
  render: () => (
    <div className="w-87.5 space-y-4">
      <div className="space-y-2">
        <Skeleton className="h-4 w-15" />
        <Skeleton className="h-9 w-full rounded-md" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-9 w-full rounded-md" />
      </div>
      <Skeleton className="h-9 w-25 rounded-md" />
    </div>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'

// import { Skeleton } from '#/components/skeleton'

// /**
//  * Use to show a placeholder while content is loading.
//  */
// const meta = {
//   title: 'Components/Skeleton',
//   component: Skeleton,
//   tags: ['autodocs'],
//   argTypes: {},
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Skeleton>

// export default meta

// type Story = StoryObj<typeof Skeleton>

// /**
//  * The default form of the skeleton.
//  */
// export const Default: Story = {
//   render: (args) => (
//     <div className="flex items-center space-x-4">
//       <Skeleton {...args} className="h-12 w-12 rounded-full" />
//       <div className="space-y-2">
//         <Skeleton {...args} className="h-4 w-62.5" />
//         <Skeleton {...args} className="h-4 w-50" />
//       </div>
//     </div>
//   ),
// }
