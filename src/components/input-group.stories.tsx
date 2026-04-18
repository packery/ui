import type { Meta, StoryObj } from '@storybook/react'
import { Search, Send } from 'lucide-react'
import { fn } from 'storybook/test'

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from './input-group'

const meta = {
  title: 'Components/Input Group',
  component: InputGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    'data-disabled': {
      control: 'boolean',
    },
    'className': {
      table: { disable: true },
    },
    'children': {
      table: { disable: true },
    },
    'role': {
      table: { disable: true },
    },
    'style': {
      table: { disable: true },
    },
  },
  args: {
    'className': 'w-[32rem]',
    'data-disabled': false,
  },
} satisfies Meta<typeof InputGroup>

export default meta
type Story = StoryObj<typeof meta>

/** URL input composed with inline prefix and suffix actions. */
export const UrlWithActions: Story = {
  render: (args) => (
    <InputGroup {...args}>
      <InputGroupAddon align="inline-start">
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput
        aria-label="Website URL"
        placeholder="acme.com/docs"
        defaultValue="packery.dev/docs"
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton variant="ghost" size="xs" onClick={fn()}>
          Paste
        </InputGroupButton>
        <InputGroupButton variant="ghost" size="xs" onClick={fn()}>
          Open
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
}

/** Search and filter row with deterministic values for list management. */
export const SearchFilterRow: Story = {
  render: (args) => (
    <div className="grid w-[36rem] gap-2">
      <InputGroup {...args}>
        <InputGroupAddon align="inline-start">
          <InputGroupText>
            <Search className="size-4" />
          </InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Search invoices"
          type="search"
          placeholder="Search invoices..."
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="ghost" size="xs" onClick={fn()}>
            Status: Open
          </InputGroupButton>
          <InputGroupButton variant="outline" size="xs" onClick={fn()}>
            Apply
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <p className="text-xs text-muted-foreground">
        Showing 24 results updated in the last 30 days.
      </p>
    </div>
  ),
}

/** Invalid state with assistive text and explicit error wiring. */
export const Invalid: Story = {
  render: (args) => (
    <div className="grid w-[32rem] gap-1.5">
      <label className="text-sm font-medium" htmlFor="invite-email">
        Invite teammate
      </label>
      <InputGroup {...args}>
        <InputGroupAddon align="inline-start">
          <InputGroupText>@</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          id="invite-email"
          type="email"
          defaultValue="name@"
          aria-invalid={true}
          aria-describedby="invite-email-error"
          placeholder="you@company.com"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="destructive" size="xs" onClick={fn()}>
            Send invite
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <p id="invite-email-error" className="text-xs text-destructive">
        Enter a valid work email before sending the invitation.
      </p>
    </div>
  ),
}

/** Disabled state for read-only workflows and locked actions. */
export const Disabled: Story = {
  render: (args) => (
    <InputGroup {...args} data-disabled="true">
      <InputGroupAddon align="inline-start">
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Locked URL" disabled defaultValue="packery.dev/billing" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton variant="ghost" size="xs" disabled onClick={fn()}>
          Copy
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
}

/** Message composer using textarea with top context and bottom actions. */
export const MessageComposer: Story = {
  render: (args) => (
    <div className="grid w-[36rem] gap-2">
      <InputGroup {...args} className="w-full">
        <InputGroupAddon align="block-start" className="border-b">
          <InputGroupText>Reply in #support-inbox</InputGroupText>
        </InputGroupAddon>
        <InputGroupTextarea
          aria-label="Message"
          rows={4}
          placeholder="Write a clear update for the customer..."
          defaultValue="Hi Maya, we have reproduced the issue and a fix is scheduled for today at 16:00 UTC."
        />
        <InputGroupAddon align="block-end" className="border-t justify-between">
          <InputGroupText>Use @name to mention teammates.</InputGroupText>
          <div className="flex items-center gap-1">
            <InputGroupButton variant="ghost" size="xs" onClick={fn()}>
              Save draft
            </InputGroupButton>
            <InputGroupButton variant="default" size="xs" onClick={fn()}>
              <Send className="size-3.5" />
              Send
            </InputGroupButton>
          </div>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  args: {
    className: 'h-auto',
  },
}
