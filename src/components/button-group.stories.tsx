import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { Bell, Download, Settings, Share2 } from 'lucide-react'
import { Button } from './button'
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from './button-group'

const onShareClick = fn()
const onNotifyClick = fn()
const onExportClick = fn()

const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ['horizontal', 'vertical'],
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
    className: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    orientation: 'horizontal',
  },
} satisfies Meta<typeof ButtonGroup>

export default meta
type Story = StoryObj<typeof meta>

/** Basic grouped actions with shared orientation controls. */
export const Default: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Previous</Button>
      <Button variant="outline">Next</Button>
      <Button>Save</Button>
    </ButtonGroup>
  ),
}

/** Vertical grouping for compact side panels or stacked action menus. */
export const Vertical: Story = {
  args: {
    orientation: 'vertical',
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Move up</Button>
      <Button variant="outline">Move down</Button>
      <Button variant="destructive">Delete</Button>
    </ButtonGroup>
  ),
}

/** Realistic toolbar combining label text, separators, and actionable controls. */
export const ProjectActionsToolbar: Story = {
  parameters: {
    layout: 'padded',
  },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <ButtonGroupText>
        <Settings className="size-4" />
        Project
      </ButtonGroupText>

      <ButtonGroup {...args}>
        <Button variant="outline" onClick={onShareClick}>
          <Share2 className="size-4" />
          Share
        </Button>
        <ButtonGroupSeparator />
        <Button variant="outline" onClick={onNotifyClick}>
          <Bell className="size-4" />
          Notify
        </Button>
        <Button onClick={onExportClick}>
          <Download className="size-4" />
          Export
        </Button>
      </ButtonGroup>
    </div>
  ),
}
