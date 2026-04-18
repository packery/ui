import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from './field'
import { Input } from './input'
import { Textarea } from './textarea'
import { Checkbox } from './checkbox'
import { Switch } from './switch'

const meta = {
  title: 'Components/Field',
  component: Field,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['vertical', 'horizontal', 'responsive'],
      description: 'Controls Field layout direction for label/content alignment.',
    },
    className: {
      table: {
        disable: true,
      },
    },
    children: {
      table: {
        disable: true,
      },
    },
    role: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    orientation: 'vertical',
  },
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

/** Baseline field composition with title, helper text, and a connected input. */
export const Default: Story = {
  render: (args) => (
    <Field {...args} className="w-[24rem]">
      <FieldLabel htmlFor="display-name">Display name</FieldLabel>
      <FieldContent>
        <Input
          id="display-name"
          placeholder="Acme Team"
          defaultValue="Packery Product"
          onChange={fn()}
          onInput={fn()}
        />
        <FieldDescription>Visible to teammates across workspaces and notifications.</FieldDescription>
      </FieldContent>
    </Field>
  ),
}

/** Validation example showing invalid input wiring with inline FieldError feedback. */
export const Invalid: Story = {
  render: (args) => (
    <Field {...args} className="w-[24rem]" data-invalid="true">
      <FieldLabel htmlFor="workspace-url">Workspace URL</FieldLabel>
      <FieldContent>
        <Input
          id="workspace-url"
          defaultValue="packery"
          aria-invalid
          aria-describedby="workspace-url-help workspace-url-error"
          onChange={fn()}
          onInput={fn()}
        />
        <FieldDescription id="workspace-url-help">Use lowercase letters, numbers, and hyphens.</FieldDescription>
        <FieldError id="workspace-url-error">URL slug must be at least 6 characters.</FieldError>
      </FieldContent>
    </Field>
  ),
}

/** Disabled state for read-only account data while permissions are restricted. */
export const Disabled: Story = {
  render: (args) => (
    <Field {...args} className="w-[24rem]" data-disabled="true">
      <FieldLabel htmlFor="plan-tier">Plan tier</FieldLabel>
      <FieldContent>
        <Input id="plan-tier" defaultValue="Enterprise" disabled onChange={fn()} onInput={fn()} />
        <FieldDescription>Managed by your billing administrator.</FieldDescription>
      </FieldContent>
    </Field>
  ),
}

/** Horizontal alignment pattern for compact settings rows and binary controls. */
export const HorizontalSettingRow: Story = {
  args: {
    orientation: 'horizontal',
  },
  render: (args) => (
    <Field {...args} className="w-[28rem]">
      <FieldContent>
        <FieldTitle>Auto-archive completed tasks</FieldTitle>
        <FieldDescription>Move completed tasks to archive after 14 days.</FieldDescription>
      </FieldContent>
      <Switch id="auto-archive" defaultChecked onCheckedChange={fn()} aria-label="Auto-archive completed tasks" />
    </Field>
  ),
}

/** Full FieldSet composition combining profile details and notification preferences. */
export const ProfilePreferencesSection: Story = {
  parameters: {
    layout: 'padded',
  },
  render: () => (
    <div className="w-full max-w-2xl rounded-lg border p-6">
      <FieldSet>
        <div>
          <FieldLegend>Profile</FieldLegend>
          <FieldDescription>Information shown to collaborators in shared workspaces.</FieldDescription>
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="profile-full-name">Full name</FieldLabel>
            <FieldContent>
              <Input
                id="profile-full-name"
                defaultValue="Jordan Lee"
                placeholder="Full name"
                onChange={fn()}
                onInput={fn()}
              />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel htmlFor="profile-bio">Bio</FieldLabel>
            <FieldContent>
              <Textarea
                id="profile-bio"
                rows={3}
                defaultValue="Product designer focused on workflow and accessibility improvements."
                onChange={fn()}
              />
              <FieldDescription>Keep it short so it fits in member cards.</FieldDescription>
            </FieldContent>
          </Field>

          <FieldSeparator>Preferences</FieldSeparator>

          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Weekly summary emails</FieldTitle>
              <FieldDescription>Receive a Monday digest with activity highlights.</FieldDescription>
            </FieldContent>
            <Switch
              id="pref-weekly-summary"
              defaultChecked
              onCheckedChange={fn()}
              aria-label="Weekly summary emails"
            />
          </Field>

          <Field orientation="horizontal">
            <Checkbox id="pref-comment-alerts" defaultChecked onCheckedChange={fn()} />
            <FieldContent>
              <FieldLabel htmlFor="pref-comment-alerts">Comment activity alerts</FieldLabel>
              <FieldDescription>Notify when someone mentions you in a discussion.</FieldDescription>
            </FieldContent>
          </Field>
        </FieldGroup>
      </FieldSet>
    </div>
  ),
}
