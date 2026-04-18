# Storybook Pattern Reference Guide

Quick reference for implementing stories using established patterns.

---

## Pattern 1: Simple Args-Only (SIMPLE) ⭐

**Use for**: badge, spinner, progress, checkbox, switch, slider, skeleton, avatar, aspect-ratio, direction, empty, item, native-select

**Time**: 5-10 min per component

**Template**:
```typescript
import type { Meta, StoryObj } from '@storybook/react'
import { ComponentName } from './component-name'

const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive'],
    },
    disabled: { control: 'boolean' },
    // ... other props
  },
  args: { variant: 'default', disabled: false },
} satisfies Meta<typeof ComponentName>

export default meta
type Story = StoryObj<typeof meta>

/** Default state. */
export const Default: Story = {}

/** Secondary variant. */
export const Secondary: Story = {
  args: { variant: 'secondary' },
}

/** Disabled state. */
export const Disabled: Story = {
  args: { disabled: true },
}
```

**Key points**:
- No render functions needed
- Each story is just args override
- Use JSDoc comments for each story
- Include disabled state if applicable

---

## Pattern 2: Render with Composition (MEDIUM) ⭐⭐

**Use for**: radio-group, field, input-group, toggle-group, label (with composition)

**Time**: 15-25 min per component

**Template**:
```typescript
import type { Meta, StoryObj } from '@storybook/react'
import { ComponentName, ComponentPart } from './component-name'
import { Label } from './label'

const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    // control props
  },
  args: { /* defaults */ },
} satisfies Meta<typeof ComponentName>

export default meta
type Story = StoryObj<typeof meta>

/** Default layout. */
export const Default: Story = {
  render: (args) => (
    <ComponentName {...args}>
      <ComponentPart id="item-1" />
      <Label htmlFor="item-1">Option 1</Label>
      
      <ComponentPart id="item-2" />
      <Label htmlFor="item-2">Option 2</Label>
    </ComponentName>
  ),
}

/** Horizontal layout. */
export const Horizontal: Story = {
  render: (args) => (
    <ComponentName {...args} className="flex gap-4">
      <ComponentPart id="h-item-1" />
      <Label htmlFor="h-item-1">Option 1</Label>
      
      <ComponentPart id="h-item-2" />
      <Label htmlFor="h-item-2">Option 2</Label>
    </ComponentName>
  ),
}

/** Disabled state. */
export const Disabled: Story = {
  render: (args) => (
    <ComponentName {...args} disabled>
      <ComponentPart id="d-item-1" />
      <Label htmlFor="d-item-1">Option 1</Label>
    </ComponentName>
  ),
}
```

**Key points**:
- Use render() function to show composition
- Show real-world usage with Label
- Include layout variations (vertical, horizontal)
- Spread args to allow Storybook controls

---

## Pattern 3: Multi-Part Composites (COMPLEX) ⭐⭐⭐

**Use for**: accordion, tabs, collapsible, breadcrumb, pagination, navigation-menu, card, carousel, table

**Time**: 25-50 min per component

**Template**:
```typescript
import type { Meta, StoryObj } from '@storybook/react'
import {
  ComponentName,
  ComponentItem,
  ComponentTrigger,
  ComponentContent,
} from './component-name'

const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'variant1'],
    },
  },
  args: { variant: 'default', className: 'w-96' },
} satisfies Meta<typeof ComponentName>

export default meta
type Story = StoryObj<typeof meta>

/** Default variant. */
export const Default: Story = {
  render: (args) => (
    <ComponentName {...args}>
      <ComponentItem value="item-1">
        <ComponentTrigger>First Item</ComponentTrigger>
        <ComponentContent>Content for first item.</ComponentContent>
      </ComponentItem>
      <ComponentItem value="item-2">
        <ComponentTrigger>Second Item</ComponentTrigger>
        <ComponentContent>Content for second item.</ComponentContent>
      </ComponentItem>
      <ComponentItem value="item-3">
        <ComponentTrigger>Third Item</ComponentTrigger>
        <ComponentContent>Content for third item.</ComponentContent>
      </ComponentItem>
    </ComponentName>
  ),
}

/** Variant style. */
export const Variant1: Story = {
  render: (args) => (
    <ComponentName {...args} variant="variant1">
      <ComponentItem value="item-1">
        <ComponentTrigger>First Item</ComponentTrigger>
        <ComponentContent>Content for first item.</ComponentContent>
      </ComponentItem>
      <ComponentItem value="item-2">
        <ComponentTrigger>Second Item</ComponentTrigger>
        <ComponentContent>Content for second item.</ComponentContent>
      </ComponentItem>
    </ComponentName>
  ),
}
```

**Key points**:
- Use render() for full component structure
- Show multiple child items
- Include variant examples
- Keep content simple and focused

---

## Pattern 4: Trigger + Content (COMPLEX) ⭐⭐⭐

**Use for**: popover, tooltip, hover-card, dropdown-menu, context-menu, sheet, dialog, alert-dialog

**Time**: 25-40 min per component

