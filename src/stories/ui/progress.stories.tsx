import type { Meta, StoryObj } from '@storybook/react'

import { Progress } from '#/components/progress'

const meta: Meta<typeof Progress> = {
  title: 'Components/Progress',
  component: Progress,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Progress>

export const Default: Story = {
  render: () => <Progress value={50} className="w-75" />,
}
// import type { Meta, StoryObj } from '@storybook/react'

// import {
//   Progress,
//   ProgressIndicator,
//   ProgressLabel,
//   ProgressTrack,
//   ProgressValue,
// } from '#/components/progress'

// /**
//  * Displays an indicator showing the completion progress of a task, typically
//  * displayed as a progress bar.
//  */
// const meta = {
//   title: 'Components/Progress',
//   component: Progress,
//   tags: ['autodocs'],
//   argTypes: {
//     value: {
//       control: { type: 'range', min: 0, max: 100, step: 1 },
//       description: 'The current value of the progress',
//     },
//     max: {
//       control: 'number',
//       description: 'The maximum value of the progress',
//     },
//   },
//   args: {
//     'aria-label': 'Progress',
//     'value': 30,
//     'max': 100,
//   },
// } satisfies Meta<typeof Progress>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the progress.
//  */
// export const Default: Story = {}

// /**
//  * When the progress is indeterminate.
//  */
// export const Indeterminate: Story = {
//   args: {
//     value: undefined,
//   },
// }

// /**
//  * When the progress is completed.
//  */
// export const Completed: Story = {
//   args: {
//     value: 100,
//   },
// }

// /**
//  * Progress with label and value displayed.
//  */
// export const WithLabelAndValue: Story = {
//   render: (args) => (
//     <Progress {...args}>
//       <div className="flex w-full justify-between">
//         <ProgressLabel>Uploading file...</ProgressLabel>
//         <ProgressValue />
//       </div>
//     </Progress>
//   ),
// }

// /**
//  * Progress using sub-components for custom layout.
//  */
// export const CustomLayout: Story = {
//   render: () => (
//     <div className="w-80 space-y-4">
//       <div className="space-y-2">
//         <div className="flex justify-between text-sm">
//           <ProgressLabel>Storage Used</ProgressLabel>
//           <ProgressValue />
//         </div>
//         <ProgressTrack>
//           <ProgressIndicator />
//         </ProgressTrack>
//       </div>
//       <Progress value={65} max={100} aria-label="Storage progress" />
//     </div>
//   ),
// }

// /**
//  * Multiple progress bars showing different values.
//  */
// export const MultipleValues: Story = {
//   render: () => (
//     <div className="w-80 space-y-4">
//       <Progress value={25} max={100} aria-label="25% complete">
//         <div className="flex w-full justify-between text-sm">
//           <ProgressLabel>Step 1</ProgressLabel>
//           <ProgressValue />
//         </div>
//       </Progress>
//       <Progress value={50} max={100} aria-label="50% complete">
//         <div className="flex w-full justify-between text-sm">
//           <ProgressLabel>Step 2</ProgressLabel>
//           <ProgressValue />
//         </div>
//       </Progress>
//       <Progress value={75} max={100} aria-label="75% complete">
//         <div className="flex w-full justify-between text-sm">
//           <ProgressLabel>Step 3</ProgressLabel>
//           <ProgressValue />
//         </div>
//       </Progress>
//     </div>
//   ),
// }
