import type { Meta, StoryObj } from '@storybook/react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './carousel'

const meta = {
  title: 'Components/Carousel',
  component: Carousel,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
    },
  },
  args: {
    orientation: 'horizontal',
  },
} satisfies Meta<typeof Carousel>

export default meta
type Story = StoryObj<typeof meta>

const slides = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4', 'Slide 5']

/** Default horizontal carousel with navigation buttons. */
export const Default: Story = {
  render: (args) => (
    <Carousel {...args} className="w-72">
      <CarouselContent>
        {slides.map((label) => (
          <CarouselItem key={label}>
            <div className="flex h-40 items-center justify-center rounded-lg border bg-muted text-sm font-medium">
              {label}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
}

/** Multiple items visible at once using basis utility classes. */
export const MultipleVisible: Story = {
  render: (args) => (
    <Carousel {...args} className="w-80">
      <CarouselContent>
        {slides.map((label) => (
          <CarouselItem key={label} className="basis-1/3">
            <div className="flex h-24 items-center justify-center rounded-lg border bg-muted text-xs font-medium">
              {label}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
}

/** Vertical orientation — items scroll top to bottom. */
export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <Carousel {...args} className="w-64">
      <CarouselContent className="h-48">
        {slides.map((label) => (
          <CarouselItem key={label}>
            <div className="flex h-40 items-center justify-center rounded-lg border bg-muted text-sm font-medium">
              {label}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
}

/** Image-style cards — realistic product/media carousel pattern. */
export const ImageCards: Story = {
  render: (args) => (
    <Carousel {...args} className="w-80">
      <CarouselContent>
        {['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'].map((color, i) => (
          <CarouselItem key={color}>
            <div
              className="flex h-48 items-end rounded-xl p-4 text-white text-sm font-semibold"
              style={{ backgroundColor: color }}
            >
              Card {i + 1}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
}
