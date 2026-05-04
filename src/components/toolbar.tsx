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
