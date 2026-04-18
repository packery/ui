import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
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
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape', 'Honeydew']

/** Basic combobox with a list of options. */
export const Default: Story = {
  render: () => (
    <Combobox>
      <ComboboxInput placeholder="Search fruit…" className="w-56" />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No results found.</ComboboxEmpty>
          {fruits.map((fruit) => (
            <ComboboxItem key={fruit} value={fruit}>
              {fruit}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

/** With a clear button to reset the selection. */
export const WithClear: Story = {
  render: () => (
    <Combobox defaultValue="Apple">
      <ComboboxInput placeholder="Search fruit…" className="w-56" showClear />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No results found.</ComboboxEmpty>
          {fruits.map((fruit) => (
            <ComboboxItem key={fruit} value={fruit}>
              {fruit}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

/** Grouped options with labels and a separator. */
export const WithGroups: Story = {
  render: () => (
    <Combobox>
      <ComboboxInput placeholder="Search…" className="w-56" />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No results found.</ComboboxEmpty>
          <ComboboxGroup>
            <ComboboxLabel>Fruits</ComboboxLabel>
            {['Apple', 'Banana', 'Cherry'].map((item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            ))}
          </ComboboxGroup>
          <ComboboxSeparator />
          <ComboboxGroup>
            <ComboboxLabel>Vegetables</ComboboxLabel>
            {['Carrot', 'Broccoli', 'Spinach'].map((item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            ))}
          </ComboboxGroup>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

/** Multi-select with chips — useful for tag/filter inputs. */
export const MultipleWithChips: Story = {
  render: () => {
    const anchorRef = useComboboxAnchor()
    return (
      <Combobox multiple>
        <ComboboxChips ref={anchorRef} className="w-72">
          <ComboboxChipsInput placeholder="Add fruit…" />
        </ComboboxChips>
        <ComboboxContent anchor={anchorRef}>
          <ComboboxList>
            <ComboboxEmpty>No results found.</ComboboxEmpty>
            {fruits.map((fruit) => (
              <ComboboxItem key={fruit} value={fruit}>
                {fruit}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  },
}

/** Pre-selected chips to show the multi-select state. */
export const MultipleWithPreselected: Story = {
  render: () => {
    const anchorRef = useComboboxAnchor()
    return (
      <Combobox multiple defaultValue={['Apple', 'Cherry']}>
        <ComboboxChips ref={anchorRef} className="w-72">
          <ComboboxChip value="Apple">Apple</ComboboxChip>
          <ComboboxChip value="Cherry">Cherry</ComboboxChip>
          <ComboboxChipsInput placeholder="Add more…" />
        </ComboboxChips>
        <ComboboxContent anchor={anchorRef}>
          <ComboboxList>
            <ComboboxEmpty>No results found.</ComboboxEmpty>
            {fruits.map((fruit) => (
              <ComboboxItem key={fruit} value={fruit}>
                {fruit}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  },
}
