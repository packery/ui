import type { Meta, StoryObj } from '@storybook/react'

import { ScrollArea, ScrollBar } from '#/components/scroll-area'

const meta: Meta<typeof ScrollArea> = {
  title: 'Components/ScrollArea',
  component: ScrollArea,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof ScrollArea>

const tags = Array.from({ length: 50 }, (_, i) => `v1.0.0-beta.${i + 1}`)

export const Vertical: Story = {
  render: () => (
    <ScrollArea className="h-72 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium leading-none">Tags</h4>
        {tags.map((tag) => (
          <div key={tag} className="text-sm">
            {tag}
            <div className="my-2 h-px bg-border" />
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <ScrollArea className="w-96 whitespace-nowrap rounded-md border">
      <div className="flex w-max gap-4 p-4">
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            className="flex h-20 w-32 shrink-0 items-center justify-center rounded-md bg-muted text-sm"
          >
            Item {i + 1}
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

export const BothDirections: Story = {
  render: () => (
    <ScrollArea className="h-72 w-72 rounded-md border">
      <div className="w-150 p-4">
        {Array.from({ length: 30 }, (_, i) => (
          <div key={i} className="text-sm whitespace-nowrap">
            Row {i + 1} — This is a long line of text that extends beyond the visible area to
            demonstrate horizontal scrolling behavior.
            <div className="my-2 h-px bg-border" />
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'

// import { ScrollArea } from '#/components/scroll-area'

// /**
//  * Augments native scroll functionality for custom, cross-browser styling.
//  */
// const meta = {
//   title: 'Components/ScrollArea',
//   component: ScrollArea,
//   tags: ['autodocs'],
//   argTypes: {
//     children: {
//       control: 'text',
//     },
//   },
//   args: {
//     className: 'h-32 w-80 rounded-md border p-4',
//     children:
//       "Jokester began sneaking into the castle in the middle of the night and leaving jokes all over the place: under the king's pillow, in his soup, even in the royal toilet. The king was furious, but he couldn't seem to stop Jokester. And then, one day, the people of the kingdom discovered that the jokes left by Jokester were so funny that they couldn't help but laugh. And once they started laughing, they couldn't stop. The king was so angry that he banished Jokester from the kingdom, but the people still laughed, and they laughed, and they laughed. And they all lived happily ever after.",
//   },
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof ScrollArea>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the scroll area.
//  */
// export const Default: Story = {}

// /**
//  * Use the `overflowEdgeThreshold` prop to control when edge styles appear.
//  */
// export const WithEdgeThreshold: Story = {
//   args: {
//     overflowEdgeThreshold: 12,
//   },
// }
