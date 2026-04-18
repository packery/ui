import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { FolderSearch, Plus, Upload } from 'lucide-react'

import { Button } from './button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from './empty'

const onCreateProject = fn()
const onImportTemplate = fn()

const meta = {
  title: 'Components/Empty',
  component: Empty,
  parameters: {
    layout: 'centered',
    controls: {
      include: ['className'],
    },
  },
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional classes applied to the empty-state container.',
    },
    children: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    className: 'min-h-[360px] w-[520px]',
  },
} satisfies Meta<typeof Empty>

export default meta

type Story = StoryObj<typeof meta>

/**
 * Default simple informational empty state suitable for static placeholders.
 */
export const Default: Story = {
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderSearch />
        </EmptyMedia>
        <EmptyTitle>No results found</EmptyTitle>
        <EmptyDescription>
          Try adjusting your filters or search terms to find matching items.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
}

/**
 * A realistic dashboard empty state combining media, guidance, and primary/secondary actions.
 */
export const ProjectDashboard: Story = {
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderSearch />
        </EmptyMedia>
        <EmptyTitle>Your workspace is empty</EmptyTitle>
        <EmptyDescription>
          Start by creating your first project, or import an existing template to get to value
          quickly.
        </EmptyDescription>
      </EmptyHeader>

      <EmptyContent>
        <Button onClick={onCreateProject}>
          <Plus className="mr-2 size-4" />
          Create project
        </Button>
        <Button variant="outline" onClick={onImportTemplate}>
          <Upload className="mr-2 size-4" />
          Import template
        </Button>
      </EmptyContent>
    </Empty>
  ),
}
