# NavigationBar — Responsive Bottom Tab Bar / Navigation Rail

## Overview

Redesign `navigation-bar.tsx` as a **responsive navigation component** that renders as a
bottom tab bar on mobile (< 768px) and a navigation rail on desktop (≥ 768px).

The responsiveness is **CSS-driven** via Tailwind `md:` breakpoints. No JS viewport
detection needed for layout — the component uses `useIsMobile()` only for tooltip behavior.

## Architecture

```
NavigationBar (container + context provider)
├── NavigationBarItem (icon + label as children)
│   ├── Icon (passed as child)
│   └── Label <span> (responsive: shown mobile, sr-only desktop, tooltip on hover)
├── NavigationBarItem
├── ...
```

### Context

`NavigationBarContext` provides:

- `value: string | undefined` — currently active item
- `onValueChange: (value: string) => void` — selection handler

### State

Controlled/uncontrolled pattern (like `RadioGroup`):

- `value` / `defaultValue` → which item is active
- `onValueChange` → callback

## Layout

### Mobile (default, < 768px)

```
fixed bottom-0 inset-x-0 z-50
flex flex-row items-end justify-around
h-16
bg-background border-t
pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]
```

Items: `flex-col items-center justify-center gap-0.5 min-w-0 flex-1 py-2`

### Desktop (md: 768px+)

```
md:fixed md:inset-y-0 md:left-0 md:z-30
md:flex md:flex-col md:items-center md:justify-start md:gap-1
md:w-16 md:h-full
md:border-r md:border-t-0
md:pt-4
```

Items: `md:w-12 md:h-12 md:flex md:items-center md:justify-center md:rounded-xl md:py-0`

## Visual States

| State   | Mobile                                                   | Desktop                                         |
| ------- | -------------------------------------------------------- | ----------------------------------------------- |
| Default | `text-muted-foreground`                                  | `text-muted-foreground`                         |
| Active  | `text-primary`, indicator bar at top (`before:absolute`) | `bg-primary/10 text-primary`, indicator on left |
| Hover   | `hover:text-foreground`                                  | `hover:bg-muted`, tooltip shows label           |
| Focus   | `ring-2 ring-ring ring-offset-2`                         | same                                            |

### Active indicator

- **Mobile**: `before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-primary before:rounded-b-full`
- **Desktop**: `md:before:absolute md:before:inset-y-1 md:before:left-0.5 md:before:w-0.5 md:before:bg-primary md:before:rounded-full`

Both hidden by default, shown with `data-[active]:before:opacity-100` / `before:opacity-0`.

## Label Behavior

On desktop, labels are hidden (`sr-only`) but appear in a tooltip on hover
using Radix `Tooltip`. On mobile, labels are always visible.

Each `NavigationBarItem` wraps its children in:

- **Mobile**: plain content (icon + label visible)
- **Desktop**: `<TooltipProvider><Tooltip><TooltipTrigger>[icon]</TooltipTrigger><TooltipContent side="right">[label]</TooltipContent></Tooltip></TooltipProvider>`

The label text is extracted from children — specifically the text node after the icon.
Alternative: consumer passes `label` prop for the tooltip text.

## API

```tsx
import { NavigationBar, NavigationBarItem } from '#/components/navigation-bar'
```

```tsx
<NavigationBar defaultValue="home" onValueChange={handleChange}>
  <NavigationBarItem value="home" aria-label="Home" tooltip="Home">
    <HomeIcon className="size-5" />
    <span className="text-[10px] leading-tight">Home</span>
  </NavigationBarItem>
  <NavigationBarItem value="search" aria-label="Search" tooltip="Search">
    <SearchIcon className="size-5" />
    <span className="text-[10px] leading-tight">Search</span>
  </NavigationBarItem>
</NavigationBar>
```

### NavigationBar Props

```ts
interface NavigationBarProps extends React.ComponentProps<'nav'> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}
```

### NavigationBarItem Props

```ts
interface NavigationBarItemProps extends React.ComponentProps<'button'> {
  value: string
  tooltip?: string // label text for desktop tooltip
}
```

## Why Not Separate Label/Icon Components

Keeping it simple — the icon and label are just children. Separating them into
`NavigationBarLabel`/`NavigationBarIcon` sub-components would:

1. Add boilerplate for consumers (more nesting)
2. Duplicate what `children` already handles
3. Break the mental model ("just put an icon and some text")

The `tooltip` prop handles the desktop label case without extra components.

## What's NOT in MVP

- Rail expand/collapse (future: `expanded` prop)
- Floating action button slot
- Badge notification (use `<Badge>` as child)
- Animated transitions between mobile/desktop
- `NavigationBarGroup` / `NavigationBarSeparator`

## Conventions

- `'use client'` — uses `useState`, `createContext`, `useMemo`, `useIsMobile`
- `function` keyword, named exports, `export { }` block
- `data-slot="navigation-bar"` + `data-slot="navigation-bar-item"`
- `data-[active]` for active state styling
- `cn()` for class merging
- No new dependencies
- Icon via children — no hardcoded icons

## Story Coverage

- **Default**: 4 items, mobile viewport
- **ThreeItems**: 3 items, mobile viewport
- **FiveItems**: 5 items, mobile viewport
- **Desktop**: 4 items, desktop viewport (rail)
- **ActiveState**: shows active item highlighting
- **Controlled**: demonstrates controlled `value` prop
