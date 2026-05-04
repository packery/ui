# Packery UI Roadmap — Implementation Plan

**Goal:** Expand `@packery/ui` from one domain (AI elements) to four domains, add 4 missing universal components, harden the codebase (44-issue audit fixes), and set up CI.

**Architecture:** Two-tier — `components/` (universal primitives, `function` keyword, single export block) and `elements/<domain>/` (domain patterns, `export const` arrows, compound families with context). All new files follow CODE_STYLE.md patterns exactly. All new public files added to `package.json` exports.

**Design:** [thoughts/shared/designs/2026-05-04-packery-ui-roadmap-design.md](../designs/2026-05-04-packery-ui-roadmap-design.md)

---

## Dependency Graph

```
Batch 1 — Phase 1 Components (parallel, 4 implementers):
  1.1 (stepper)       ─┐
  1.2 (rating)         ├── independent ── no deps on each other
  1.3 (navigation-bar)  │
  1.4 (toolbar)        ─┘
  1.5 (package.json exports) — depends on 1.1-1.4 completing (needs file paths)

Batch 2 — Phase 5 Hardening (parallel, 5 implementers):
  2.1 (package.json deps + exports)  ─┐
  2.2 (ci.yml)                        │
  2.3 (components.json fix)           ├── all independent
  2.4 (table.tsx fix)                 │
  2.5 (navigation-menu.tsx fix)       │
  2.6 (model-selector.tsx fix)       ─┘

Batch 3 — Phase 2-4 High-Level (serial planning, 1 implementer):
  3.1 (ecommerce element outlines) — depends on Batch 1
  3.2 (saas element outlines)      — depends on Batch 1
  3.3 (example outlines)           — depends on Batch 3.1, 3.2

Batch 4 — Phase 6 AI Polish (parallel, N implementers):
  4.1 through 4.18 (data-slot on AI elements) — depends on Batch 2
```

---

## Batch 1: Phase 1 — Missing Universal Components (parallel — 4 implementers)

All four components are independent. Each creates ONE component file + ONE story file.

### Task 1.1: Stepper Component

**File:** `src/components/stepper.tsx`
**Test/Story:** `src/stories/ui/stepper.stories.tsx`
**Depends:** none

#### Implementation: `src/components/stepper.tsx`

```tsx
'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'

import { cn } from '#/lib/utils'
import { CheckIcon } from 'lucide-react'

const stepperVariants = cva('flex w-full', {
  variants: {
    orientation: {
      horizontal: 'flex-row items-start gap-0',
      vertical: 'flex-col items-start gap-0',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})

const stepperItemVariants = cva(
  'group/stepper-item flex flex-1 flex-col data-orientation-horizontal:items-center',
  {
    variants: {
      orientation: {
        horizontal: '',
        vertical: 'flex-row gap-4',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  },
)

const stepperIndicatorVariants = cva(
  'relative z-10 flex items-center justify-center rounded-full border-2 font-medium text-sm transition-colors',
  {
    variants: {
      state: {
        completed: 'border-primary bg-primary text-primary-foreground',
        current: 'border-primary bg-background text-primary',
        upcoming: 'border-muted-foreground/25 bg-background text-muted-foreground',
      },
      size: {
        default: 'size-8',
        sm: 'size-7 text-xs',
        lg: 'size-10 text-base',
      },
    },
    defaultVariants: {
      state: 'upcoming',
      size: 'default',
    },
  },
)

const stepperConnectorVariants = cva('transition-colors', {
  variants: {
    orientation: {
      horizontal:
        'absolute top-1/2 left-[calc(50%+0.5rem)] right-[calc(-50%+0.5rem)] h-0.5 -translate-y-1/2',
      vertical:
        'absolute top-[calc(0%+1rem)] bottom-[calc(0%+1rem)] left-1/2 w-0.5 -translate-x-1/2',
    },
    state: {
      completed: 'bg-primary',
      upcoming: 'bg-muted-foreground/25',
    },
  },
  defaultVariants: {
    state: 'upcoming',
  },
})

interface StepperContextValue {
  activeStep: number
  orientation: 'horizontal' | 'vertical'
  size: 'default' | 'sm' | 'lg'
}

const StepperContext = React.createContext<StepperContextValue | null>(null)

const useStepper = () => {
  const context = React.useContext(StepperContext)
  if (!context) {
    throw new Error('Stepper sub-components must be used within <Stepper>')
  }
  return context
}

function Stepper({
  className,
  activeStep = 0,
  orientation = 'horizontal',
  size = 'default',
  children,
  ...props
}: React.ComponentProps<'div'> &
  VariantProps<typeof stepperVariants> & {
    activeStep?: number
    size?: 'default' | 'sm' | 'lg'
  }) {
  const contextValue = React.useMemo<StepperContextValue>(
    () => ({ activeStep, orientation: orientation ?? 'horizontal', size: size ?? 'default' }),
    [activeStep, orientation, size],
  )

  return (
    <StepperContext.Provider value={contextValue}>
      <nav
        data-slot="stepper"
        data-orientation={orientation}
        aria-label="Progress"
        className={cn(stepperVariants({ orientation }), className)}
        {...props}
      >
        {React.Children.map(children, (child, index) => {
          if (!React.isValidElement(child)) return child
          return React.cloneElement(child as React.ReactElement<{ index: number }>, { index })
        })}
      </nav>
    </StepperContext.Provider>
  )
}

function StepperItem({
  className,
  index,
  children,
  ...props
}: React.ComponentProps<'div'> &
  VariantProps<typeof stepperItemVariants> & {
    index?: number
  }) {
  const { activeStep, orientation } = useStepper()
  const step = index ?? 0
  const state: 'completed' | 'current' | 'upcoming' =
    step < activeStep ? 'completed' : step === activeStep ? 'current' : 'upcoming'

  return (
    <div
      data-slot="stepper-item"
      data-state={state}
      data-orientation={orientation}
      className={cn(stepperItemVariants({ orientation }), 'relative', className)}
      {...props}
    >
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child
        return React.cloneElement(child as React.ReactElement<{ state: string }>, { state })
      })}
    </div>
  )
}

function StepperIndicator({
  className,
  state,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<'div'> &
  VariantProps<typeof stepperIndicatorVariants> & {
    asChild?: boolean
    state?: 'completed' | 'current' | 'upcoming'
  }) {
  const { size } = useStepper()
  const resolvedState = state ?? 'upcoming'
  const Comp = asChild ? Slot.Root : 'div'

  return (
    <Comp
      data-slot="stepper-indicator"
      data-state={resolvedState}
      className={cn(stepperIndicatorVariants({ state: resolvedState, size }), className)}
      {...props}
    >
      {resolvedState === 'completed' ? <CheckIcon className="size-4" /> : children}
    </Comp>
  )
}

function StepperConnector({
  className,
  state,
  ...props
}: React.ComponentProps<'div'> &
  VariantProps<typeof stepperConnectorVariants> & {
    state?: 'completed' | 'upcoming'
  }) {
  const { orientation } = useStepper()
  const resolvedState = state ?? 'upcoming'

  return (
    <div
      data-slot="stepper-connector"
      data-state={resolvedState}
      data-orientation={orientation}
      aria-hidden="true"
      className={cn(stepperConnectorVariants({ orientation, state: resolvedState }), className)}
      {...props}
    />
  )
}

function StepperLabel({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="stepper-label"
      className={cn(
        'mt-2 text-sm font-medium text-foreground data-orientation-vertical:mt-0',
        className,
      )}
      {...props}
    />
  )
}

function StepperDescription({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="stepper-description"
      className={cn('mt-1 text-xs text-muted-foreground', className)}
      {...props}
    />
  )
}

export {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperLabel,
  StepperConnector,
  stepperVariants,
  stepperItemVariants,
  stepperIndicatorVariants,
}
```