**Template**:
```typescript
import type { Meta, StoryObj } from '@storybook/react'
import {
  ComponentName,
  ComponentTrigger,
  ComponentContent,
  ComponentHeader,
  ComponentTitle,
  ComponentDescription,
} from './component-name'
import { Button } from './button'

const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  // Add decorator if component needs Provider
  decorators: [
    (Story) => (
      <Provider>
        <Story />
      </Provider>
    ),
  ],
} satisfies Meta<typeof ComponentName>

export default meta
type Story = StoryObj<typeof meta>

/** Default state. */
export const Default: Story = {
  render: () => (
    <ComponentName>
      <ComponentTrigger asChild>
        <Button variant="outline">Open</Button>
      </ComponentTrigger>
      <ComponentContent className="w-80">
        <ComponentHeader>
          <ComponentTitle>Title</ComponentTitle>
          <ComponentDescription>Description</ComponentDescription>
        </ComponentHeader>
        <div className="grid gap-4 pt-4">
          {/* content */}
        </div>
      </ComponentContent>
    </ComponentName>
  ),
}

/** Simple variant. */
export const Simple: Story = {
  render: () => (
    <ComponentName>
      <ComponentTrigger asChild>
        <Button variant="outline">Info</Button>
      </ComponentTrigger>
      <ComponentContent>
        <p className="text-sm">Simple content without header.</p>
      </ComponentContent>
    </ComponentName>
  ),
}

/** Multiple examples. */
export const Sides: Story = {
  render: () => (
    <div className="flex gap-4">
      <ComponentName>
        <ComponentTrigger asChild>
          <Button variant="outline" size="sm">Top</Button>
        </ComponentTrigger>
        <ComponentContent side="top">Top content</ComponentContent>
      </ComponentName>
      <ComponentName>
        <ComponentTrigger asChild>
          <Button variant="outline" size="sm">Right</Button>
        </ComponentTrigger>
        <ComponentContent side="right">Right content</ComponentContent>
      </ComponentName>
    </div>
  ),
}
```

**Key points**:
- Use render() to show trigger + content
- Use `asChild` on trigger to wrap Button
- Include decorator if component needs Provider
- Show multiple examples for positioning/variants

---

## Pattern 5: Decorator for Provider (COMPLEX) ⭐⭐⭐

**Use for**: tooltip, sonner, and other components needing context providers

**Template**:
```typescript
import type { Meta, StoryObj } from '@storybook/react'
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from './tooltip'
import { Button } from './button'

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

/** Default tooltip. */
export const Default: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover me</Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>This is a tooltip</p>
      </TooltipContent>
    </Tooltip>
  ),
}
```

**Key points**:
- Add decorators array to meta
- Wrap Story in Provider component
- Provider wraps all stories automatically
- No need to repeat provider in each story

---

## Pattern 6: Buttons & Toggles (MEDIUM-COMPLEX) ⭐⭐

**Use for**: button, toggle, button-group

**Time**: 20-30 min per component

**Template**:
```typescript
import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { Button } from './button'
import { Mail, Loader2 } from 'lucide-react'

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'],
    },
    size: {
      control: 'select',
      options: ['default', 'xs', 'sm', 'lg', 'icon'],
      if: { arg: 'variant', neq: 'link' },
    },
    disabled: { control: 'boolean' },
  },
  args: { onClick: fn(), variant: 'default', size: 'default', children: 'Button' },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** Default button. */
export const Default: Story = {}

/** Outline variant. */
export const Outline: Story = {
  args: { variant: 'outline' },
}

/** With icon. */
export const WithIcon: Story = {
  render: (args) => (
    <Button {...args}>
      <Mail className="mr-2 h-4 w-4" /> Login with Email
    </Button>
  ),
  args: { variant: 'secondary' },
}

/** Loading state. */
export const Loading: Story = {
  render: (args) => (
    <Button {...args}>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Loading
    </Button>
  ),
  args: { disabled: true },
}

/** Disabled state. */
export const Disabled: Story = {
  args: { disabled: true },
}
```

**Key points**:
- Use fn() for onClick to spy on actions
- Include variant matrix
- Show icon examples with render()
- Use conditional argTypes for size (if variant != link)
- Spread args from other stories when possible

---

## Quick Checklist

For each new story file:

- [ ] Import Meta, StoryObj from @storybook/react
- [ ] Import component and any dependencies
- [ ] Create meta object with title, component, parameters, tags
- [ ] Set argTypes for all controllable props
- [ ] Set default args
- [ ] Export default meta
- [ ] Define Story type
- [ ] Create Default story
- [ ] Create variant/state stories
- [ ] Add JSDoc comments to each story
- [ ] Include disabled state (if applicable)
- [ ] Include composition examples (if applicable)
- [ ] Test in Storybook UI
- [ ] Verify autodocs generation

---

## Common argTypes

```typescript
// Boolean
disabled: { control: 'boolean' }

// Select
variant: {
  control: 'select',
  options: ['default', 'secondary', 'destructive'],
}

// Text
placeholder: { control: 'text' }
children: { control: 'text' }

// Number
value: { control: 'number' }
min: { control: 'number' }
max: { control: 'number' }

// Range
value: { control: { type: 'range', min: 0, max: 100 } }

// Conditional
size: {
  control: 'select',
  options: ['sm', 'default', 'lg'],
  if: { arg: 'variant', neq: 'link' },
}

// Disable in UI
asChild: { table: { disable: true } }
```

---

## Common Patterns in Existing Stories

**Spreading args**:
```typescript
export const WithIcon: Story = {
  args: { ...Secondary.args },
}
```

**Width constraint**:
```typescript
args: { className: 'w-64' }
```

**Icon imports**:
```typescript
import { Mail, Loader2, BoldIcon } from 'lucide-react'
```

**Composition with Label**:
```typescript
import { Label } from './label'

render: () => (
  <div className="flex items-center gap-2">
    <Component id="item" />
    <Label htmlFor="item">Label text</Label>
  </div>
)
```

**Multiple examples in one story**:
```typescript
render: () => (
  <div className="flex gap-4">
    <Example1 />
    <Example2 />
    <Example3 />
  </div>
)
```

