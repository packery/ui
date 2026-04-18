import type { Meta, StoryObj } from '@storybook/react'
import { ScrollArea, ScrollBar } from './scroll-area'
import { Separator } from './separator'

const meta = {
  title: 'Components/ScrollArea',
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const tags = Array.from({ length: 50 }, (_, i) => `Tag ${i + 1}`)

/** Vertical scroll area with a fixed height. */
export const Default: Story = {
  render: () => (
    <ScrollArea className="h-72 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium leading-none">Tags</h4>
        {tags.map((tag) => (
          <div key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}

/** Horizontal scroll area — useful for wide content like code or tables. */
export const Horizontal: Story = {
  render: () => (
    <ScrollArea className="w-96 whitespace-nowrap rounded-md border">
      <div className="flex w-max space-x-4 p-4">
        {Array.from({ length: 20 }, (_, i) => (
          <figure key={i} className="shrink-0">
            <div className="overflow-hidden rounded-md">
              <div className="h-24 w-24 bg-muted rounded-md flex items-center justify-center text-sm text-muted-foreground">
                {i + 1}
              </div>
            </div>
            <figcaption className="pt-2 text-xs text-muted-foreground">Item {i + 1}</figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

/** Both axes scrollable — for large content areas. */
export const BothAxes: Story = {
  render: () => (
    <ScrollArea className="h-72 w-96 rounded-md border">
      <div className="p-4" style={{ width: 600 }}>
        <h4 className="mb-4 text-sm font-medium leading-none">Wide content</h4>
        {Array.from({ length: 30 }, (_, i) => (
          <div key={i} className="mb-2 text-sm whitespace-nowrap">
            Row {i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            tempor.
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

/** Scroll area used as a sidebar navigation list. */
export const SidebarNav: Story = {
  render: () => (
    <ScrollArea className="h-[400px] w-56 rounded-md border p-2">
      <div className="space-y-1">
        {[
          'Dashboard',
          'Analytics',
          'Reports',
          'Users',
          'Settings',
          'Billing',
          'Integrations',
          'API Keys',
          'Webhooks',
          'Logs',
          'Audit Trail',
          'Support',
          'Documentation',
          'Changelog',
          'Status',
        ].map((item) => (
          <button
            key={item}
            className="w-full rounded-sm px-3 py-2 text-left text-sm hover:bg-muted transition-colors"
          >
            {item}
          </button>
        ))}
      </div>
    </ScrollArea>
  ),
}
