'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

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
