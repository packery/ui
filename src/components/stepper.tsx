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
  const { orientation } = useStepper()

  return (
    <span
      data-slot="stepper-label"
      data-orientation={orientation}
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
  stepperConnectorVariants,
}
