import type { Meta, StoryObj } from '@storybook/react'
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from 'lucide-react'

import { ToggleGroup, ToggleGroupItem } from '#/components/toggle-group'

const meta: Meta<typeof ToggleGroup> = {
  title: 'Components/ToggleGroup',
  component: ToggleGroup,
  subcomponents: { ToggleGroup, ToggleGroupItem },
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof ToggleGroup>

export const Default: Story = {
  render: () => (
    <ToggleGroup type="single" defaultValue="center">
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeft />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenter />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRight />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const Multiple: Story = {
  name: 'Type: Multiple',
  render: () => (
    <ToggleGroup type="multiple" defaultValue={['bold', 'italic']}>
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <Bold />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <Italic />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Toggle underline">
        <Underline />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const Outline: Story = {
  render: () => (
    <ToggleGroup type="single" variant="outline" defaultValue="left">
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeft />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenter />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRight />
      </ToggleGroupItem>
      <ToggleGroupItem value="justify" aria-label="Align justify">
        <AlignJustify />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const Disabled: Story = {
  render: () => (
    <ToggleGroup type="single" disabled defaultValue="center">
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeft />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenter />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRight />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'
// import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight } from 'lucide-react'

// import { ToggleGroup, ToggleGroupItem } from '#/components/toggle-group'

// /**
//  * A set of two-state buttons that can be toggled on or off.
//  */
// const meta = {
//   title: 'Components/ToggleGroup',
//   component: ToggleGroup,
//   tags: ['autodocs'],
//   argTypes: {
//     variant: {
//       control: 'select',
//       options: ['default', 'outline'],
//       description: 'The visual style variant of the toggle group',
//     },
//     size: {
//       control: 'select',
//       options: ['default', 'sm', 'lg'],
//       description: 'The size of the toggle buttons',
//     },
//     orientation: {
//       control: 'select',
//       options: ['horizontal', 'vertical'],
//       description: 'The orientation of the toggle group',
//     },
//     spacing: {
//       control: 'number',
//       description: 'The spacing between toggle items (in Tailwind spacing units)',
//     },
//     disabled: {
//       control: 'boolean',
//       description: 'Whether the toggle group is disabled',
//     },
//   },
//   args: {
//     variant: 'default',
//     size: 'default',
//     orientation: 'horizontal',
//     spacing: 0,
//     disabled: false,
//   },
//   render: (args) => (
//     <ToggleGroup {...args}>
//       <ToggleGroupItem value="bold" aria-label="Toggle bold">
//         <Bold className="h-4 w-4" />
//       </ToggleGroupItem>
//       <ToggleGroupItem value="italic" aria-label="Toggle italic">
//         <Italic className="h-4 w-4" />
//       </ToggleGroupItem>
//       <ToggleGroupItem value="underline" aria-label="Toggle underline">
//         <Underline className="h-4 w-4" />
//       </ToggleGroupItem>
//     </ToggleGroup>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof ToggleGroup>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the toggle group.
//  */
// export const Default: Story = {}

// /**
//  * Use the `outline` variant to emphasizing the individuality of each button
//  * while keeping them visually cohesive.
//  */
// export const Outline: Story = {
//   args: {
//     variant: 'outline',
//   },
// }

// /**
//  * Use the `sm` size for a compact version of the button group, featuring
//  * smaller buttons for spaces with limited real estate.
//  */
// export const Small: Story = {
//   args: {
//     size: 'sm',
//   },
// }

// /**
//  * Use the `lg` size for a more prominent version of the button group, featuring
//  * larger buttons for emphasis.
//  */
// export const Large: Story = {
//   args: {
//     size: 'lg',
//   },
// }

// /**
//  * Use the `vertical` orientation to stack buttons vertically.
//  */
// export const Vertical: Story = {
//   args: {
//     orientation: 'vertical',
//   },
// }

// /**
//  * Use the `spacing` prop to add gaps between toggle items.
//  */
// export const WithSpacing: Story = {
//   args: {
//     spacing: 2,
//   },
// }

// /**
//  * Add the `disabled` prop to prevent interactions.
//  */
// export const Disabled: Story = {
//   args: {
//     disabled: true,
//   },
// }

// /**
//  * Vertical orientation with outline variant and spacing.
//  */
// export const VerticalOutlineWithSpacing: Story = {
//   args: {
//     variant: 'outline',
//     orientation: 'vertical',
//     spacing: 1,
//   },
//   render: (args) => (
//     <ToggleGroup {...args}>
//       <ToggleGroupItem value="left" aria-label="Align left">
//         <AlignLeft className="h-4 w-4" />
//       </ToggleGroupItem>
//       <ToggleGroupItem value="center" aria-label="Align center">
//         <AlignCenter className="h-4 w-4" />
//       </ToggleGroupItem>
//       <ToggleGroupItem value="right" aria-label="Align right">
//         <AlignRight className="h-4 w-4" />
//       </ToggleGroupItem>
//     </ToggleGroup>
//   ),
// }
