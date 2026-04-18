import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Laptop,
  Smartphone,
  Tablet,
  Underline,
} from 'lucide-react'

import { ToggleGroup, ToggleGroupItem } from './toggle-group'

const meta = {
  title: 'Components/ToggleGroup',
  component: ToggleGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['single', 'multiple'],
    },
    variant: {
      control: 'select',
      options: ['default', 'outline'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
    },
    orientation: {
      control: 'inline-radio',
      options: ['horizontal', 'vertical'],
    },
    spacing: {
      control: {
        type: 'range',
        min: 0,
        max: 3,
        step: 1,
      },
    },
    defaultValue: {
      control: false,
    },
    value: {
      control: false,
    },
    children: {
      table: { disable: true },
    },
    className: {
      table: { disable: true },
    },
    asChild: {
      table: { disable: true },
    },
    onValueChange: {
      control: false,
    },
    rovingFocus: {
      table: { disable: true },
    },
    dir: {
      table: { disable: true },
    },
    loop: {
      table: { disable: true },
    },
  },
  args: {
    type: 'single',
    variant: 'outline',
    size: 'default',
    orientation: 'horizontal',
    spacing: 0,
    onValueChange: fn(),
  },
} satisfies Meta<typeof ToggleGroup>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Use a single-select toggle group for mutually exclusive choices, such as text
 * emphasis styles where only one option should be active at a time.
 */
export const SingleSelection: Story = {
  args: {
    type: 'single',
    defaultValue: 'bold',
  },
  render: (args) => (
    <ToggleGroup aria-label="Text emphasis" {...args}>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <Bold className="size-4" />
        Bold
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <Italic className="size-4" />
        Italic
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <Underline className="size-4" />
        Underline
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

/**
 * Use multiple mode when users can enable several options at once.
 */
export const MultipleSelection: Story = {
  args: {
    type: 'multiple',
    defaultValue: ['bold', 'italic'],
    onValueChange: fn(),
  },
  render: (args) => (
    <ToggleGroup aria-label="Text styles" {...args}>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <Bold className="size-4" />
        Bold
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <Italic className="size-4" />
        Italic
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <Underline className="size-4" />
        Underline
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

/**
 * Add spacing or vertical orientation when grouped controls need clearer
 * separation or stack in constrained side panels.
 */
export const SpacingAndOrientation: Story = {
  args: {
    type: 'single',
    orientation: 'vertical',
    spacing: 2,
    defaultValue: 'left',
  },
  render: (args) => (
    <ToggleGroup aria-label="Text alignment" {...args}>
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeft className="size-4" />
        Left
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenter className="size-4" />
        Center
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRight className="size-4" />
        Right
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

/**
 * Disable unavailable options to communicate temporary or role-based
 * restrictions without removing the control.
 */
export const WithDisabledItem: Story = {
  args: {
    type: 'single',
    defaultValue: 'center',
  },
  render: (args) => (
    <ToggleGroup aria-label="Column alignment" {...args}>
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeft className="size-4" />
        Left
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenter className="size-4" />
        Center
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right" disabled>
        <AlignRight className="size-4" />
        Right (Pro)
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

/**
 * Compose a realistic rich-text toolbar section where users toggle formatting
 * and alignment controls while authoring content.
 */
export const FormattingToolbar: Story = {
  render: () => (
    <div className="w-[560px] rounded-md border p-3">
      <div className="mb-3 text-sm font-medium">Compose message</div>
      <div className="flex flex-wrap items-center gap-3">
        <ToggleGroup
          type="multiple"
          variant="outline"
          size="sm"
          spacing={0}
          defaultValue={['bold', 'underline']}
          onValueChange={fn()}
          aria-label="Text formatting"
        >
          <ToggleGroupItem value="bold" aria-label="Bold">
            <Bold className="size-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <Italic className="size-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            <Underline className="size-4" />
          </ToggleGroupItem>
        </ToggleGroup>

        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          spacing={0}
          defaultValue="left"
          onValueChange={fn()}
          aria-label="Text alignment"
        >
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeft className="size-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenter className="size-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRight className="size-4" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  ),
}

/**
 * Use multi-select chips for practical filters where users can combine
 * categories without leaving context.
 */
export const FilterChips: Story = {
  render: () => (
    <ToggleGroup
      type="multiple"
      variant="outline"
      size="sm"
      spacing={1}
      defaultValue={['desktop', 'tablet']}
      onValueChange={fn()}
      aria-label="Device filters"
    >
      <ToggleGroupItem value="desktop" aria-label="Desktop devices">
        <Laptop className="size-4" />
        Desktop
      </ToggleGroupItem>
      <ToggleGroupItem value="tablet" aria-label="Tablet devices">
        <Tablet className="size-4" />
        Tablet
      </ToggleGroupItem>
      <ToggleGroupItem value="mobile" aria-label="Mobile devices" disabled>
        <Smartphone className="size-4" />
        Mobile
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}
