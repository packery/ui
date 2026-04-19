import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Check, ChevronsUpDown } from 'lucide-react'

import { Button } from './button'
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  useComboboxAnchor,
} from './combobox'

const meta = {
  title: 'Components/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'Whether the combobox is disabled',
    },
  },
  args: {
    disabled: false,
  },
} satisfies Meta<typeof Combobox>

export default meta
type Story = StoryObj<typeof meta>

const languages = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'csharp', label: 'C#' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
  { value: 'swift', label: 'Swift' },
]

/**
 * A basic combobox for selecting a single option.
 */
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('')
    const handleValueChange = (val: unknown) => setValue(val as string)
    return (
      <Combobox {...args} value={value} onValueChange={handleValueChange}>
        <ComboboxInput placeholder="Select language..." />
        <ComboboxContent>
          <ComboboxList>
            {languages.map((language) => (
              <ComboboxItem key={language.value} value={language.value}>
                {language.label}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  },
}

/**
 * Combobox with option groups.
 */
export const WithGroups: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('')
    const handleValueChange = (val: unknown) => setValue(val as string)
    return (
      <Combobox {...args} value={value} onValueChange={handleValueChange}>
        <ComboboxInput placeholder="Select framework..." />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxGroup>
              <ComboboxLabel>Frontend</ComboboxLabel>
              <ComboboxItem value="react">React</ComboboxItem>
              <ComboboxItem value="vue">Vue</ComboboxItem>
              <ComboboxItem value="angular">Angular</ComboboxItem>
              <ComboboxItem value="svelte">Svelte</ComboboxItem>
            </ComboboxGroup>
            <ComboboxSeparator />
            <ComboboxGroup>
              <ComboboxLabel>Backend</ComboboxLabel>
              <ComboboxItem value="express">Express</ComboboxItem>
              <ComboboxItem value="fastify">Fastify</ComboboxItem>
              <ComboboxItem value="nestjs">NestJS</ComboboxItem>
              <ComboboxItem value="django">Django</ComboboxItem>
            </ComboboxGroup>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  },
}

/**
 * Combobox with search/filter functionality and empty state.
 */
export const WithSearch: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('')
    const [search, setSearch] = useState('')
    const handleValueChange = (val: unknown) => setValue(val as string)

    const filteredLanguages = languages.filter((lang) =>
      lang.label.toLowerCase().includes(search.toLowerCase()),
    )

    return (
      <Combobox {...args} value={value} onValueChange={handleValueChange}>
        <ComboboxInput
          placeholder="Search languages..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          showClear
        />
        <ComboboxContent>
          <ComboboxList>
            {filteredLanguages.length > 0 ? (
              filteredLanguages.map((language) => (
                <ComboboxItem key={language.value} value={language.value}>
                  {language.label}
                </ComboboxItem>
              ))
            ) : (
              <ComboboxEmpty>No language found.</ComboboxEmpty>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  },
}

/**
 * Combobox with multiple selection using chips.
 */
export const MultiSelect: Story = {
  render: (args) => {
    const [values, setValues] = useState<string[]>(['javascript', 'typescript'])
    const anchorRef = useComboboxAnchor()
    const handleValueChange = (val: unknown) => setValues(val as string[])

    return (
      <Combobox {...args} value={values} onValueChange={handleValueChange}>
        <ComboboxChips ref={anchorRef}>
          {values.map((value) => {
            const language = languages.find((l) => l.value === value)
            return <ComboboxChip key={value}>{language?.label}</ComboboxChip>
          })}
          <ComboboxChipsInput placeholder="Add languages..." />
        </ComboboxChips>
        <ComboboxContent anchor={anchorRef.current}>
          <ComboboxList>
            {languages.map((language) => (
              <ComboboxItem key={language.value} value={language.value}>
                {language.label}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  },
}

/**
 * Disabled combobox state.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => (
    <Combobox {...args}>
      <ComboboxInput placeholder="Disabled combobox..." />
      <ComboboxContent>
        <ComboboxList>
          {languages.map((language) => (
            <ComboboxItem key={language.value} value={language.value}>
              {language.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

/**
 * Combobox used with a button trigger.
 */
export const WithButtonTrigger: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('')
    const selectedLabel = languages.find((l) => l.value === value)?.label
    const handleValueChange = (val: unknown) => setValue(val as string)

    return (
      <Combobox {...args} value={value} onValueChange={handleValueChange}>
        <Button variant="outline" className="w-[200px] justify-between">
          {selectedLabel || 'Select language...'}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
        <ComboboxContent>
          <ComboboxList>
            {languages.map((language) => (
              <ComboboxItem key={language.value} value={language.value}>
                <Check
                  className={`mr-2 h-4 w-4 ${
                    value === language.value ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                {language.label}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  },
}
