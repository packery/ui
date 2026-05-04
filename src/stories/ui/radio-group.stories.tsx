import type { Meta, StoryObj } from '@storybook/react'

import { RadioGroup, RadioGroupItem } from '#/components/radio-group'

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof RadioGroup>

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="comfortable">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="default" id="r1" />
        <label htmlFor="r1" className="text-sm leading-none font-medium">
          Default
        </label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="comfortable" id="r2" />
        <label htmlFor="r2" className="text-sm leading-none font-medium">
          Comfortable
        </label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="compact" id="r3" />
        <label htmlFor="r3" className="text-sm leading-none font-medium">
          Compact
        </label>
      </div>
    </RadioGroup>
  ),
}

export const Disabled: Story = {
  render: () => (
    <RadioGroup defaultValue="default" disabled>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="default" id="d1" />
        <label htmlFor="d1" className="text-sm leading-none font-medium">
          Default
        </label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="comfortable" id="d2" />
        <label htmlFor="d2" className="text-sm leading-none font-medium">
          Comfortable
        </label>
      </div>
    </RadioGroup>
  ),
}
// import { expect, userEvent, waitFor } from 'storybook/test'
// import type { Meta, StoryObj } from '@storybook/react'

// import { Label } from '#/components/label'
// import { RadioGroup, RadioGroupItem } from '#/components/radio-group'

// /**
//  * A set of checkable buttons—known as radio buttons—where no more than one of
//  * the buttons can be checked at a time.
//  */
// const meta = {
//   title: 'Components/RadioGroup',
//   component: RadioGroup,
//   tags: ['autodocs'],
//   argTypes: {},
//   args: {
//     defaultValue: 'comfortable',
//     className: 'grid gap-2 grid-cols-[1rem_1fr] items-center',
//   },
//   render: (args) => (
//     <RadioGroup {...args}>
//       <RadioGroupItem value="default" id="r1" />
//       <Label htmlFor="r1">Default</Label>
//       <RadioGroupItem value="comfortable" id="r2" />
//       <Label htmlFor="r2">Comfortable</Label>
//       <RadioGroupItem value="compact" id="r3" />
//       <Label htmlFor="r3">Compact</Label>
//     </RadioGroup>
//   ),
// } satisfies Meta<typeof RadioGroup>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the radio group.
//  */
// export const Default: Story = {}

// export const ShouldToggleRadio: Story = {
//   name: 'when clicking on a radio button, it should toggle its state',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvas, step }) => {
//     const radios = await canvas.findAllByRole('radio')
//     expect(radios).toHaveLength(3)

//     await step('click the default radio button', async () => {
//       await userEvent.click(radios[0]!)
//       await waitFor(() => expect(radios[0]).toBeChecked())
//       await waitFor(() => expect(radios[1]).not.toBeChecked())
//     })

//     await step('click the comfortable radio button', async () => {
//       await userEvent.click(radios[1]!)
//       await waitFor(() => expect(radios[1]).toBeChecked())
//       await waitFor(() => expect(radios[0]).not.toBeChecked())
//     })
//   },
// }
