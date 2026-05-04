import type { Meta, StoryObj } from '@storybook/react'

import { Card, CardContent } from '#/components/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '#/components/carousel'

const meta: Meta<typeof Carousel> = {
  title: 'Components/Carousel',
  component: Carousel,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Carousel>

export const Default: Story = {
  render: () => (
    <div className="mx-auto w-full max-w-xs">
      <Carousel>
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index}>
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-4xl font-semibold">{index + 1}</span>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Carousel orientation="vertical" className="mt-12">
      <CarouselContent className="-mt-4 h-50">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="pt-4 md:basis-1/2">
            <Card>
              <CardContent className="flex items-center justify-center p-6">
                <span className="text-3xl font-semibold">{index + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
}

export const MultipleSlidesPerView: Story = {
  name: 'Multiple Slides Per View',
  render: () => (
    <Carousel>
      <CarouselContent className="-ml-2">
        {Array.from({ length: 8 }).map((_, index) => (
          <CarouselItem key={index} className="basis-1/3 pl-2">
            <Card>
              <CardContent className="flex aspect-square items-center justify-center p-4">
                <span className="text-2xl font-semibold">{index + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
}

export const WithLoop: Story = {
  name: 'With Loop',
  render: () => (
    <div className="mx-auto w-full max-w-xs">
      <Carousel opts={{ loop: true }}>
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index}>
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-4xl font-semibold">{index + 1}</span>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
}
// import { expect, userEvent } from 'storybook/test'
// import type { Meta, StoryObj } from '@storybook/react'

// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from '#/components/carousel'

// /**
//  * A carousel with motion and swipe built using Embla.
//  */
// const meta: Meta<typeof Carousel> = {
//   title: 'Components/Carousel',
//   component: Carousel,
//   tags: ['autodocs'],
//   argTypes: {},
//   args: {
//     className: 'w-full max-w-xs',
//   },
//   render: (args) => (
//     <Carousel {...args}>
//       <CarouselContent>
//         {Array.from({ length: 5 }).map((_, index) => (
//           <CarouselItem key={index}>
//             <div className="flex aspect-square items-center justify-center rounded border bg-card p-6">
//               <span className="font-semibold text-4xl">{index + 1}</span>
//             </div>
//           </CarouselItem>
//         ))}
//       </CarouselContent>
//       <CarouselPrevious />
//       <CarouselNext />
//     </Carousel>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Carousel>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the carousel.
//  */
// export const Default: Story = {}

// /**
//  * Use the `basis` utility class to change the size of the carousel.
//  */
// export const Size: Story = {
//   render: (args) => (
//     <Carousel {...args} className="mx-12 w-full max-w-xs">
//       <CarouselContent>
//         {Array.from({ length: 5 }).map((_, index) => (
//           <CarouselItem key={index} className="basis-1/3">
//             <div className="flex aspect-square items-center justify-center rounded border bg-card p-6">
//               <span className="font-semibold text-4xl">{index + 1}</span>
//             </div>
//           </CarouselItem>
//         ))}
//       </CarouselContent>
//       <CarouselPrevious />
//       <CarouselNext />
//     </Carousel>
//   ),
//   args: {
//     className: 'mx-12 w-full max-w-xs',
//   },
// }

// export const ShouldNavigate: Story = {
//   name: 'when clicking next/previous buttons, should navigate through slides',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvas, step }) => {
//     const slides = await canvas.findAllByRole('group')
//     expect(slides).toHaveLength(5)
//     const nextBtn = await canvas.findByRole('button', { name: /next/i })
//     const prevBtn = await canvas.findByRole('button', {
//       name: /previous/i,
//     })

//     await step('navigate to the last slide', async () => {
//       for (let i = 0; i < slides.length - 1; i++) {
//         await userEvent.click(nextBtn)
//       }
//     })

//     await step('navigate back to the first slide', async () => {
//       for (let i = slides.length - 1; i > 0; i--) {
//         await userEvent.click(prevBtn)
//       }
//     })
//   },
// }
// //
