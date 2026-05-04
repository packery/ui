# CODE_STYLE.md — @packery/ui

Coding conventions, patterns, and guidelines for contributing to this codebase. Follow these exactly.

---

## Naming Conventions

### Files

| What          | Pattern              | Examples                                          |
| ------------- | -------------------- | ------------------------------------------------- |
| Components    | `kebab-case.tsx`     | `button.tsx`, `alert-dialog.tsx`, `input-otp.tsx` |
| Elements      | `kebab-case.tsx`     | `chain-of-thought.tsx`, `model-selector.tsx`      |
| Hooks         | `use-kebab-case.ts`  | `use-mobile.ts`                                   |
| Lib utilities | `kebab-case.ts`      | `utils.ts`                                        |
| Icons         | `kebab-case.tsx`     | `social.tsx`                                      |
| Stories       | `{name}.stories.tsx` | `button.stories.tsx`                              |

### Exported Names

| What                      | Pattern                          | Examples                                                    |
| ------------------------- | -------------------------------- | ----------------------------------------------------------- |
| Components (components/)  | `PascalCase` matching filename   | `dialog.tsx` → `Dialog`, `alert-dialog.tsx` → `AlertDialog` |
| Elements (elements/)      | `PascalCase` matching filename   | `chain-of-thought.tsx` → `ChainOfThought`                   |
| Sub-components            | `ParentChild` (hierarchical)     | `DialogContent`, `CardHeader`, `DropdownMenuCheckboxItem`   |
| Hooks                     | `useCamelCase`                   | `useIsMobile`, `useSidebar`, `useReasoning`                 |
| CVA variants              | `camelCaseVariants`              | `buttonVariants`, `badgeVariants`, `tabsListVariants`       |
| Constants                 | `SCREAMING_SNAKE_CASE`           | `MOBILE_BREAKPOINT`, `SIDEBAR_COOKIE_NAME`                  |
| Types/Interfaces          | `PascalCase` + `Props`/`Context` | `MessageProps`, `ChartConfig`, `SidebarContextProps`        |
| Context values (elements) | `PascalCaseContextValue`         | `ReasoningContextValue`, `ChainOfThoughtContextValue`       |

### data-slot Attributes

Always use **kebab-case** matching the component hierarchy:

```tsx
data-slot="dialog"              // Root
data-slot="dialog-content"      // Sub-component
data-slot="dialog-header"       // Sub-component
data-slot="dropdown-menu-checkbox-item-indicator"  // Deep nesting
```

**Sidebar exception**: Uses `data-sidebar="menu-button"` instead of `data-slot` for some elements — follow existing pattern in `sidebar.tsx`.

### Variant data attributes

```tsx
data-variant={variant}          // Pass CVA variant value
data-size={size}                // Pass size value
data-orientation={orientation}  // Pass orientation value
data-active={isActive}          // Boolean active state
data-inset={inset}              // Boolean inset state
```

---

## File Organization

### Component File Structure (components/)

```tsx
// 1. 'use client' directive (only if using hooks/context/browser APIs)
'use client'

// 2. React import
import * as React from 'react'

// 3. External libraries
import { cva, type VariantProps } from 'class-variance-authority'
import { Dialog as DialogPrimitive } from 'radix-ui'

// 4. Internal imports (#/ aliases, one blank line between groups)
import { cn } from '#/lib/utils'
import { Button } from '#/components/button'

// 5. Icon imports
import { XIcon } from 'lucide-react'

// 6. CVA definition (if applicable)
const componentVariants = cva('base classes', {
  variants: { ... },
  defaultVariants: { ... },
})

// 7. Component functions
function ComponentName({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="component-name" className={cn(..., className)} {...props} />
}

// 8. Single export block at bottom
export { ComponentName }
```

### Element File Structure (elements/ai/)

