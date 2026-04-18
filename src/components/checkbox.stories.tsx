import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { Checkbox } from './checkbox'
import { Label } from './label'

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    defaultChecked: {
      control: 'boolean',
      description: 'Sets the initial checked state for uncontrolled usage.',
    },
    disabled: {
      control: 'boolean',
      description: 'Prevents interaction when true.',
    },
    'aria-invalid': {
      control: 'boolean',
      description: 'Marks the field as invalid for validation states.',
    },
    checked: {
      table: {
        disable: true,
      },
    },
    onCheckedChange: {
      control: false,
    },
    className: {
      table: {
        disable: true,
      },
    },
    id: {
      table: {
        disable: true,
      },
    },
    name: {
      table: {
        disable: true,
      },
    },
    value: {
      table: {
        disable: true,
      },
    },
    required: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    defaultChecked: false,
    disabled: false,
    onCheckedChange: fn(),
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Basic checkbox state for opt-in controls such as terms or preferences.
 */
export const Default: Story = {}

/**
 * A checked checkbox showing the selected state for an enabled option.
 */
export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
}

/**
 * Use the disabled state when an option cannot currently be changed.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

/**
 * Pair the checkbox with a connected label for larger click targets and clearer context.
 */
export const WithLabel: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" {...args} />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  ),
}

/**
 * Apply `aria-invalid` to represent validation errors in forms.
 */
export const Invalid: Story = {
  args: {
    'aria-invalid': true,
  },
}

/**
 * A composed settings group demonstrating realistic preference toggles with labels.
 */
export const PreferencesList: Story = {
  parameters: {
    layout: 'padded',
  },
  render: () => (
    <div className="w-full max-w-sm space-y-4 rounded-lg border p-4">
      <p className="text-sm font-medium">Notification preferences</p>

      <div className="flex items-start gap-3">
        <Checkbox id="pref-email" defaultChecked onCheckedChange={fn()} />
        <div className="space-y-1">
          <Label htmlFor="pref-email">Email updates</Label>
          <p className="text-muted-foreground text-xs">Receive weekly product and account updates.</p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Checkbox id="pref-security" defaultChecked onCheckedChange={fn()} />
        <div className="space-y-1">
          <Label htmlFor="pref-security">Security alerts</Label>
          <p className="text-muted-foreground text-xs">Get notified about sign-ins and security changes.</p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Checkbox id="pref-marketing" onCheckedChange={fn()} />
        <div className="space-y-1">
          <Label htmlFor="pref-marketing">Marketing emails</Label>
          <p className="text-muted-foreground text-xs">Product tips, promotions, and feature announcements.</p>
        </div>
      </div>
    </div>
  ),
}
