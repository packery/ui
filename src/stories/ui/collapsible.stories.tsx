import type { Meta, StoryObj } from '@storybook/react'
import { ChevronsUpDown } from 'lucide-react'

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '#/components/collapsible'
import { Button } from '#/components/button'

const meta: Meta<typeof Collapsible> = {
  title: 'Components/Collapsible',
  component: Collapsible,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Collapsible>

export const Default: Story = {
  render: () => (
    <Collapsible className="w-87.5 space-y-2">
      <div className="flex items-center justify-between space-x-4 px-4">
        <h4 className="text-sm font-semibold">@peduarte starred 3 repositories</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">
            <ChevronsUpDown className="size-4" />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-2 font-mono text-sm shadow-sm">
        @radix-ui/primitives
      </div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border px-4 py-2 font-mono text-sm shadow-sm">
          @radix-ui/colors
        </div>
        <div className="rounded-md border px-4 py-2 font-mono text-sm shadow-sm">
          @stitches/react
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
}

export const DefaultOpen: Story = {
  name: 'Default Open',
  render: () => (
    <Collapsible defaultOpen className="w-87.5 space-y-2">
      <div className="flex items-center justify-between space-x-4 px-4">
        <h4 className="text-sm font-semibold">Project Dependencies</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">
            <ChevronsUpDown className="size-4" />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-2 font-mono text-sm shadow-sm">react@19.0.0</div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border px-4 py-2 font-mono text-sm shadow-sm">next@15.0.0</div>
        <div className="rounded-md border px-4 py-2 font-mono text-sm shadow-sm">
          tailwindcss@4.0.0
        </div>
        <div className="rounded-md border px-4 py-2 font-mono text-sm shadow-sm">
          radix-ui@1.0.0
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'
// import { Info } from 'lucide-react'

// import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '#/components/collapsible'
// import { expect, userEvent } from 'storybook/test'

// /**
//  * An interactive component which expands/collapses a panel.
//  */
// const meta = {
//   title: 'Components/Collapsible',
//   component: Collapsible,
//   tags: ['autodocs'],
//   argTypes: {},
//   args: {
//     className: 'w-96',
//     disabled: false,
//   },
//   render: (args) => (
//     <Collapsible {...args}>
//       <CollapsibleTrigger className="flex gap-2">
//         <h3 className="font-semibold">Can I use this in my project?</h3>
//         <Info className="size-6" />
//       </CollapsibleTrigger>
//       <CollapsibleContent>
//         Yes. Free to use for personal and commercial projects. No attribution required.
//       </CollapsibleContent>
//     </Collapsible>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Collapsible>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the collapsible.
//  */
// export const Default: Story = {}

// /**
//  * Use the `disabled` prop to disable the interaction.
//  */
// export const Disabled: Story = {
//   args: {
//     disabled: true,
//   },
// }

// export const ShouldOpenClose: Story = {
//   name: 'when collapsable trigger is clicked, should show content',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvas, step }) => {
//     const trigger = await canvas.findByRole('button')

//     await step('Open the collapsible', async () => {
//       await userEvent.click(trigger, { delay: 100 })
//       expect(await canvas.queryByText(/yes/i, { exact: true })).toBeVisible()
//     })

//     await step('Close the collapsible', async () => {
//       await userEvent.click(trigger, { delay: 100 })
//       expect(await canvas.queryByText(/yes/i, { exact: true })).toBeNull()
//     })
//   },
// }