```tsx
'use client'

// Imports (same order as components)
import { cn } from '#/lib/utils'
import { Button } from '#/components/button'
import { createContext, useContext, useState, useMemo, type ComponentProps } from 'react'

// Type definitions (exported)
export type ElementProps = ComponentProps<'div'> & { ... }

// Context (if needed)
const ElementContext = createContext<ElementContextValue | null>(null)

// Context hook (throws if used outside provider)
const useElement = () => {
  const context = useContext(ElementContext)
  if (!context) throw new Error('ElementChild must be used within Element')
  return context
}

// Exported components (inline export const)
export const Element = ({ className, ...props }: ElementProps) => (
  <ElementContext.Provider value={contextValue}>
    <div data-slot="element" className={cn(..., className)} {...props} />
  </ElementContext.Provider>
)

export const ElementChild = ({ ... }: ElementChildProps) => { ... }

// displayName for all exported components
Element.displayName = 'Element'
ElementChild.displayName = 'ElementChild'
```

---

## Import Style

### Import Order (blank line between each group)

```
1. 'use client' (if needed)
2. React
3. External libraries (radix-ui, class-variance-authority, etc.)
4. #/ internal imports
5. Icon imports (lucide-react)
```

### Alias Rules

- **ALWAYS use `#/` aliases** for cross-directory imports
- **Exception**: Same-directory relative imports are fine (e.g., `./shimmer` within `elements/ai/`)
- **Radix imports**: Always use `as Primitive` pattern:
  ```tsx
  import { Dialog as DialogPrimitive } from 'radix-ui'
  import { Tabs as TabsPrimitive } from 'radix-ui'
  ```
- **Exception**: `Slot` is imported directly (not aliased):
  ```tsx
  import { Slot } from 'radix-ui'
  ```
- **@base-ui/react** imports: Only in `combobox.tsx`:
  ```tsx
  import { Combobox as ComboboxPrimitive } from '@base-ui/react'
  ```

### Type Imports

Use `import type` for type-only imports:

```tsx
import type { ComponentProps, HTMLAttributes, ReactElement } from 'react'
import { type VariantProps } from 'class-variance-authority'
```

---

## Code Patterns

### Template: Simple Presentational Component

```tsx
import * as React from 'react'
import { cn } from '#/lib/utils'

function Kbd({ className, ...props }: React.ComponentProps<'kbd'>) {
  return (
    <kbd
      data-slot="kbd"
      className={cn('inline-flex h-5 items-center rounded-sm bg-muted px-1 text-xs', className)}
      {...props}
    />
  )
}

export { Kbd }
```

### Template: CVA Component with Variants

```tsx
import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'

import { cn } from '#/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-all',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/80',
        outline: 'border border-border bg-background hover:bg-muted',
        ghost: 'hover:bg-muted',
      },
      size: {
        default: 'h-9 gap-1.5 px-2.5',
        sm: 'h-8 gap-1 px-2.5',
        lg: 'h-10 gap-1.5 px-2.5',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button'
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
```

### Template: Compound Component Family (Radix Wrapper)

```tsx
'use client'

import * as React from 'react'
import { Dialog as DialogPrimitive } from 'radix-ui'

import { cn } from '#/lib/utils'
import { XIcon } from 'lucide-react'

function Dialog({ ...props }: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Content
      data-slot="dialog-content"
      className={cn('fixed top-1/2 left-1/2 z-50 grid w-full -translate-1/2 gap-6', className)}
      {...props}
    >
      {children}
      <DialogPrimitive.Close asChild>
        <XIcon />
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="dialog-header" className={cn('flex flex-col gap-2', className)} {...props} />
  )
}

export { Dialog, DialogContent, DialogHeader }
```

### Template: Context Provider (Elements)

```tsx
'use client'

import { createContext, useContext, useState, useMemo, useCallback } from 'react'
import type { ComponentProps } from 'react'

import { cn } from '#/lib/utils'

// Context
interface ElementContextValue {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}
const ElementContext = createContext<ElementContextValue | null>(null)

// Guard hook
const useElement = () => {
  const context = useContext(ElementContext)
  if (!context) throw new Error('Element children must be used within Element')
  return context
}

// Props
export type ElementProps = ComponentProps<'div'>

export const Element = ({ className, children, ...props }: ElementProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const contextValue = useMemo<ElementContextValue>(
    () => ({ isOpen, setIsOpen }),
    [isOpen],
  )

  return (
    <ElementContext.Provider value={contextValue}>
      <div data-slot="element" className={cn(..., className)} {...props}>
        {children}
      </div>
    </ElementContext.Provider>
  )
}
Element.displayName = 'Element'
```

### 'use client' Rules

