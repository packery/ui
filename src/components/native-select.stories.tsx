import type { Meta, StoryObj } from '@storybook/react'

import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from './native-select'

const meta = {
  title: 'Components/NativeSelect',
  component: NativeSelect,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['default', 'sm'],
      description: 'The size of the select',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the select is disabled',
    },
  },
  args: {
    size: 'default',
    disabled: false,
  },
} satisfies Meta<typeof NativeSelect>

export default meta
type Story = StoryObj<typeof meta>

/**
 * The default native select component.
 */
export const Default: Story = {
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOption value="">Select a fruit...</NativeSelectOption>
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
      <NativeSelectOption value="grapes">Grapes</NativeSelectOption>
      <NativeSelectOption value="pineapple">Pineapple</NativeSelectOption>
    </NativeSelect>
  ),
}

/**
 * Small sized select.
 */
export const Small: Story = {
  args: {
    size: 'sm',
  },
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOption value="">Small select...</NativeSelectOption>
      <NativeSelectOption value="1">Option 1</NativeSelectOption>
      <NativeSelectOption value="2">Option 2</NativeSelectOption>
      <NativeSelectOption value="3">Option 3</NativeSelectOption>
    </NativeSelect>
  ),
}

/**
 * Disabled select state.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOption value="">Disabled select...</NativeSelectOption>
      <NativeSelectOption value="1">Option 1</NativeSelectOption>
      <NativeSelectOption value="2">Option 2</NativeSelectOption>
    </NativeSelect>
  ),
}

/**
 * Select with option groups.
 */
export const WithGroups: Story = {
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOption value="">Select a team...</NativeSelectOption>
      <NativeSelectOptGroup label="Engineering">
        <NativeSelectOption value="frontend">Frontend</NativeSelectOption>
        <NativeSelectOption value="backend">Backend</NativeSelectOption>
        <NativeSelectOption value="devops">DevOps</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Design">
        <NativeSelectOption value="ui">UI Design</NativeSelectOption>
        <NativeSelectOption value="ux">UX Design</NativeSelectOption>
        <NativeSelectOption value="brand">Brand Design</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Management">
        <NativeSelectOption value="product">Product</NativeSelectOption>
        <NativeSelectOption value="project">Project</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
}

/**
 * Select with a pre-selected value.
 */
export const WithValue: Story = {
  render: (args) => (
    <NativeSelect {...args} defaultValue="typescript">
      <NativeSelectOption value="">Select a language...</NativeSelectOption>
      <NativeSelectOption value="javascript">JavaScript</NativeSelectOption>
      <NativeSelectOption value="typescript">TypeScript</NativeSelectOption>
      <NativeSelectOption value="python">Python</NativeSelectOption>
      <NativeSelectOption value="java">Java</NativeSelectOption>
      <NativeSelectOption value="go">Go</NativeSelectOption>
      <NativeSelectOption value="rust">Rust</NativeSelectOption>
    </NativeSelect>
  ),
}