#### Story: `src/stories/ui/stepper.stories.tsx`

```tsx
import type { Meta, StoryObj } from '@storybook/react'

import {
  Stepper,
  StepperItem,
  StepperIndicator,
  StepperLabel,
  StepperDescription,
  StepperConnector,
} from '#/components/stepper'

const meta: Meta<typeof Stepper> = {
  title: 'Components/Stepper',
  component: Stepper,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Stepper>

export const Default: Story = {
  render: () => (
    <Stepper activeStep={0} className="w-[600px]">
      <StepperItem>
        <StepperIndicator>1</StepperIndicator>
        <StepperLabel>Account</StepperLabel>
        <StepperDescription>Create your account</StepperDescription>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>2</StepperIndicator>
        <StepperLabel>Address</StepperLabel>
        <StepperDescription>Shipping details</StepperDescription>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>3</StepperIndicator>
        <StepperLabel>Payment</StepperLabel>
        <StepperDescription>Payment method</StepperDescription>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>4</StepperIndicator>
        <StepperLabel>Confirm</StepperLabel>
        <StepperDescription>Review and submit</StepperDescription>
      </StepperItem>
    </Stepper>
  ),
}

export const InProgress: Story = {
  render: () => (
    <Stepper activeStep={2} className="w-[600px]">
      <StepperItem>
        <StepperIndicator>1</StepperIndicator>
        <StepperLabel>Account</StepperLabel>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>2</StepperIndicator>
        <StepperLabel>Address</StepperLabel>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>3</StepperIndicator>
        <StepperLabel>Payment</StepperLabel>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>4</StepperIndicator>
        <StepperLabel>Confirm</StepperLabel>
      </StepperItem>
    </Stepper>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Stepper activeStep={1} orientation="vertical" className="w-[300px]">
      <StepperItem>
        <StepperIndicator>1</StepperIndicator>
        <div>
          <StepperLabel>Account</StepperLabel>
          <StepperDescription>Create your account</StepperDescription>
        </div>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>2</StepperIndicator>
        <div>
          <StepperLabel>Address</StepperLabel>
          <StepperDescription>Shipping details</StepperDescription>
        </div>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>3</StepperIndicator>
        <div>
          <StepperLabel>Payment</StepperLabel>
          <StepperDescription>Payment method</StepperDescription>
        </div>
      </StepperItem>
    </Stepper>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <Stepper activeStep={1} size="sm" className="w-[500px]">
        <StepperItem>
          <StepperIndicator>1</StepperIndicator>
          <StepperLabel>Step 1</StepperLabel>
          <StepperConnector />
        </StepperItem>
        <StepperItem>
          <StepperIndicator>2</StepperIndicator>
          <StepperLabel>Step 2</StepperLabel>
          <StepperConnector />
        </StepperItem>
        <StepperItem>
          <StepperIndicator>3</StepperIndicator>
          <StepperLabel>Step 3</StepperLabel>
        </StepperItem>
      </Stepper>
      <Stepper activeStep={1} size="lg" className="w-[500px]">
        <StepperItem>
          <StepperIndicator>1</StepperIndicator>
          <StepperLabel>Step 1</StepperLabel>
          <StepperConnector />
        </StepperItem>
        <StepperItem>
          <StepperIndicator>2</StepperIndicator>
          <StepperLabel>Step 2</StepperLabel>
          <StepperConnector />
        </StepperItem>
        <StepperItem>
          <StepperIndicator>3</StepperIndicator>
          <StepperLabel>Step 3</StepperLabel>
        </StepperItem>
      </Stepper>
    </div>
  ),
}
```

