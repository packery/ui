import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './input'

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url'],
    },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
  args: { placeholder: 'Enter text...', className: 'w-64' },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

/** Default text input. */
export const Default: Story = {}

/** Email input type. */
export const Email: Story = {
  args: { type: 'email', placeholder: 'you@example.com' },
}

/** Password input type. */
export const Password: Story = {
  args: { type: 'password', placeholder: 'Enter password' },
}

/** Disabled input. */
export const Disabled: Story = {
  args: { disabled: true, placeholder: 'Disabled' },
}

/** Invalid input with aria-invalid. */
export const Invalid: Story = {
  args: { 'aria-invalid': true, 'defaultValue': 'Invalid value' },
}

/** File input. */
export const File: Story = {
  args: { type: 'file', placeholder: undefined },
}
