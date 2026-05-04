import type { Meta, StoryObj } from '@storybook/react'
import {
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  AlignLeftIcon,
  AlignCenterIcon,
  AlignRightIcon,
  UndoIcon,
  RedoIcon,
} from 'lucide-react'

import { Toolbar, ToolbarGroup, ToolbarSeparator, ToolbarSpacer } from '#/components/toolbar'
import { Toggle } from '#/components/toggle'
import { Button } from '#/components/button'

const meta: Meta<typeof Toolbar> = {
  title: 'Components/Toolbar',
  component: Toolbar,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Toolbar>

export const Default: Story = {
  render: () => (
    <Toolbar className="w-[600px]">
      <ToolbarGroup>
        <Toggle size="sm" aria-label="Bold">
          <BoldIcon />
        </Toggle>
        <Toggle size="sm" aria-label="Italic">
          <ItalicIcon />
        </Toggle>
        <Toggle size="sm" aria-label="Underline">
          <UnderlineIcon />
        </Toggle>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <Toggle size="sm" aria-label="Align left">
          <AlignLeftIcon />
        </Toggle>
        <Toggle size="sm" aria-label="Align center">
          <AlignCenterIcon />
        </Toggle>
        <Toggle size="sm" aria-label="Align right">
          <AlignRightIcon />
        </Toggle>
      </ToolbarGroup>
      <ToolbarSpacer />
      <ToolbarGroup>
        <Button size="sm" variant="ghost">
          <UndoIcon />
        </Button>
        <Button size="sm" variant="ghost">
          <RedoIcon />
        </Button>
      </ToolbarGroup>
    </Toolbar>
  ),
}

export const Compact: Story = {
  render: () => (
    <Toolbar variant="compact" className="w-[400px]">
      <ToolbarGroup>
        <Toggle size="sm" aria-label="Bold">
          <BoldIcon />
        </Toggle>
        <Toggle size="sm" aria-label="Italic">
          <ItalicIcon />
        </Toggle>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <Button size="sm" variant="ghost">
          <UndoIcon />
        </Button>
      </ToolbarGroup>
    </Toolbar>
  ),
}

export const SingleGroup: Story = {
  render: () => (
    <Toolbar className="w-fit">
      <ToolbarGroup>
        <Button size="sm" variant="ghost">
          Copy
        </Button>
        <Button size="sm" variant="ghost">
          Paste
        </Button>
        <Button size="sm" variant="ghost">
          Delete
        </Button>
      </ToolbarGroup>
    </Toolbar>
  ),
}