- **Components**: Add ONLY if the component uses React hooks, context, or browser APIs
  - ✅ Needs: `accordion`, `dialog`, `carousel`, `tabs`, `form`, `sidebar`, `chart`
  - ❌ Skip: `button`, `badge`, `card`, `input`, `kbd`, `spinner`, `skeleton`, `table`, `typography`
- **Elements**: ALL elements need `'use client'` (interactive AI chat components)

### Props Typing

```tsx
// Native elements
React.ComponentProps<'div'>
React.ComponentProps<'button'>
React.ComponentProps<'input'>

// Radix primitives
React.ComponentProps<typeof DialogPrimitive.Root>
React.ComponentProps<typeof DialogPrimitive.Content>

// With variants
React.ComponentProps<'button'> & VariantProps<typeof buttonVariants>

// Elements (prefer ComponentProps over HTMLAttributes)
import type { ComponentProps } from 'react'
ComponentProps<'div'>
```

### Class Merging

- **Always use `cn()`** — never string concatenation or template literals
- Rest props last: `cn(baseClasses, conditional, className)` where `className` is from `...props`
- Group classes logically: layout → visual → state → interactive

### Exports

- **NAMED exports only** — no `export default`
- Components: single `export { A, B, C }` block at file bottom
- Elements: inline `export const Foo = ...`
- **Export variant objects** alongside components: `export { Button, buttonVariants }`

---

## Error Handling

### Context Guard Hooks

Context hooks **MUST throw** if used outside their provider:

```tsx
const useMessageBranch = () => {
  const context = useContext(MessageBranchContext)
  if (!context) {
    throw new Error('MessageBranch components must be used within MessageBranch') // ✅
  }
  return context
}
```

Never silently return or use a fallback — the error tells the consumer they missed the provider.

### Field Errors

`FieldError` deduplicates errors by message and supports both children and error arrays:

```tsx
<FieldError errors={formState.errors.fieldName} />
```

Returns `null` if no content (no empty error divs).

---

## Logging

No centralized logging. No `console.log` in components. Logging is not part of this library's API.

---

## Testing & Stories

### Storybook Stories Pattern

```tsx
import type { Meta, StoryObj } from '@storybook/react'
import { ComponentName } from '#/components/component-name'

const meta: Meta<typeof ComponentName> = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof ComponentName>

export const Default: Story = {
  render: () => <ComponentName>Content</ComponentName>,
}

export const WithVariant: Story = {
  render: () => <ComponentName variant="outline">Content</ComponentName>,
}
```

### Story Conventions

- Title format: `Components/Name` or `Elements/AI/Name`
- Use `parameters: { layout: 'centered' }` by default
- One story per variant/state
- Stories in `src/stories/` mirror source structure
- **No automated tests exist** — stories serve as interactive documentation only

---

## Do's and Don'ts

### ✅ Do

- Use `function` keyword for components in `components/` directory
- Use `data-slot` on EVERY component/wrapper element
- Use `cn()` for ALL className merging
- Use `#/` aliases for cross-directory imports
- Use `as Primitive` pattern for Radix imports
- Export variant objects alongside components
- Export all sub-components from compound component families
- Set `displayName` on all element components
- Add `'use client'` when using hooks, context, or browser APIs
- Wrap context values in `useMemo`
- Throw in context guard hooks
- Use `export { ... }` block at bottom (components)

### ❌ Don't

- **Don't** use `export default` — named exports only
- **Don't** use relative paths across directories (`../components/button`)
- **Don't** use string concatenation for classes (`'foo ' + className`)
- **Don't** use `const` arrow functions for component declarations in `components/`
- **Don't** add `'use client'` to pure presentational components
- **Don't** import icons from anything other than `lucide-react`
- **Don't** add `@base-ui/react` imports — only `combobox.tsx` uses it
- **Don't** forget to add new files to `package.json` `"exports"` field
- **Don't** use `React.forwardRef` — only `typography.tsx` does this (legacy)
- **Don't** add new dependencies without considering existing ones first

### Project-Specific Rules

- **Radix UI** for all primitives except Combobox (use `@base-ui/react`)
- **No build step** — all code is consumed as `.tsx` source
- **`'use client'`** only on client components
- **All files must pass `bun run typecheck`** with zero errors
- **Format with `bun run format`** before committing
