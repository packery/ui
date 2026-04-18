import type { Meta, StoryObj } from '@storybook/react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from './chart'

const meta = {
  title: 'Components/Chart',
  component: ChartContainer,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    config: { table: { disable: true } },
    children: { table: { disable: true } },
  },
} satisfies Meta<typeof ChartContainer>

export default meta
type Story = StoryObj<typeof meta>

const barData = [
  { month: 'Jan', desktop: 186, mobile: 80 },
  { month: 'Feb', desktop: 305, mobile: 200 },
  { month: 'Mar', desktop: 237, mobile: 120 },
  { month: 'Apr', desktop: 73, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'Jun', desktop: 214, mobile: 140 },
]

const barConfig: ChartConfig = {
  desktop: { label: 'Desktop', color: 'hsl(var(--chart-1))' },
  mobile: { label: 'Mobile', color: 'hsl(var(--chart-2))' },
}

/** Bar chart comparing two data series with tooltip and legend. */
export const BarChartStory: Story = {
  name: 'Bar Chart',
  args: { config: barConfig },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-96">
      <BarChart data={barData}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
}

const lineData = [
  { month: 'Jan', revenue: 4000 },
  { month: 'Feb', revenue: 3000 },
  { month: 'Mar', revenue: 5000 },
  { month: 'Apr', revenue: 4800 },
  { month: 'May', revenue: 7000 },
  { month: 'Jun', revenue: 6500 },
]

const lineConfig: ChartConfig = {
  revenue: { label: 'Revenue', color: 'hsl(var(--chart-1))' },
}

/** Line chart for trend data with tooltip. */
export const LineChartStory: Story = {
  name: 'Line Chart',
  args: { config: lineConfig },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-96">
      <LineChart data={lineData}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke="var(--color-revenue)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  ),
}

const pieData = [
  { name: 'Chrome', value: 400 },
  { name: 'Firefox', value: 300 },
  { name: 'Safari', value: 200 },
  { name: 'Edge', value: 100 },
]

const pieConfig: ChartConfig = {
  Chrome: { label: 'Chrome', color: 'hsl(var(--chart-1))' },
  Firefox: { label: 'Firefox', color: 'hsl(var(--chart-2))' },
  Safari: { label: 'Safari', color: 'hsl(var(--chart-3))' },
  Edge: { label: 'Edge', color: 'hsl(var(--chart-4))' },
}

/** Pie chart for part-to-whole relationships. */
export const PieChartStory: Story = {
  name: 'Pie Chart',
  args: { config: pieConfig },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-64">
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Pie
          data={pieData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          fill="var(--color-Chrome)"
        />
        <ChartLegend content={<ChartLegendContent nameKey="name" />} />
      </PieChart>
    </ChartContainer>
  ),
}

/** Tooltip with line indicator style. */
export const LineIndicatorTooltip: Story = {
  name: 'Line Indicator Tooltip',
  args: { config: barConfig },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-96">
      <BarChart data={barData}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
}
