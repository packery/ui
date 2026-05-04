import type { Meta, StoryObj } from '@storybook/react'

import { Checkbox } from '#/components/checkbox'

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Checkbox>

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <label
        htmlFor="terms"
        className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        Accept terms and conditions
      </label>
    </div>
  ),
}

export const DisabledWithLabel: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="disabled-terms" disabled />
      <label
        htmlFor="disabled-terms"
        className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        Accept terms and conditions
      </label>
    </div>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'

// import { Checkbox } from '#/components/checkbox'
// import { Label } from '#/components/label'
// import { expect, userEvent, within } from 'storybook/test'

// /**
//  * A control that allows the user to toggle between checked and not checked.
//  */
// const meta: Meta<typeof Checkbox> = {
//   title: 'Components/Checkbox',
//   component: Checkbox,
//   tags: ['autodocs'],
//   argTypes: {},
//   args: {
//     id: 'terms',
//     disabled: false,
//   },
//   render: (args) => (
//     <div className="flex space-x-2">
//       <Checkbox {...args} />
//       <Label htmlFor={args.id}>Accept terms and conditions</Label>
//     </div>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Checkbox>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the checkbox.
//  */
// export const Default: Story = {}

// /**
//  * Use the `disabled` prop to disable the checkbox.
//  */
// export const Disabled: Story = {
//   args: {
//     id: 'disabled-terms',
//     disabled: true,
//   },
// }

// export const ShouldToggleCheck: Story = {
//   name: 'when the checkbox is clicked, should toggle between checked and not checked',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement }) => {
//     const canvas = within(canvasElement)
//     const checkbox = await canvas.getByRole('checkbox')
//     await userEvent.click(checkbox)
//     expect(checkbox).toBeChecked()
//     await userEvent.click(checkbox, { delay: 100 })
//     expect(checkbox).not.toBeChecked()
//     await userEvent.click(checkbox, { delay: 100 })
//     expect(checkbox).toBeChecked()
//   },
// }
