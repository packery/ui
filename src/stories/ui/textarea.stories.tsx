import type { Meta, StoryObj } from '@storybook/react'

import { Textarea } from '#/components/textarea'

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = {
  render: () => <Textarea className="w-[320px]" />,
}

export const WithPlaceholder: Story = {
  render: () => <Textarea className="w-[320px]" placeholder="Type your message here." />,
}

export const Disabled: Story = {
  render: () => (
    <Textarea className="w-[320px]" placeholder="This textarea is disabled." disabled />
  ),
}

export const WithLabel: Story = {
  render: () => (
    <div className="grid w-[320px] gap-1.5">
      <label htmlFor="message" className="text-sm font-medium">
        Your message
      </label>
      <Textarea id="message" placeholder="Type your message here." />
      <p className="text-muted-foreground text-sm">
        Your message will be copied to the support team.
      </p>
    </div>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'

// import { Button } from '#/components/button'
// import { Label } from '#/components/label'
// import { Textarea } from '#/components/textarea'

// /**
//  * Displays a form textarea or a component that looks like a textarea.
//  */
// const meta = {
//   title: 'Components/Textarea',
//   component: Textarea,
//   tags: ['autodocs'],
//   argTypes: {},
//   args: {
//     placeholder: 'Type your message here.',
//     disabled: false,
//   },
// } satisfies Meta<typeof Textarea>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the textarea.
//  */
// export const Default: Story = {}

// /**
//  * Use the `disabled` prop to disable the textarea.
//  */
// export const Disabled: Story = {
//   args: {
//     disabled: true,
//   },
// }

// /**
//  * Use the `Label` component to includes a clear, descriptive label above or
//  * alongside the text area to guide users.
//  */
// export const WithLabel: Story = {
//   render: (args) => (
//     <div className="grid w-full gap-1.5">
//       <Label htmlFor="message">Your message</Label>
//       <Textarea {...args} id="message" />
//     </div>
//   ),
// }

// /**
//  * Use a text element below the text area to provide additional instructions
//  * or information to users.
//  */
// export const WithText: Story = {
//   render: (args) => (
//     <div className="grid w-full gap-1.5">
//       <Label htmlFor="message-2">Your Message</Label>
//       <Textarea {...args} id="message-2" />
//       <p className="text-muted-foreground text-sm">
//         Your message will be copied to the support team.
//       </p>
//     </div>
//   ),
// }

// /**
//  * Use the `Button` component to indicate that the text area can be submitted
//  * or used to trigger an action.
//  */
// export const WithButton: Story = {
//   render: (args) => (
//     <div className="grid w-full gap-2">
//       <Textarea {...args} />
//       <Button type="submit">Send Message</Button>
//     </div>
//   ),
// }