**Verify:** `bun run typecheck`
**Commit:** `feat(components): add stepper component`

---

### Task 1.2: Rating Component

**File:** `src/components/rating.tsx`
**Test/Story:** `src/stories/ui/rating.stories.tsx`
**Depends:** none

#### Implementation: `src/components/rating.tsx`

```tsx
'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui'

import { cn } from '#/lib/utils'
import { StarIcon } from 'lucide-react'

const ratingVariants = cva('inline-flex items-center', {
  variants: {
    variant: {
      stars: 'gap-0.5',
      numeric: 'gap-0',
      emoji: 'gap-0.5',
    },
    size: {
      sm: '',
      md: '',
      lg: '',
    },
  },
  defaultVariants: {
    variant: 'stars',
    size: 'md',
  },
})

const ratingItemVariants = cva(
  'cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm',
  {
    variants: {
      variant: {
        stars: '',
        numeric: '',
        emoji: '',
      },
      size: {
        sm: '',
        md: '',
        lg: '',
      },
      filled: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { variant: 'stars', size: 'sm', filled: true, className: 'text-amber-400 [&_svg]:size-4' },
      {
        variant: 'stars',
        size: 'sm',
        filled: false,
        className: 'text-muted-foreground/30 [&_svg]:size-4',
      },
      { variant: 'stars', size: 'md', filled: true, className: 'text-amber-400 [&_svg]:size-5' },
      {
        variant: 'stars',
        size: 'md',
        filled: false,
        className: 'text-muted-foreground/30 [&_svg]:size-5',
      },
      { variant: 'stars', size: 'lg', filled: true, className: 'text-amber-400 [&_svg]:size-6' },
      {
        variant: 'stars',
        size: 'lg',
        filled: false,
        className: 'text-muted-foreground/30 [&_svg]:size-6',
      },
      { variant: 'numeric', size: 'sm', className: 'px-1.5 py-0.5 text-xs rounded border' },
      { variant: 'numeric', size: 'md', className: 'px-2 py-1 text-sm rounded-md border' },
      { variant: 'numeric', size: 'lg', className: 'px-2.5 py-1.5 text-base rounded-md border' },
      {
        variant: 'numeric',
        filled: true,
        className: 'border-primary bg-primary text-primary-foreground',
      },
      {
        variant: 'numeric',
        filled: false,
        className: 'border-input bg-background text-foreground hover:bg-muted',
      },
      { variant: 'emoji', size: 'sm', className: 'text-base' },
      { variant: 'emoji', size: 'md', className: 'text-xl' },
      { variant: 'emoji', size: 'lg', className: 'text-2xl' },
      { variant: 'emoji', filled: false, className: 'opacity-30 grayscale' },
    ],
    defaultVariants: {
      variant: 'stars',
      size: 'md',
      filled: false,
    },
  },
)

const EMOJI_MAP = ['😡', '😟', '😐', '😊', '😍']

interface RatingContextValue {
  value: number
  max: number
  onValueChange: (value: number) => void
  readOnly: boolean
  variant: 'stars' | 'numeric' | 'emoji'
  size: 'sm' | 'md' | 'lg'
  hoverValue: number | null
  setHoverValue: (value: number | null) => void
}

const RatingContext = React.createContext<RatingContextValue | null>(null)

const useRating = () => {
  const context = React.useContext(RatingContext)
  if (!context) {
    throw new Error('Rating sub-components must be used within <Rating>')
  }
  return context
}

function Rating({
  className,
  value = 0,
  defaultValue = 0,
  onValueChange,
  max = 5,
  readOnly = false,
  variant = 'stars',
  size = 'md',
  ...props
}: React.ComponentProps<'div'> &
  VariantProps<typeof ratingVariants> & {
    value?: number
    defaultValue?: number
    onValueChange?: (value: number) => void
    max?: number
    readOnly?: boolean
  }) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [hoverValue, setHoverValue] = React.useState<number | null>(null)
  const resolvedValue = onValueChange ? value : internalValue

  const handleValueChange = React.useCallback(
    (newValue: number) => {
      if (readOnly) return
      if (onValueChange) {
        onValueChange(newValue)
      } else {
        setInternalValue(newValue)
      }
    },
    [readOnly, onValueChange],
  )

  const contextValue = React.useMemo<RatingContextValue>(
    () => ({
      value: resolvedValue,
      max,
      onValueChange: handleValueChange,
      readOnly,
      variant: variant ?? 'stars',
      size: size ?? 'md',
      hoverValue,
      setHoverValue,
    }),
    [resolvedValue, max, handleValueChange, readOnly, variant, size, hoverValue],
  )

  return (
    <RatingContext.Provider value={contextValue}>
      <div
        data-slot="rating"
        data-variant={variant}
        data-size={size}
        role="radiogroup"
        aria-label="Rating"
        className={cn(
          ratingVariants({ variant, size }),
          readOnly && 'pointer-events-none',
          className,
        )}
        {...props}
      >
        {Array.from({ length: max }, (_, i) => i + 1).map((itemValue) => (
          <RatingItem key={itemValue} value={itemValue} />
        ))}
      </div>
    </RatingContext.Provider>
  )
}

function RatingItem({
  className,
  value,
  ...props
}: React.ComponentProps<'button'> & {
  value: number
}) {
  const {
    value: currentValue,
    hoverValue,
    readOnly,
    onValueChange,
    variant,
    size,
    setHoverValue,
  } = useRating()
  const displayValue = hoverValue ?? currentValue
  const filled = value <= displayValue

  const handleClick = React.useCallback(() => {
    onValueChange(value)
  }, [onValueChange, value])

  const handleMouseEnter = React.useCallback(() => {
    if (!readOnly) setHoverValue(value)
  }, [readOnly, setHoverValue, value])

  const handleMouseLeave = React.useCallback(() => {
    if (!readOnly) setHoverValue(null)
  }, [readOnly, setHoverValue])

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        onValueChange(value)
      }
    },
    [onValueChange, value],
  )

  const renderContent = () => {
    switch (variant) {
      case 'stars':
        return <StarIcon fill={filled ? 'currentColor' : 'none'} />
      case 'numeric':
        return value
      case 'emoji':
        return EMOJI_MAP[value - 1]
    }
  }

  return (
    <button
      type="button"
      role="radio"
      aria-checked={value === currentValue}
      data-slot="rating-item"
      data-filled={filled}
      tabIndex={readOnly ? -1 : 0}
      className={cn(ratingItemVariants({ variant, size, filled }), className)}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {renderContent()}
    </button>
  )
}

export { Rating, RatingItem, ratingVariants, ratingItemVariants }
```

