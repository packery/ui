'use client'

import * as React from 'react'

import { cn } from '#/lib/utils'

const NavigationBarContext = React.createContext<{
  value: string | undefined
  onValueChange: (value: string) => void
} | null>(null)

const useNavigationBar = () => {
  const context = React.useContext(NavigationBarContext)
  if (!context) {
    throw new Error('NavigationBar sub-components must be used within <NavigationBar>')
  }
  return context
}

function NavigationBar({
  className,
  value: controlledValue,
  defaultValue,
  onValueChange,
  children,
  ...props
}: React.ComponentProps<'nav'> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const isControlled = controlledValue !== undefined
  const currentValue = isControlled ? controlledValue : uncontrolledValue

  const handleValueChange = React.useCallback(
    (nextValue: string) => {
      if (!isControlled) {
        setUncontrolledValue(nextValue)
      }
      onValueChange?.(nextValue)
    },
    [isControlled, onValueChange],
  )

  const contextValue = React.useMemo(
    () => ({
      value: currentValue,
      onValueChange: handleValueChange,
    }),
    [currentValue, handleValueChange],
  )

  return (
    <NavigationBarContext.Provider value={contextValue}>
      <nav
        data-slot="navigation-bar"
        className={cn(
          'fixed inset-x-0 bottom-0 z-50 flex flex-row items-end justify-around border-t bg-background h-16',
          'pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]',
          'md:inset-y-0 md:left-0 md:w-16 md:h-full md:flex-col md:items-center md:justify-start md:gap-1 md:border-r md:border-t-0 md:pb-0 md:pt-4',
          className,
        )}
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
  children,
  ...props
}: React.ComponentProps<'button'> & {
  value: string
}) {
  const { value: activeValue, onValueChange } = useNavigationBar()
  const isActive = activeValue === value

  return (
    <button
      data-slot="navigation-bar-item"
      data-active={isActive ? '' : undefined}
      type="button"
      className={cn(
        'group relative flex flex-col items-center justify-center gap-0.5 min-w-0 flex-1 py-2 cursor-pointer',
        'text-muted-foreground transition-colors',
        'hover:text-foreground',
        'data-[active]:text-primary',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        // Active indicator bar — top on mobile, left on desktop
        'before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-primary before:rounded-b-full before:opacity-0 before:transition-opacity',
        'data-[active]:before:opacity-100',
        'md:flex md:items-center md:justify-center md:rounded-xl md:py-0 md:w-12 md:h-12 md:flex-none',
        'md:data-[active]:bg-primary/10',
        'md:hover:bg-muted',
        'md:before:inset-y-1 md:before:left-0 md:before:w-0.5 md:before:h-auto md:before:rounded-full md:before:top-auto md:before:inset-x-auto',
        className,
      )}
      onClick={() => onValueChange(value)}
      {...props}
    >
      {children}
    </button>
  )
}

export { NavigationBar, NavigationBarItem }
