import type { Meta, StoryObj } from '@storybook/react'

import { Separator } from '#/components/separator'

const meta: Meta<typeof Separator> = {
  title: 'Components/Separator',
  component: Separator,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Separator>

export const Horizontal: Story = {
  render: () => (
    <div className="w-[320px]">
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">Radix Primitives</h4>
        <p className="text-muted-foreground text-sm">An open-source UI component library.</p>
      </div>
      <Separator className="my-4" />
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">Components</h4>
        <p className="text-muted-foreground text-sm">
          Beautifully designed components built with Radix UI and Tailwind CSS.
        </p>
      </div>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex h-5 items-center space-x-4 text-sm">
      <div>Blog</div>
      <Separator orientation="vertical" />
      <div>Docs</div>
      <Separator orientation="vertical" />
      <div>Source</div>
    </div>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'

// import { Separator } from '#/components/separator'

// /**
//  * Visually or semantically separates content.
//  */
// const meta = {
//   title: 'Components/Separator',
//   component: Separator,
//   tags: ['autodocs'],
//   argTypes: {},
// } satisfies Meta<typeof Separator>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default horizontal separator between vertical items.
//  */
// export const Default: Story = {
//   render: () => (
//     <div className="flex flex-col items-center justify-center gap-2">
//       <div>Top</div>
//       <Separator orientation="horizontal" />
//       <div>Bottom</div>
//     </div>
//   ),
// }

// /**
//  * Use `orientation="vertical"` for a vertical separator between horizontal items.
//  */
// export const Vertical: Story = {
//   render: () => (
//     <div className="flex h-12 items-center justify-center gap-2">
//       <div>Left</div>
//       <Separator orientation="vertical" />
//       <div>Right</div>
//     </div>
//   ),
// }