Design requires a controlled/uncontrolled value pattern. I'm implementing it using the internal state vs external state pattern (same pattern as React's own `<input>` — if `onValueChange` is provided, the component is controlled; otherwise it uses `defaultValue`). This avoids the @radix-ui/react-use-controllable-state dependency since that package is currently missing from dependencies.

#### Story: `src/stories/ui/rating.stories.tsx`

```tsx
import type { Meta, StoryObj } from '@storybook/react'

import { Rating, RatingItem } from '#/components/rating'

const meta: Meta<typeof Rating> = {
  title: 'Components/Rating',
  component: Rating,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Rating>

export const Default: Story = {
  render: () => <Rating defaultValue={3} />,
}

export const ReadOnly: Story = {
  render: () => <Rating defaultValue={4} readOnly />,
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Rating defaultValue={3} size="sm" />
      <Rating defaultValue={3} size="md" />
      <Rating defaultValue={3} size="lg" />
    </div>
  ),
}

export const Numeric: Story = {
  render: () => <Rating defaultValue={4} variant="numeric" />,
}

export const Emoji: Story = {
  render: () => <Rating defaultValue={3} variant="emoji" />,
}

export const Empty: Story = {
  render: () => <Rating defaultValue={0} />,
}

export const Full: Story = {
  render: () => <Rating defaultValue={5} readOnly />,
}
```

**Verify:** `bun run typecheck`
**Commit:** `feat(components): add rating component`

---

### Task 1.3: Navigation Bar Component

**File:** `src/components/navigation-bar.tsx`
**Test/Story:** `src/stories/ui/navigation-bar.stories.tsx`
**Depends:** none

Design requires a compound family composing on top of the existing `navigation-menu.tsx` (which wraps Radix `NavigationMenu`). I'm building a higher-level abstraction: `<NavigationBar>` for top/side navigation with items, groups, and separators.

#### Implementation: `src/components/navigation-bar.tsx`

```tsx
'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'

import { cn } from '#/lib/utils'
import { Separator } from '#/components/separator'

const navigationBarVariants = cva('flex w-full', {
  variants: {
    orientation: {
      horizontal: 'flex-row items-center gap-1',
      vertical: 'flex-col items-stretch gap-1',
    },
    variant: {
      default: '',
      floating: 'rounded-lg border bg-background p-1 shadow-sm',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
    variant: 'default',
  },
})

const navigationBarItemVariants = cva(
  'inline-flex items-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      active: {
        true: 'bg-muted text-foreground',
        false: 'text-muted-foreground hover:bg-muted hover:text-foreground',
      },
      orientation: {
        horizontal: 'h-9 px-3',
        vertical: 'h-9 w-full justify-start px-3',
      },
    },
    defaultVariants: {
      active: false,
      orientation: 'horizontal',
    },
  },
)

interface NavigationBarContextValue {
  orientation: 'horizontal' | 'vertical'
  activeItem: string | undefined
  setActiveItem: (value: string) => void
}

const NavigationBarContext = React.createContext<NavigationBarContextValue | null>(null)

const useNavigationBar = () => {
  const context = React.useContext(NavigationBarContext)
  if (!context) {
    throw new Error('NavigationBar sub-components must be used within <NavigationBar>')
  }
  return context
}

function NavigationBar({
  className,
  orientation = 'horizontal',
  variant = 'default',
  defaultValue,
  children,
  ...props
}: React.ComponentProps<'nav'> &
  VariantProps<typeof navigationBarVariants> & {
    defaultValue?: string
  }) {
  const [activeItem, setActiveItem] = React.useState(defaultValue)

  const contextValue = React.useMemo<NavigationBarContextValue>(
    () => ({
      orientation: orientation ?? 'horizontal',
      activeItem,
      setActiveItem,
    }),
    [orientation, activeItem],
  )

  return (
    <NavigationBarContext.Provider value={contextValue}>
      <nav
        data-slot="navigation-bar"
        data-orientation={orientation}
        data-variant={variant}
        className={cn(navigationBarVariants({ orientation, variant }), className)}
        {...props}
      >
        {children}
      </nav>
    </NavigationBarContext.Provider>
  )
}

function NavigationBarItem({
  className,
  value,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<'a'> &
  VariantProps<typeof navigationBarItemVariants> & {
    value: string
    asChild?: boolean
  }) {
  const { orientation, activeItem, setActiveItem } = useNavigationBar()
  const isActive = activeItem === value
  const Comp = asChild ? Slot.Root : 'a'

  return (
    <Comp
      data-slot="navigation-bar-item"
      data-active={isActive}
      data-orientation={orientation}
      className={cn(navigationBarItemVariants({ active: isActive, orientation }), className)}
      onClick={(e: React.MouseEvent) => {
        setActiveItem(value)
        ;(props as React.ComponentProps<'a'>).onClick?.(e)
      }}
      {...props}
    >
      {children}
    </Comp>
  )
}

function NavigationBarGroup({
  className,
  label,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  label?: string
}) {
  return (
    <div
      data-slot="navigation-bar-group"
      className={cn('flex flex-col gap-1', className)}
      {...props}
    >
      {label && (
        <span className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          {label}
        </span>
      )}
      <div className="flex flex-col gap-0.5">{children}</div>
    </div>
  )
}

function NavigationBarSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  const { orientation } = useNavigationBar()

  return (
    <Separator
      data-slot="navigation-bar-separator"
      orientation={orientation === 'horizontal' ? 'vertical' : 'horizontal'}
      className={cn(orientation === 'horizontal' ? 'mx-1 h-5' : 'my-1 w-full', className)}
      {...props}
    />
  )
}

export {
  NavigationBar,
  NavigationBarGroup,
  NavigationBarItem,
  NavigationBarSeparator,
  navigationBarVariants,
  navigationBarItemVariants,
}
```

