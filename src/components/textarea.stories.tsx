import type { Meta, StoryObj } from '@storybook/react'
import { Textarea } from './textarea'

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
  args: { placeholder: 'Type your message...', className: 'w-80' },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

/** Default textarea. */
export const Default: Story = {}

/** Disabled textarea. */
export const Disabled: Story = {
  args: { disabled: true },
}

/** Invalid textarea with aria-invalid. */
export const Invalid: Story = {
  args: { 'aria-invalid': true, 'defaultValue': 'Invalid content' },
}

/** With default value. */
export const WithValue: Story = {
  args: {
    defaultValue:
      'This is some pre-filled content that demonstrates how the textarea handles longer text.',
  },
}
