import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'

import { Badge } from './badge'
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldTitle } from './field'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './select'

const meta = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    defaultValue: {
      control: 'text',
      description: 'Initial selected value for uncontrolled usage.',
    },
    disabled: {
      control: 'boolean',
      description: 'Prevents opening and selecting options when true.',
    },
    required: {
      control: 'boolean',
      description: 'Marks the hidden native select input as required in forms.',
    },
    name: {
      control: 'text',
      description: 'Form field name when used inside a native form submission.',
    },
    onValueChange: {
      control: false,
    },
    value: {
      table: {
        disable: true,
      },
    },
    open: {
      table: {
        disable: true,
      },
    },
    onOpenChange: {
      table: {
        disable: true,
      },
    },
    dir: {
      table: {
        disable: true,
      },
    },
    children: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    defaultValue: 'backlog',
    disabled: false,
    required: false,
    name: 'task-status',
    onValueChange: fn(),
  },
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

/** Base select with grouped options, labels, and separators for task status selection. */
export const Default: Story = {
  render: (args) => (
    <Select {...args}>
      <SelectTrigger className="w-64" aria-label="Task status">
        <SelectValue placeholder="Choose status" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Active statuses</SelectLabel>
          <SelectItem value="backlog">Backlog</SelectItem>
          <SelectItem value="in-progress">In progress</SelectItem>
          <SelectItem value="in-review">In review</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Completed</SelectLabel>
          <SelectItem value="done">Done</SelectItem>
          <SelectItem value="archived">Archived</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

/** Selected state with a deterministic initial value for priority pickers. */
export const SelectedState: Story = {
  render: (args) => (
    <Select {...args} defaultValue="high" name="task-priority">
      <SelectTrigger className="w-56" aria-label="Task priority">
        <SelectValue placeholder="Select priority" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Priority</SelectLabel>
          <SelectItem value="low">Low</SelectItem>
          <SelectItem value="medium">Medium</SelectItem>
          <SelectItem value="high">High</SelectItem>
          <SelectItem value="urgent">Urgent</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

/** Disabled state for workflows where assignment is locked by policy. */
export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: 'in-progress',
  },
  render: (args) => (
    <Select {...args}>
      <SelectTrigger className="w-64" aria-label="Task status">
        <SelectValue placeholder="Choose status" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Active statuses</SelectLabel>
          <SelectItem value="backlog">Backlog</SelectItem>
          <SelectItem value="in-progress">In progress</SelectItem>
          <SelectItem value="in-review">In review</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

/** Invalid state pattern with assistive copy and error messaging for required forms. */
export const InvalidState: Story = {
  args: {
    required: true,
    defaultValue: '',
  },
  render: (args) => (
    <Field data-invalid="true" className="w-80" orientation="vertical">
      <FieldLabel htmlFor="status-select">Task status</FieldLabel>
      <FieldContent>
        <Select {...args} name="status" required>
          <SelectTrigger id="status-select" className="w-full" aria-invalid aria-describedby="status-error">
            <SelectValue placeholder="Select a status" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Active statuses</SelectLabel>
              <SelectItem value="backlog">Backlog</SelectItem>
              <SelectItem value="in-progress">In progress</SelectItem>
              <SelectItem value="in-review">In review</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <FieldError id="status-error">Choose a status before saving the task.</FieldError>
      </FieldContent>
    </Field>
  ),
}

/** Composed task form section combining assignee and priority selectors in a realistic layout. */
export const TaskAssignmentForm: Story = {
  parameters: {
    layout: 'padded',
  },
  render: () => (
    <FieldGroup className="w-full max-w-xl rounded-lg border p-4">
      <div className="flex items-center justify-between gap-3">
        <FieldTitle>Task assignment</FieldTitle>
        <Badge variant="secondary">Sprint 24</Badge>
      </div>

      <Field orientation="vertical" className="gap-2">
        <FieldLabel htmlFor="assignee-select">Assignee</FieldLabel>
        <FieldContent>
          <Select defaultValue="maya" name="assignee" onValueChange={fn()}>
            <SelectTrigger id="assignee-select" className="w-full" aria-label="Assignee">
              <SelectValue placeholder="Select assignee" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Engineering</SelectLabel>
                <SelectItem value="maya">Maya Patel</SelectItem>
                <SelectItem value="liam">Liam Chen</SelectItem>
                <SelectItem value="noah">Noah Rivera</SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectLabel>Design</SelectLabel>
                <SelectItem value="ava">Ava Kim</SelectItem>
                <SelectItem value="zoe">Zoe Martin</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>Assign an owner responsible for implementation and QA follow-up.</FieldDescription>
        </FieldContent>
      </Field>

      <Field orientation="vertical" className="gap-2">
        <FieldLabel htmlFor="priority-select">Priority</FieldLabel>
        <FieldContent>
          <Select defaultValue="high" name="priority" onValueChange={fn()}>
            <SelectTrigger id="priority-select" className="w-full" aria-label="Priority">
              <SelectValue placeholder="Select priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Priority level</SelectLabel>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>Priority drives SLA, alert routing, and triage order.</FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  ),
}
