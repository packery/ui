import type { Meta, StoryObj } from '@storybook/react'

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '#/components/breadcrumb'

const meta: Meta<typeof Breadcrumb> = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Breadcrumb>

export const Default: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/products">Products</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Category</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
}

export const WithEllipsis: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/products/electronics">Electronics</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Headphones</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'
// import { ArrowRightSquare } from 'lucide-react'

// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from '#/components/breadcrumb'

// /**
//  * Displays the path to the current resource using a hierarchy of links.
//  */
// const meta = {
//   title: 'Components/Breadcrumb',
//   component: Breadcrumb,
//   tags: ['autodocs'],
//   argTypes: {},
//   args: {},
//   render: (args) => (
//     <Breadcrumb {...args}>
//       <BreadcrumbList>
//         <BreadcrumbItem>
//           <BreadcrumbLink>Home</BreadcrumbLink>
//         </BreadcrumbItem>
//         <BreadcrumbSeparator />
//         <BreadcrumbItem>
//           <BreadcrumbLink>Components</BreadcrumbLink>
//         </BreadcrumbItem>
//         <BreadcrumbSeparator />
//         <BreadcrumbItem>
//           <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
//         </BreadcrumbItem>
//       </BreadcrumbList>
//     </Breadcrumb>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Breadcrumb>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * Displays the path of links to the current resource.
//  */
// export const Default: Story = {}

// /**
//  * Displays the path with a custom icon for the separator.
//  */
// export const WithCustomSeparator: Story = {
//   render: (args) => (
//     <Breadcrumb {...args}>
//       <BreadcrumbList>
//         <BreadcrumbItem>
//           <BreadcrumbLink>Home</BreadcrumbLink>
//         </BreadcrumbItem>
//         <BreadcrumbSeparator>
//           <ArrowRightSquare />
//         </BreadcrumbSeparator>
//         <BreadcrumbItem>
//           <BreadcrumbLink>Components</BreadcrumbLink>
//         </BreadcrumbItem>
//         <BreadcrumbSeparator>
//           <ArrowRightSquare />
//         </BreadcrumbSeparator>
//         <BreadcrumbItem>
//           <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
//         </BreadcrumbItem>
//       </BreadcrumbList>
//     </Breadcrumb>
//   ),
// }
