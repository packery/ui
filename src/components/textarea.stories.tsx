import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { Textarea } from './textarea'

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    placeholder: {
      control: 'text',
    },
    rows: {
      control: 'number',
    },
    disabled: {
      control: 'boolean',
    },
    className: {
      table: {
        disable: true,
      },
    },
    onChange: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    placeholder: 'Share your feedback…',
    rows: 4,
    className: 'w-80',
    onChange: fn(),
  },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

/** Default textarea for short, free-form user feedback. */
export const Default: Story = {}

/** Pre-filled draft state for edit flows like saved comments or notes. */
export const DraftResponse: Story = {
  args: {
    defaultValue:
      'The checkout flow is smooth overall, but shipping estimates appear late in the process. Surfacing them earlier would reduce confusion.',
  },
}

/** Disabled textarea for read-only states while data is loading or locked. */
export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue:
      'Your team is currently in read-only mode while account settings are being updated.',
  },
}

/** Composed feedback form field with label, help text, and validation message. */
export const FeedbackFieldWithValidation: Story = {
  render: (args) => (
    <div className="grid w-80 gap-2">
      <label className="text-sm font-medium" htmlFor="feedback-field">
        Feedback
      </label>
      <Textarea {...args} id="feedback-field" aria-describedby="feedback-help feedback-error" />
      <p className="text-xs text-muted-foreground" id="feedback-help">
        Include specific details so the team can reproduce the issue.
      </p>
      <p className="text-xs text-destructive" id="feedback-error">
        Feedback must be at least 20 characters.
      </p>
    </div>
  ),
  args: {
    'aria-invalid': true,
    'defaultValue': 'Needs work',
  },
}
