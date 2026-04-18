import type { Meta, StoryObj } from '@storybook/react'
import { Toggle } from './toggle'
import { BoldIcon, ItalicIcon, UnderlineIcon } from 'lucide-react'

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
    },
    disabled: { control: 'boolean' },
  },
  args: { variant: 'default', size: 'default' },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

/** Default toggle with icon. */
export const Default: Story = {
  render: (args) => (
    <Toggle {...args} aria-label="Toggle bold">
      <BoldIcon className="size-4" />
    </Toggle>
  ),
}

/** Outline variant. */
export const Outline: Story = {
  render: (args) => (
    <Toggle {...args} variant="outline" aria-label="Toggle italic">
      <ItalicIcon className="size-4" />
    </Toggle>
  ),
}

/** Small size. */
export const Small: Story = {
  render: (args) => (
    <Toggle {...args} size="sm" aria-label="Toggle underline">
      <UnderlineIcon className="size-4" />
    </Toggle>
  ),
}

/** Large size. */
export const Large: Story = {
  render: (args) => (
    <Toggle {...args} size="lg" aria-label="Toggle bold">
      <BoldIcon className="size-4" />
    </Toggle>
  ),
}

/** Disabled toggle. */
export const Disabled: Story = {
  render: (args) => (
    <Toggle {...args} disabled aria-label="Toggle bold">
      <BoldIcon className="size-4" />
    </Toggle>
  ),
}

/** Toggle with text. */
export const WithText: Story = {
  render: (args) => (
    <Toggle {...args} aria-label="Toggle bold">
      <BoldIcon className="size-4" />
      Bold
    </Toggle>
  ),
}

/** Composed toolbar with three formatting toggles. */
export const Toolbar: Story = {
  render: () => (
    <div className="flex items-center gap-1 rounded-md border p-1">
      <Toggle aria-label="Toggle bold" size="sm">
        <BoldIcon className="size-4" />
      </Toggle>
      <Toggle aria-label="Toggle italic" size="sm">
        <ItalicIcon className="size-4" />
      </Toggle>
      <Toggle aria-label="Toggle underline" size="sm">
        <UnderlineIcon className="size-4" />
      </Toggle>
    </div>
  ),
}
