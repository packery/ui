import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from './input-otp'

type InputOTPStoryProps = Omit<ComponentProps<typeof InputOTP>, 'children' | 'render'>

function InputOTPPreview(props: InputOTPStoryProps) {
  return (
    <InputOTP {...props}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  )
}

const meta = {
  title: 'Components/Input OTP',
  component: InputOTPPreview,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    maxLength: {
      control: { type: 'number', min: 4, max: 8, step: 1 },
    },
    disabled: {
      control: 'boolean',
    },
    'aria-invalid': {
      control: 'boolean',
    },
    className: {
      table: { disable: true },
    },
    containerClassName: {
      table: { disable: true },
    },
    value: {
      table: { disable: true },
    },
    defaultValue: {
      table: { disable: true },
    },
    onChange: {
      table: { disable: true },
    },
    onComplete: {
      table: { disable: true },
    },
  },
  args: {
    maxLength: 6,
    disabled: false,
    'aria-invalid': false,
    'aria-label': 'One-time password',
    onChange: fn(),
  },
} satisfies Meta<typeof InputOTPPreview>

export default meta
type Story = StoryObj<typeof meta>

/** Standard 6-digit one-time password input grouped for readability. */
export const Default: Story = {}

/** Validation treatment for an incorrect or expired verification code. */
export const Invalid: Story = {
  render: (args) => (
    <div className="grid w-[22rem] gap-1.5">
      <label className="text-sm font-medium" htmlFor={args.id}>
        Verification code
      </label>
      <InputOTPPreview {...args} />
      <p id={args['aria-describedby']} className="text-xs text-destructive">
        The code you entered is invalid. Please try again.
      </p>
    </div>
  ),
  args: {
    id: 'otp-invalid',
    'aria-describedby': 'otp-invalid-help',
    'aria-invalid': true,
  },
}

/** Disabled treatment for paused verification flows and locked forms. */
export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: '482901',
  },
}

/** Realistic verification composition with heading, helper text, and submit action. */
export const VerificationFlow: Story = {
  render: (args) => (
    <div className="grid w-[24rem] gap-3">
      <div className="grid gap-1">
        <h3 className="text-sm font-semibold">Two-factor verification</h3>
        <p className="text-xs text-muted-foreground">Enter the 6-digit code sent to ending in 42.</p>
      </div>

      <div className="grid gap-1.5">
        <label className="text-sm font-medium" htmlFor={args.id}>
          Verification code
        </label>
        <InputOTPPreview {...args} />
        <p id={args['aria-describedby']} className="text-xs text-muted-foreground">
          This code expires in 10 minutes.
        </p>
      </div>

      <button
        type="button"
        className="inline-flex h-9 items-center justify-center rounded-md border border-input px-3 text-sm font-medium"
      >
        Verify code
      </button>
    </div>
  ),
  args: {
    id: 'otp-verification',
    'aria-describedby': 'otp-verification-help',
  },
}
