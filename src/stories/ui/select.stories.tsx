import type { Meta, StoryObj } from '@storybook/react'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '#/components/select'

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Select>

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-45">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
          <SelectItem value="grapes">Grapes</SelectItem>
          <SelectItem value="pineapple">Pineapple</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

export const WithGroups: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-55">
        <SelectValue placeholder="Select a timezone" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>North America</SelectLabel>
          <SelectItem value="est">Eastern Standard Time (EST)</SelectItem>
          <SelectItem value="cst">Central Standard Time (CST)</SelectItem>
          <SelectItem value="mst">Mountain Standard Time (MST)</SelectItem>
          <SelectItem value="pst">Pacific Standard Time (PST)</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Europe</SelectLabel>
          <SelectItem value="gmt">Greenwich Mean Time (GMT)</SelectItem>
          <SelectItem value="cet">Central European Time (CET)</SelectItem>
          <SelectItem value="eet">Eastern European Time (EET)</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Asia</SelectLabel>
          <SelectItem value="ist">India Standard Time (IST)</SelectItem>
          <SelectItem value="cst_china">China Standard Time (CST)</SelectItem>
          <SelectItem value="jst">Japan Standard Time (JST)</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

export const WithDisabledItems: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-45">
        <SelectValue placeholder="Select a plan" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Plans</SelectLabel>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
          <SelectItem value="enterprise" disabled>
            Enterprise (Contact us)
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

export const WithDefaultValue: Story = {
  render: () => (
    <Select defaultValue="banana">
      <SelectTrigger className="w-45">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
          <SelectItem value="grapes">Grapes</SelectItem>
          <SelectItem value="pineapple">Pineapple</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <SelectTrigger className="w-45">
        <SelectValue placeholder="Disabled" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="option">Option</SelectItem>
      </SelectContent>
    </Select>
  ),
}
// import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
// import type { Meta, StoryObj } from '@storybook/react'

// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectLabel,
//   SelectSeparator,
//   SelectTrigger,
//   SelectValue,
// } from '#/components/select'

// /**
//  * Displays a list of options for the user to pick from—triggered by a button.
//  */
// const meta: Meta<typeof Select> = {
//   title: 'Components/Select',
//   component: Select,
//   tags: ['autodocs'],
//   argTypes: {},
//   args: {
//     onValueChange: fn(),
//   },
//   render: (args) => (
//     <Select {...args}>
//       <SelectTrigger title="Select" className="w-96">
//         <SelectValue placeholder="Select a fruit" />
//       </SelectTrigger>
//       <SelectContent>
//         <SelectGroup>
//           <SelectLabel>Fruits</SelectLabel>
//           <SelectItem value="apple">Apple</SelectItem>
//           <SelectItem value="banana">Banana</SelectItem>
//           <SelectItem value="blueberry">Blueberry</SelectItem>
//           <SelectItem value="grapes">Grapes</SelectItem>
//           <SelectItem value="pineapple">Pineapple</SelectItem>
//         </SelectGroup>
//         <SelectSeparator />
//         <SelectGroup>
//           <SelectLabel>Vegetables</SelectLabel>
//           <SelectItem value="aubergine">Aubergine</SelectItem>
//           <SelectItem value="broccoli">Broccoli</SelectItem>
//           <SelectItem value="carrot" disabled>
//             Carrot
//           </SelectItem>
//           <SelectItem value="courgette">Courgette</SelectItem>
//           <SelectItem value="leek">Leek</SelectItem>
//         </SelectGroup>
//         <SelectSeparator />
//         <SelectGroup>
//           <SelectLabel>Meat</SelectLabel>
//           <SelectItem value="beef">Beef</SelectItem>
//           <SelectItem value="chicken">Chicken</SelectItem>
//           <SelectItem value="lamb">Lamb</SelectItem>
//           <SelectItem value="pork">Pork</SelectItem>
//         </SelectGroup>
//       </SelectContent>
//     </Select>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Select>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the select.
//  */
// export const Default: Story = {}

// export const ShouldSelectOption: Story = {
//   name: 'when an option is selected, should be checked',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)
//     const select = await canvasBody.findByRole('combobox')

//     await step('open and select item', async () => {
//       await userEvent.click(select)
//       await userEvent.click(await canvasBody.findByRole('option', { name: /banana/i }))
//       await waitFor(() => {
//         expect(select).toHaveTextContent(/banana/i)
//       })
//     })

//     await step('verify the selected option', async () => {
//       await userEvent.click(select)
//       const options = await canvasBody.findAllByRole('option')
//       const selectedOption = options.find(
//         (option) =>
//           option.getAttribute('aria-selected') === 'true' &&
//           /banana/i.test(option.textContent ?? ''),
//       )
//       expect(selectedOption).toBeDefined()
//       await userEvent.click(await canvasBody.findByRole('option', { name: /banana/i }))
//     })
//   },
// }