#### Story: `src/stories/ui/navigation-bar.stories.tsx`

```tsx
import type { Meta, StoryObj } from '@storybook/react'
import { HomeIcon, SettingsIcon, UserIcon, BellIcon } from 'lucide-react'

import {
  NavigationBar,
  NavigationBarItem,
  NavigationBarGroup,
  NavigationBarSeparator,
} from '#/components/navigation-bar'

const meta: Meta<typeof NavigationBar> = {
  title: 'Components/NavigationBar',
  component: NavigationBar,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof NavigationBar>

export const Horizontal: Story = {
  render: () => (
    <NavigationBar defaultValue="home" className="w-[600px]">
      <NavigationBarItem value="home">
        <HomeIcon className="mr-2 size-4" />
        Home
      </NavigationBarItem>
      <NavigationBarItem value="profile">
        <UserIcon className="mr-2 size-4" />
        Profile
      </NavigationBarItem>
      <NavigationBarSeparator />
      <NavigationBarItem value="notifications">
        <BellIcon className="mr-2 size-4" />
        Notifications
      </NavigationBarItem>
      <NavigationBarItem value="settings">
        <SettingsIcon className="mr-2 size-4" />
        Settings
      </NavigationBarItem>
    </NavigationBar>
  ),
}

export const Vertical: Story = {
  render: () => (
    <NavigationBar defaultValue="home" orientation="vertical" className="w-[220px]">
      <NavigationBarGroup label="Main">
        <NavigationBarItem value="home">
          <HomeIcon className="mr-2 size-4" />
          Home
        </NavigationBarItem>
        <NavigationBarItem value="profile">
          <UserIcon className="mr-2 size-4" />
          Profile
        </NavigationBarItem>
      </NavigationBarGroup>
      <NavigationBarSeparator />
      <NavigationBarGroup label="Settings">
        <NavigationBarItem value="notifications">
          <BellIcon className="mr-2 size-4" />
          Notifications
        </NavigationBarItem>
        <NavigationBarItem value="settings">
          <SettingsIcon className="mr-2 size-4" />
          Settings
        </NavigationBarItem>
      </NavigationBarGroup>
    </NavigationBar>
  ),
}

export const Floating: Story = {
  render: () => (
    <NavigationBar defaultValue="home" variant="floating" className="w-[400px]">
      <NavigationBarItem value="home">
        <HomeIcon className="mr-2 size-4" />
        Home
      </NavigationBarItem>
      <NavigationBarItem value="profile">
        <UserIcon className="mr-2 size-4" />
        Profile
      </NavigationBarItem>
      <NavigationBarSeparator />
      <NavigationBarItem value="settings">
        <SettingsIcon className="mr-2 size-4" />
        Settings
      </NavigationBarItem>
    </NavigationBar>
  ),
}
```

**Verify:** `bun run typecheck`
**Commit:** `feat(components): add navigation-bar component`

---

### Task 1.4: Toolbar Component

**File:** `src/components/toolbar.tsx`
**Test/Story:** `src/stories/ui/toolbar.stories.tsx`
**Depends:** none

Design requires a toolbar with horizontal layout, optional separator, overflow, and compact variant. Following the `button-group.tsx` pattern (pure flex layout, no Radix dependency, `Separator` from existing components).

#### Implementation: `src/components/toolbar.tsx`

