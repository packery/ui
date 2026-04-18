import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { Input } from './input'

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    'type': {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url'],
    },
    'placeholder': { control: 'text' },
    'disabled': { control: 'boolean' },
    'required': { control: 'boolean' },
    'aria-invalid': { control: 'boolean' },
    'className': {
      table: { disable: true },
    },
    'style': {
      table: { disable: true },
    },
    'onChange': {
      table: { disable: true },
    },
    'onInput': {
      table: { disable: true },
    },
  },
  args: {
    type: 'text',
    placeholder: 'Enter a value',
    disabled: false,
    required: false,
    className: 'w-80',
    onChange: fn(),
    onInput: fn(),
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

/** Base input used for simple text entry in forms and filters. */
export const Default: Story = {}

/** Email capture pattern with label and helper copy for onboarding forms. */
export const EmailField: Story = {
  render: (args) => (
    <div className="grid w-[22rem] gap-1.5">
      <label className="text-sm font-medium" htmlFor={args.id}>
        Work email
      </label>
      <Input {...args} />
      <p id={args['aria-describedby']} className="text-xs text-muted-foreground">
        Use your company address for team access.
      </p>
    </div>
  ),
  args: {
    'id': 'email-field',
    'aria-describedby': 'email-field-help',
    'type': 'email',
    'autoComplete': 'email',
    'placeholder': 'you@company.com',
    'required': true,
  },
}

/** Validation state pattern showing error treatment and assistive text wiring. */
export const InvalidEmail: Story = {
  render: (args) => (
    <div className="grid w-[22rem] gap-1.5">
      <label className="text-sm font-medium" htmlFor={args.id}>
        Email
      </label>
      <Input {...args} />
      <p id={args['aria-describedby']} className="text-xs text-destructive">
        Enter a valid email address.
      </p>
    </div>
  ),
  args: {
    'id': 'invalid-email-field',
    'type': 'email',
    'defaultValue': 'name@',
    'aria-invalid': true,
    'aria-describedby': 'invalid-email-help',
    'placeholder': 'you@company.com',
  },
}

/** Composed search row for toolbars with an input and adjacent submit action. */
export const SearchRow: Story = {
  render: (args) => (
    <div className="flex w-[28rem] items-center gap-2">
      <Input {...args} />
      <button
        type="button"
        className="inline-flex h-9 items-center rounded-md border border-input px-3 text-sm font-medium"
      >
        Search
      </button>
    </div>
  ),
  args: {
    type: 'search',
    placeholder: 'Search invoices...',
    className: 'w-full',
  },
}

/** Disabled state for read-only workflows and unavailable actions. */
export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: 'Disabled input',
  },
}
