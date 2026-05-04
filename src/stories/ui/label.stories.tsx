import type { Meta, StoryObj } from '@storybook/react'

import { Label } from '#/components/label'

const meta: Meta<typeof Label> = {
  title: 'Components/Label',
  component: Label,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Label>

export const Default: Story = {
  render: () => <Label>Email address</Label>,
}
// import type { Meta, StoryObj } from '@storybook/react'

// import { Label } from '#/components/label'

// /**
//  * Renders an accessible label associated with controls.
//  */
// const meta = {
//   title: 'Components/Label',
//   component: Label,
//   tags: ['autodocs'],
//   argTypes: {
//     children: {
//       control: { type: 'text' },
//     },
//   },
//   args: {
//     children: 'Your email address',
//     htmlFor: 'email',
//   },
// } satisfies Meta<typeof Label>

// export default meta

// type Story = StoryObj<typeof Label>

// /**
//  * The default form of the label.
//  */
// export const Default: Story = {}
