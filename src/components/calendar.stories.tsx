import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
import { Calendar } from './calendar'

const meta = {
  title: 'Components/Calendar',
  component: Calendar,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    captionLayout: {
      control: 'select',
      options: ['label', 'dropdown', 'dropdown-months', 'dropdown-years'],
      description: 'How the month/year caption is rendered',
    },
    showOutsideDays: { control: 'boolean' },
    buttonVariant: {
      control: 'select',
      options: ['ghost', 'outline', 'secondary'],
    },
    className: { table: { disable: true } },
    classNames: { table: { disable: true } },
    components: { table: { disable: true } },
    formatters: { table: { disable: true } },
    locale: { table: { disable: true } },
  },
} satisfies Meta<typeof Calendar>

export default meta
type Story = StoryObj<typeof meta>

/** Single date selection — the most common use case. */
export const Default: Story = {}

/** Pre-selected date to show the highlighted state. */
export const WithSelected: Story = {
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date(2025, 3, 15))
    return <Calendar mode="single" selected={date} onSelect={setDate} />
  },
}

/** Date range selection — useful for booking flows. */
export const RangeSelection: Story = {
  render: () => {
    const [range, setRange] = React.useState<{ from?: Date; to?: Date }>({
      from: new Date(2025, 3, 10),
      to: new Date(2025, 3, 18),
    })
    return (
      <Calendar
        mode="range"
        selected={range as any}
        onSelect={setRange as any}
        numberOfMonths={2}
      />
    )
  },
}

/** Multiple months displayed side by side. */
export const MultipleMonths: Story = {
  render: () => <Calendar mode="single" numberOfMonths={2} />,
}

/** Dropdown caption layout for quick month/year navigation. */
export const DropdownCaption: Story = {
  args: {
    captionLayout: 'dropdown',
    fromYear: 2020,
    toYear: 2030,
  },
}

/** Disabled specific dates — e.g., weekends or past dates. */
export const WithDisabledDates: Story = {
  render: () => (
    <Calendar mode="single" disabled={(date) => date.getDay() === 0 || date.getDay() === 6} />
  ),
}