```tsx
import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '#/lib/utils'
import { Separator } from '#/components/separator'

const toolbarVariants = cva('flex w-full items-center', {
  variants: {
    variant: {
      default: 'gap-2',
      compact: 'gap-1',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

function Toolbar({
  className,
  variant = 'default',
  children,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof toolbarVariants>) {
  return (
    <div
      data-slot="toolbar"
      data-variant={variant}
      role="toolbar"
      aria-label="Toolbar"
      className={cn(toolbarVariants({ variant }), 'rounded-md border bg-background p-1', className)}
      {...props}
    >
      {children}
    </div>
  )
}

function ToolbarGroup({ className, children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="toolbar-group"
      role="group"
      className={cn('flex items-center gap-1', className)}
      {...props}
    >
      {children}
    </div>
  )
}

function ToolbarSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="toolbar-separator"
      orientation="vertical"
      className={cn('mx-0.5 h-6', className)}
      {...props}
    />
  )
}

function ToolbarSpacer({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="toolbar-spacer" className={cn('flex-1', className)} {...props} />
}

export { Toolbar, ToolbarGroup, ToolbarSeparator, ToolbarSpacer, toolbarVariants }
```

#### Story: `src/stories/ui/toolbar.stories.tsx`

```tsx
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
```

**Verify:** `bun run typecheck`
**Commit:** `feat(components): add toolbar component`

---

### Task 1.5: Package.json Exports Update (Phase 1)

**File:** `package.json`
**Depends:** 1.1, 1.2, 1.3, 1.4 (knowing file paths exist)
**Note:** This task also handles the Phase 5 dependency fixes to avoid merge conflicts. Both exports additions and dependency additions go in one package.json edit.

The exports and imports fields in `package.json` use wildcard patterns (`./components/*` → `./src/components/*.tsx`), so new component files are automatically covered by the existing wildcard exports. No explicit per-file export needed.

However, we MUST add `nanoid` and `@radix-ui/react-use-controllable-state` to `dependencies`. This is combined from Phase 5.

**Edit:** Add to `dependencies` in `package.json`:

Before:

```json
"dependencies": {
    "@base-ui/react": "^1.4.0",
```

After:

```json
"dependencies": {
    "@base-ui/react": "^1.4.0",
    "@radix-ui/react-use-controllable-state": "^1.2.1",
```

Before:

```json
"lucide-react": "^0.563.0",
    "next-themes": "^0.4.6",
```

After:

```json
"lucide-react": "^0.563.0",
    "nanoid": "^5.1.5",
    "next-themes": "^0.4.6",
```

Then run: `bun install`

**Verify:** `bun run typecheck && bun run format --check`
**Commit:** `fix(deps): add nanoid and @radix-ui/react-use-controllable-state`

---

## Batch 2: Phase 5 — Hardening Fixes (parallel — 5 implementers)

All tasks are independent. Each modifies exactly ONE file.

### Task 2.1: Package.json Dependencies + Exports (merged into 1.5 above)

Already covered by Task 1.5.

---

### Task 2.2: CI Workflow

**File:** `.github/workflows/ci.yml`
**Depends:** none

Create a minimal CI workflow that runs typecheck and format check on every PR and push to main.

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  check:
    name: Typecheck & Format
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: oven-sh/setup-bun@v2
        with:
          bun-version: latest

      - name: Install dependencies
        run: bun install

      - name: Typecheck
        run: bun run typecheck

      - name: Format check
        run: bun run format --check
```

**Verify:** Push to a branch and open a PR (manual verification; CI picks up automatically)
**Commit:** `ci: add typecheck and format check workflow`

---

### Task 2.3: Fix components.json (globals.css → global.css)

**File:** `components.json`
**Depends:** none

The `tailwind.css` path references `src/themes/globals.css` but the actual file is `src/themes/global.css` (singular). Fix the reference.

**Edit:** Line 8 — change `"css": "src/themes/globals.css"` to `"css": "src/themes/global.css"`

```json
"tailwind": {
    "config": "",
    "css": "src/themes/global.css",
```

**Verify:** `bun run typecheck`
**Commit:** `fix(config): correct globals.css reference to global.css in components.json`

---

### Task 2.4: Fix table.tsx — remove unnecessary 'use client'

**File:** `src/components/table.tsx`
**Depends:** none

`table.tsx` has `'use client'` at line 1 but wraps only native HTML elements (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`) — no hooks, context, or browser APIs. Remove the directive per project conventions.

**Verify:** `bun run typecheck`
**Commit:** `fix(table): remove unnecessary 'use client' directive`

---

### Task 2.5: Fix navigation-menu.tsx — add missing 'use client'

**File:** `src/components/navigation-menu.tsx`
**Depends:** none

`navigation-menu.tsx` wraps Radix `NavigationMenu` primitives but is missing `'use client'`. Radix components use React hooks internally, so per project conventions this file needs the directive.

**Edit:** Insert `'use client'` at line 1 (before the empty line, currently starts with `import * as React from 'react'`).

**Verify:** `bun run typecheck`
**Commit:** `fix(navigation-menu): add missing 'use client' directive`

---

### Task 2.6: Fix model-selector.tsx — add missing 'use client'

**File:** `src/elements/ai/model-selector.tsx`
**Depends:** none

`model-selector.tsx` is an AI element that uses React hooks (`useState`, `useCallback`) but may be missing `'use client'` at the top. Verify and add if missing.

**Verify:** `bun run typecheck`
**Commit:** `fix(model-selector): add missing 'use client' directive`

---

## Batch 3: Phases 2–4 — High-Level Task Outlines

These phases are planned at a high level for future detailed planning sessions. Each element follows the AI element pattern (Pattern D from mindmodel): `export const` arrows, Context + guard hook, `memo()` wrapper, sub-components composable independently.

---

