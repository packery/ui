import preview from '#/.storybook/preview'

import { Slider } from '#/components/slider'

const meta = preview.meta({
  title: 'Components/Slider',
  component: Slider,
  parameters: { layout: 'centered' },
})

export default meta

export const Default = meta.story(() => <Slider defaultValue={[50]} max={100} className="w-75" />)

export const Range = meta.story(() => <Slider defaultValue={[25, 75]} max={100} className="w-75" />)

export const WithSteps = meta.story(() => (
  <Slider defaultValue={[50]} max={100} step={10} className="w-75" />
))

export const Disabled = meta.story(() => (
  <Slider defaultValue={[50]} max={100} disabled className="w-75" />
))

// import type { Meta, StoryObj } from '@storybook/react'

// import { Slider } from '#/components/slider'

// /**
//  * An input where the user selects a value from within a given range.
//  */
// const meta = {
//   title: 'Components/Slider',
//   component: Slider,
//   tags: ['autodocs'],
//   argTypes: {},
//   args: {
//     defaultValue: [33],
//     max: 100,
//     step: 1,
//   },
// } satisfies Meta<typeof Slider>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the slider.
//  */
// export const Default: Story = {}

// /**
//  * Use the `orientation` prop to render a vertical slider.
//  */
// export const Vertical: Story = {
//   args: {
//     orientation: 'vertical',
//     className: 'h-40',
//   },
// }

// /**
//  * Use the `disabled` prop to disable the slider.
//  */
// export const Disabled: Story = {
//   args: {
//     disabled: true,
//   },
// }
