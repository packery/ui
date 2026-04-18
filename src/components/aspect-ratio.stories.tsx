import type { Meta, StoryObj } from '@storybook/react'
import { AspectRatio } from './aspect-ratio'

const meta = {
  title: 'Components/AspectRatio',
  component: AspectRatio,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    ratio: {
      control: { type: 'number', min: 0.25, max: 3, step: 0.05 },
      description: 'Width divided by height (for example: 16/9).',
    },
    asChild: {
      table: {
        disable: true,
      },
    },
    children: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    ratio: 16 / 9,
  },
} satisfies Meta<typeof AspectRatio>

export default meta
type Story = StoryObj<typeof meta>

/** Default 16:9 media frame in a fixed-width container. */
export const Default: Story = {
  render: (args) => (
    <div className="w-80">
      <AspectRatio {...args}>
        <div className="flex size-full items-center justify-center rounded-md bg-muted text-sm text-muted-foreground">
          16:9 Preview
        </div>
      </AspectRatio>
    </div>
  ),
}

/** Square format for profile images or thumbnails. */
export const Square: Story = {
  args: {
    ratio: 1,
  },
  render: (args) => (
    <div className="w-64">
      <AspectRatio {...args}>
        <div className="flex size-full items-center justify-center rounded-md bg-muted text-sm text-muted-foreground">
          1:1 Avatar Crop
        </div>
      </AspectRatio>
    </div>
  ),
}

/** Composed card preview with a deterministic media thumbnail and caption. */
export const CardPreview: Story = {
  render: (args) => (
    <article className="w-80 overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm">
      <AspectRatio {...args}>
        <img
          alt="Minimal workspace with a laptop and notebook"
          className="size-full object-cover"
          src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23e2e8f0'/><stop offset='100%' stop-color='%23cbd5e1'/></linearGradient></defs><rect width='800' height='450' fill='url(%23g)'/><rect x='120' y='120' width='360' height='210' rx='14' fill='%23334155'/><rect x='150' y='152' width='300' height='146' rx='8' fill='%231f2937'/><rect x='530' y='120' width='150' height='18' rx='4' fill='%2364748b'/><rect x='530' y='152' width='96' height='12' rx='4' fill='%2394a3b8'/><rect x='530' y='172' width='120' height='12' rx='4' fill='%2394a3b8'/><rect x='120' y='356' width='560' height='14' rx='4' fill='%2394a3b8'/></svg>"
        />
      </AspectRatio>
      <div className="p-4">
        <p className="text-sm font-medium">Workspace setup checklist</p>
        <p className="mt-1 text-sm text-muted-foreground">Updated 2 days ago • 5 min read</p>
      </div>
    </article>
  ),
}
