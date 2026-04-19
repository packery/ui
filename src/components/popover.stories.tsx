import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { Button } from './button'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from './popover'

/**
 * Displays rich content in a portal, triggered by a button.
 */
const meta = {
  title: 'Components/Popover',
  component: Popover,
  tags: ['autodocs'],
  argTypes: {
    side: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      description: 'The preferred side of the trigger to render against',
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end'],
      description: 'The alignment of the popover relative to the trigger',
    },
    sideOffset: {
      control: 'number',
      description: 'The distance in pixels from the trigger',
    },
    alignOffset: {
      control: 'number',
      description: 'The offset in pixels from the alignment edge',
    },
  },
  args: {
    side: 'bottom',
    align: 'center',
    sideOffset: 4,
    alignOffset: 0,
  },
  render: (args) => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent
        side={args.side}
        align={args.align}
        sideOffset={args.sideOffset}
        alignOffset={args.alignOffset}
      >
        <PopoverHeader>
          <PopoverTitle>Popover Title</PopoverTitle>
          <PopoverDescription>
            This popover can be positioned using the controls.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Popover>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the popover.
 */
export const Default: Story = {}

/**
 * Popover positioned to the top.
 */
export const Top: Story = {
  args: {
    side: 'top',
  },
}

/**
 * Popover positioned to the left.
 */
export const Left: Story = {
  args: {
    side: 'left',
  },
}

/**
 * Popover positioned to the right.
 */
export const Right: Story = {
  args: {
    side: 'right',
  },
}

/**
 * Popover with start alignment.
 */
export const AlignStart: Story = {
  args: {
    align: 'start',
  },
}

/**
 * Popover with end alignment.
 */
export const AlignEnd: Story = {
  args: {
    align: 'end',
  },
}

export const ShouldOpenClose: Story = {
  name: 'when clicking the trigger, should open and close the popover',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body)

    await step('click the trigger to open the popover', async () => {
      await userEvent.click(await canvasBody.findByRole('button', { name: /open/i }))
      expect(await canvasBody.findByRole('dialog')).toBeInTheDocument()
    })

    await step('click the trigger to close the popover', async () => {
      await userEvent.click(await canvasBody.findByRole('button', { name: /open/i }))
      await waitFor(() => {
        expect(canvasBody.queryByRole('dialog')).not.toBeInTheDocument()
      })
    })
  },
}
