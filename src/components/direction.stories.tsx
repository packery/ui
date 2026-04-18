import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './button'
import { DirectionProvider, useDirection } from './direction'
import { Input } from './input'

function DirectionAwareActionBar() {
  const direction = useDirection()

  return (
    <div dir={direction} className="w-[420px] space-y-3 rounded-md border p-4">
      <div className="text-sm text-muted-foreground">
        Current direction: {direction?.toUpperCase()}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          {direction === 'rtl' ? 'رجوع' : 'Back'}
        </Button>

        <Input
          aria-label={direction === 'rtl' ? 'رسالة' : 'Message'}
          readOnly
          value={direction === 'rtl' ? 'اكتب رسالة' : 'Type a message'}
          className="h-8"
        />

        <Button size="sm" style={{ marginInlineStart: 'auto' }}>
          {direction === 'rtl' ? 'إرسال' : 'Send'}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        The trailing action uses <code>margin-inline-start: auto</code>, so its position flips with
        LTR/RTL.
      </p>
    </div>
  )
}

const meta = {
  title: 'Components/Direction',
  component: DirectionProvider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'select',
      options: ['ltr', 'rtl'],
      description: 'Layout direction provided to Radix context.',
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
    direction: 'ltr',
  },
} satisfies Meta<typeof DirectionProvider>

export default meta
type Story = StoryObj<typeof meta>

/** Baseline direction context story (LTR by default). */
export const Default: Story = {
  render: (args) => (
    <DirectionProvider {...args}>
      <DirectionAwareActionBar />
    </DirectionProvider>
  ),
}

/** Preset right-to-left direction for RTL interfaces. */
export const RightToLeft: Story = {
  args: {
    direction: 'rtl',
  },
  render: (args) => (
    <DirectionProvider {...args}>
      <DirectionAwareActionBar />
    </DirectionProvider>
  ),
}

/** Composed action bar showing practical LTR/RTL alignment behavior. */
export const ComposedActionBar: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-4 lg:flex-row">
      <DirectionProvider direction="ltr">
        <DirectionAwareActionBar />
      </DirectionProvider>

      <DirectionProvider direction="rtl">
        <DirectionAwareActionBar />
      </DirectionProvider>
    </div>
  ),
}