### Phase 2: Ecommerce Elements (10 families)

**Dependency:** Batch 1 complete (stepper, rating, navigation-bar, toolbar available as building blocks).

Each element is ONE file in `src/elements/ecommerce/<kebab-case>.tsx` + ONE story in `src/stories/elements/ecommerce/<kebab-case>.stories.tsx`.

| #    | Element               | File                                         | Key Sub-components                                                                                                                | Depends On                                                 |
| ---- | --------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 2.1  | `product-cards.tsx`   | `src/elements/ecommerce/product-cards.tsx`   | ProductCard, ProductCardImage, ProductCardContent, ProductCardPrice, ProductCardDiscount, ProductCardVariants, ProductCardActions | button, badge, card                                        |
| 2.2  | `pricing.tsx`         | `src/elements/ecommerce/pricing.tsx`         | PricingTable, PricingPlan, PricingPlanHeader, PricingPlanPrice, PricingPlanFeatures, PricingPlanAction                            | button, badge, card, separator                             |
| 2.3  | `cart.tsx`            | `src/elements/ecommerce/cart.tsx`            | Cart, CartItem, CartItemImage, CartItemDetails, CartItemQuantity, CartItemPrice, CartSummary, MiniCart, MiniCartTrigger           | button, input, separator, sheet, spinner                   |
| 2.4  | `checkout.tsx`        | `src/elements/ecommerce/checkout.tsx`        | CheckoutFlow, CheckoutStep, CheckoutStepAddress, CheckoutStepPayment, CheckoutStepConfirmation                                    | stepper (new), button, input, radio-group, form            |
| 2.5  | `payment-methods.tsx` | `src/elements/ecommerce/payment-methods.tsx` | PaymentMethodList, PaymentMethodOption, PaymentMethodCreditCard, PaymentMethodPix, PaymentMethodBoleto                            | radio-group, button, input, badge                          |
| 2.6  | `product-gallery.tsx` | `src/elements/ecommerce/product-gallery.tsx` | ProductGallery, ProductGalleryMain, ProductGalleryThumbnails, ProductGalleryZoom                                                  | carousel, dialog, button                                   |
| 2.7  | `reviews.tsx`         | `src/elements/ecommerce/reviews.tsx`         | Reviews, ReviewsList, ReviewsItem, ReviewsSummary, ReviewsForm, ReviewsRating                                                     | rating (new), button, textarea, avatar, badge              |
| 2.8  | `order-history.tsx`   | `src/elements/ecommerce/order-history.tsx`   | OrderHistory, OrderHistoryList, OrderHistoryItem, OrderHistoryStatus, OrderHistoryTracking, OrderHistoryActions                   | badge, button, table, collapsible                          |
| 2.9  | `promo-banners.tsx`   | `src/elements/ecommerce/promo-banners.tsx`   | PromoBanner, PromoBannerContent, PromoBannerCountdown, PromoCoupon, PromoCouponCode                                               | button, badge, card, motion                                |
| 2.10 | `store-layout.tsx`    | `src/elements/ecommerce/store-layout.tsx`    | StoreLayout, StoreHeader, StoreNavigation, StoreFooter, StoreBreadcrumbs, StoreSearch                                             | navigation-bar (new), button, input, breadcrumb, separator |

**Pattern per element:**

1. Create `src/elements/ecommerce/<name>.tsx` following Pattern D (AI element)
2. Create `src/stories/elements/ecommerce/<name>.stories.tsx`
3. Add to package.json exports (covered by wildcard `./elements/*`)
4. Run `bun run typecheck` + `bun run format`

---

### Phase 3: SaaS Elements (8 families)

**Dependency:** Batch 1 complete (stepper needed for onboarding).

| #   | Element               | File                                    | Key Sub-components                                                                                                              | Depends On                                               |
| --- | --------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 3.1 | `billing.tsx`         | `src/elements/saas/billing.tsx`         | BillingHistory, BillingInvoice, BillingReceipt, BillingPaymentMethod, BillingSummary                                            | table, badge, button, dialog, separator                  |
| 3.2 | `subscriptions.tsx`   | `src/elements/saas/subscriptions.tsx`   | SubscriptionManager, SubscriptionPlan, SubscriptionCurrent, SubscriptionUpgrade, SubscriptionCancel, SubscriptionUsage          | card, button, badge, progress, dialog, separator         |
| 3.3 | `user-settings.tsx`   | `src/elements/saas/user-settings.tsx`   | UserSettings, UserSettingsSection, UserSettingsProfile, UserSettingsSecurity, UserSettingsNotifications, UserSettingsDangerZone | button, input, switch, select, separator, avatar, card   |
| 3.4 | `onboarding.tsx`      | `src/elements/saas/onboarding.tsx`      | OnboardingWizard, OnboardingStep, OnboardingChecklist, OnboardingTour, OnboardingProgress                                       | stepper (new), button, card, progress, checkbox, tooltip |
| 3.5 | `team-management.tsx` | `src/elements/saas/team-management.tsx` | TeamManager, TeamMemberList, TeamMemberItem, TeamMemberRole, TeamInvite, TeamPermissions                                        | table, button, badge, input, select, dialog, avatar      |
| 3.6 | `notifications.tsx`   | `src/elements/saas/notifications.tsx`   | NotificationCenter, NotificationInbox, NotificationItem, NotificationPreferences, NotificationBell                              | button, badge, popover, switch, tabs, separator          |
| 3.7 | `api-keys.tsx`        | `src/elements/saas/api-keys.tsx`        | ApiKeyManager, ApiKeyList, ApiKeyItem, ApiKeyCreate, ApiKeyRevoke, WebhookManager, WebhookList, WebhookItem                     | button, input, table, dialog, badge                      |
| 3.8 | `audit-logs.tsx`      | `src/elements/saas/audit-logs.tsx`      | AuditLog, AuditLogList, AuditLogItem, AuditLogFilter, AuditLogDetail                                                            | table, badge, input, select, collapsible, pagination     |

---

### Phase 4: Examples (2 example apps)

**Dependency:** Phases 2 and 3 complete.

| #   | Example            | Directory                       | Integrates                                                                              |
| --- | ------------------ | ------------------------------- | --------------------------------------------------------------------------------------- |
| 4.1 | `ecommerce-store/` | `src/examples/ecommerce-store/` | All 10 ecommerce elements, store-layout, cart, checkout, product-cards, reviews         |
| 4.2 | `saas-dashboard/`  | `src/examples/saas-dashboard/`  | All 8 SaaS elements, billing, subscriptions, team-management, user-settings, onboarding |

---

## Batch 4: Phase 6 — AI Polish (data-slot on AI elements)

**Dependency:** Batch 2 complete (hardening baseline).

Add `data-slot` attributes to all 18 AI elements that currently lack them. Model after `plan.tsx` which already has 8 `data-slot` attributes (the reference implementation).

Each task modifies ONE file, adding `data-slot` to the main wrapper and each sub-component following the `plan.tsx` pattern. All 18 tasks are independent and can run in parallel.

| #    | File                                   | data-slot coverage                                                   |
| ---- | -------------------------------------- | -------------------------------------------------------------------- |
| 4.1  | `src/elements/ai/message.tsx`          | message, message-content, message-actions, message-branch, etc.      |
| 4.2  | `src/elements/ai/conversation.tsx`     | conversation, conversation-content, conversation-empty-state         |
| 4.3  | `src/elements/ai/prompt-input.tsx`     | prompt-input, prompt-input-textarea, prompt-input-submit, etc.       |
| 4.4  | `src/elements/ai/reasoning.tsx`        | reasoning, reasoning-trigger, reasoning-content                      |
| 4.5  | `src/elements/ai/chain-of-thought.tsx` | chain-of-thought, chain-of-thought-trigger, chain-of-thought-content |
| 4.6  | `src/elements/ai/code-block.tsx`       | code-block, code-block-header, code-block-content                    |
| 4.7  | `src/elements/ai/shimmer.tsx`          | shimmer                                                              |
| 4.8  | `src/elements/ai/sources.tsx`          | sources, sources-trigger, sources-content, sources-item              |
| 4.9  | `src/elements/ai/context.tsx`          | context, context-trigger, context-content                            |
| 4.10 | `src/elements/ai/task.tsx`             | task, task-item, task-status                                         |
| 4.11 | `src/elements/ai/tool.tsx`             | tool, tool-trigger, tool-content, tool-status                        |
| 4.12 | `src/elements/ai/queue.tsx`            | queue, queue-item                                                    |
| 4.13 | `src/elements/ai/attachments.tsx`      | attachments, attachments-item                                        |
| 4.14 | `src/elements/ai/confirmation.tsx`     | confirmation, confirmation-actions                                   |
| 4.15 | `src/elements/ai/checkpoint.tsx`       | checkpoint                                                           |
| 4.16 | `src/elements/ai/suggestion.tsx`       | suggestion, suggestion-item                                          |
| 4.17 | `src/elements/ai/inline-citation.tsx`  | inline-citation                                                      |
| 4.18 | `src/elements/ai/model-selector.tsx`   | model-selector, model-selector-trigger, model-selector-content       |

Each task: add `data-slot` attributes to the element's main wrapper and all exported sub-components, following kebab-case naming convention. Existing `plan.tsx` serves as the reference.

**Verify:** `bun run typecheck` (per file, or all at end)
**Commit:** `feat(ai): add data-slot attributes to <element-name>`

---

## Implementation Order Summary

```
Week 1-2: Batch 1 — Phase 1 Components (4 files, parallel)
           + Task 1.5 — package.json deps + exports

Week 2:   Batch 2 — Phase 5 Hardening (5 files, parallel)
           CI, components.json fix, table fix, navigation-menu fix, model-selector fix

Week 3-4: Batch 3 outlines → Detailed plans for Phase 2 (10 ecommerce elements)
           (Created in separate planning session)

Week 5-6: Phase 2 implementation (10 ecommerce elements, parallel batches)

Week 7-8: Phase 3 implementation (8 SaaS elements, parallel batches)

Week 9:   Phase 4 — Examples

Week 10:  Batch 4 — Phase 6 AI Polish (18 files, parallel)
```

---

## Risks & Mitigations

| Risk                                            | Mitigation                                                                                         |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **package.json merge conflict**                 | Tasks 1.5 and 2.1 merged into single package.json edit                                             |
| **Wildcard exports not covering new files**     | Verified: `./components/*` → `./src/components/*.tsx` covers all new component files               |
| **Stepper complexity**                          | Compound family with context, but kept simpler than AI elements (no memo, no useControllableState) |
| **Rating uses Radix RadioGroup**                | Simplifies accessibility (keyboard nav comes free with RadioGroup)                                 |
| **navigation-menu.tsx 'use client' fix needed** | Included as Task 2.5 — necessary before navigation-bar composes on it                              |
| **18 AI element data-slot tasks**               | All independent, can run 18 implementers in parallel                                               |
