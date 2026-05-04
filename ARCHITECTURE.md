# ARCHITECTURE.md — @packery/ui

## Overview

A **personal reusable React component toolkit** published as `@packery/ui` on npm. Houses UI primitives (buttons, dialogs, forms), AI chat elements, hooks, utilities, icons, and themes. Distributed via **named deep-import exports from source** — no build step. Consumers import `.tsx` directly and bundle themselves.

**Two-tier architecture**: `components/` (universal primitives) and `elements/<domain>/` (compound domain patterns, currently `ai/` for chat).

---

## Tech Stack

| Category      | Technology                                                        |
| ------------- | ----------------------------------------------------------------- |
| Runtime       | **Bun** (package manager & scripts)                               |
| Language      | **TypeScript 6** (strict, `noEmit`)                               |
| UI Framework  | **React 19**                                                      |
| Styling       | **Tailwind CSS v4** + `tw-animate-css` + shadcn/tailwind.css      |
| Primitives    | **Radix UI v2** (37 components), **@base-ui/react** (1: combobox) |
| Variants      | **class-variance-authority** (CVA)                                |
| Class merging | `clsx` + `tailwind-merge` → `cn()`                                |
| Forms         | **react-hook-form** (peer dep) + `zod` v4                         |
| Animation     | **motion** (peer dep, formerly Framer Motion)                     |
| Charts        | **recharts** v3.8                                                 |
| Dev/Preview   | **Storybook 10** (Vite-based)                                     |
| Formatting    | **Prettier**                                                      |

**Key peer dependencies**: `ai` (Vercel AI SDK), `streamdown`, `@tanstack/react-table`, `@dnd-kit`, `motion`, `react-hook-form`, `shadcn`.

---

## Directory Structure

```
@packery/ui/
├── src/
│   ├── components/          # 58 universal UI primitives (one file per component)
│   │   ├── button.tsx       # Button with CVA (7 variants × 8 sizes)
│   │   ├── dialog.tsx       # Radix Dialog wrapper (10 sub-components)
│   │   ├── sidebar.tsx      # Largest component (24 exports, ~430 lines)
│   │   ├── field.tsx        # Form field layout (10 sub-components)
│   │   ├── table.tsx        # Native HTML table wrapper (8 sub-components)
│   │   ├── chart.tsx        # Recharts wrapper with theme CSS injection
│   │   ├── combobox.tsx     # ONLY component using @base-ui/react
│   │   └── ...              # 51 more: accordion, badge, card, select, etc.
│   │
│   ├── elements/ai/         # Domain-specific compound components (AI chat)
│   │   ├── message.tsx      # Chat message + branching (15 exports)
│   │   ├── conversation.tsx # Message list + auto-scroll
│   │   ├── prompt-input.tsx # AI prompt input with attachments
│   │   ├── reasoning.tsx    # Collapsible reasoning display
│   │   ├── chain-of-thought.tsx  # Multi-step reasoning visualization
│   │   ├── code-block.tsx   # Syntax-highlighted code blocks
│   │   ├── shimmer.tsx      # Text loading shimmer (motion-based)
│   │   ├── sources.tsx      # Source citation display
│   │   ├── model-selector.tsx
│   │   ├── context.tsx      # Token usage context display
│   │   ├── task.tsx, tool.tsx, plan.tsx, queue.tsx
│   │   ├── attachments.tsx, confirmation.tsx
│   │   ├── checkpoint.tsx, suggestion.tsx
│   │   └── inline-citation.tsx
│   │
│   ├── hooks/               # Shared React hooks
│   │   └── use-mobile.ts    # Mobile breakpoint detection (768px)
│   │
│   ├── lib/                 # Shared utilities
│   │   └── utils.ts         # cn() — Tailwind class merge utility
│   │
│   ├── icons/               # Custom Lucide-based icons
│   │   └── social.tsx       # Instagram, Twitter/X, GitHub, LinkedIn
│   │
│   ├── themes/              # CSS and design tokens
│   │   └── global.css       # Tailwind v4 imports, OKLCH tokens, dark mode
│   │
│   ├── assets/              # Static assets (images, SVGs for Storybook)
│   │
│   ├── stories/             # Storybook stories (mirrors source structure)
│   │   ├── ui/              # 50+ component stories
│   │   └── elements/ai/     # 19 element stories
│   │
│   ├── examples/            # Full-page example compositions
│   │   └── dashboard/       # Dashboard example using sidebar, charts, table
│   │
│   └── internal/            # Reserved for non-public code (currently empty)
│
├── .storybook/              # Storybook config
│   ├── main.tsx             # Framework config, Vite aliases
│   └── preview.tsx          # Global decorators, dark mode, TooltipProvider
│
├── components.json          # shadcn config (style: "base-vega")
├── tsconfig.json            # TypeScript strict mode, bundler resolution
├── package.json             # Dependencies, exports map, prettier config
└── postinstall.js           # TooltipProvider reminder message
```

---

## Core Components

### Component Architecture

Every component in `src/components/` follows this structure:

1. **Primitive wrapping** — wraps Radix UI or native HTML element
2. **Compound sub-components** — exported as a family (e.g., `Dialog`, `DialogContent`, `DialogTrigger`)
3. **CVA variants** — `cva()` for variant/size combinations (12 components)
4. **`cn()` class merging** — every component uses `cn()` for className merging
5. **`data-slot` attributes** — every component element gets `data-slot="component-name"`
6. **Single export block** — `export { A, B, C }` at bottom

### Primitive Library Usage

| Library                    | Count | Components                                                                                                                                                                                                                                                                                                 |
| -------------------------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Radix UI**               | 37    | accordion, alert-dialog, aspect-ratio, avatar, checkbox, collapsible, context-menu, dialog, direction, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, sheet, slider, switch, tabs, toggle, toggle-group, tooltip + Slot usage |
| **@base-ui/react**         | 1     | combobox (only component using base-ui — Radix has no Combobox)                                                                                                                                                                                                                                            |
| **react-day-picker**       | 1     | calendar                                                                                                                                                                                                                                                                                                   |
| **cmdk**                   | 1     | command                                                                                                                                                                                                                                                                                                    |
| **embla-carousel-react**   | 1     | carousel                                                                                                                                                                                                                                                                                                   |
| **recharts**               | 1     | chart                                                                                                                                                                                                                                                                                                      |
| **vaul**                   | 1     | drawer                                                                                                                                                                                                                                                                                                     |
| **react-resizable-panels** | 1     | resizable                                                                                                                                                                                                                                                                                                  |
| **input-otp**              | 1     | input-otp                                                                                                                                                                                                                                                                                                  |
| **sonner**                 | 1     | sonner (toasts)                                                                                                                                                                                                                                                                                            |
| **No primitives**          | 12    | alert, breadcrumb, card, empty, input, kbd, native-select, pagination, skeleton, spinner, table, textarea, typography                                                                                                                                                                                      |

### CVA Usage (12 components)

| Component          | CVA Name                                              | Variants                                          |
| ------------------ | ----------------------------------------------------- | ------------------------------------------------- |
| `button.tsx`       | `buttonVariants`                                      | variant (6) × size (8)                            |
| `badge.tsx`        | `badgeVariants`                                       | variant (6)                                       |
| `toggle.tsx`       | `toggleVariants`                                      | variant (2) × size (3)                            |
| `toggle-group.tsx` | (reuses `toggleVariants`)                             | —                                                 |
| `tabs.tsx`         | `tabsListVariants`                                    | variant (2: default, line)                        |
| `field.tsx`        | `fieldVariants`                                       | orientation (3: vertical, horizontal, responsive) |
| `button-group.tsx` | `buttonGroupVariants`                                 | orientation (2)                                   |
| `input-group.tsx`  | `inputGroupAddonVariants`, `inputGroupButtonVariants` | align (4), size (4)                               |
| `item.tsx`         | `itemVariants`, `itemMediaVariants`                   | variant (3) × size (3), variant (3)               |
| `empty.tsx`        | `emptyMediaVariants`                                  | variant (2)                                       |
| `alert.tsx`        | `alertVariants`                                       | variant (2)                                       |
| `sidebar.tsx`      | `sidebarMenuButtonVariants`                           | variant (2) × size (3)                            |

### Context Providers (6 components)

| Component          | Hook                     | Guard Behavior                       |
| ------------------ | ------------------------ | ------------------------------------ |
| `sidebar.tsx`      | `useSidebar()`           | Throws if outside provider           |
| `form.tsx`         | `useFormField()`         | Throws if outside FormField          |
| `carousel.tsx`     | `useCarousel()`          | Throws if outside provider           |
| `chart.tsx`        | `useChart()`             | (via ChartContext)                   |
| `toggle-group.tsx` | (via ToggleGroupContext) | Context for variant/size to children |
| `field.tsx`        | (no guard hook)          | Uses `group/field` Tailwind pattern  |

---

## Elements (AI Domain)

The `src/elements/ai/` directory contains **compound component families** for AI chat interfaces. These differ from `components/` structurally:

| Trait          | `components/`                 | `elements/ai/`                             |
| -------------- | ----------------------------- | ------------------------------------------ |
| Declaration    | `function Foo() {}`           | `export const Foo = () =>`                 |
| Export style   | Single `export {}` at bottom  | Inline `export const`                      |
| `displayName`  | None                          | Always set                                 |
| Context        | Rare (6 components)           | Frequent (6 of 19 elements)                |
| Sub-components | 2-20 per file                 | 3-15 per file                              |
| Props typing   | `React.ComponentProps<'div'>` | Both `ComponentProps` and `HTMLAttributes` |
| `memo()` usage | Never                         | Yes (Shimmer, MessageResponse)             |

### Element Catalog

| Element                | Purpose                            | Hooks Used                                                    | Context                 | `use client` |
| ---------------------- | ---------------------------------- | ------------------------------------------------------------- | ----------------------- | ------------ |
| `message.tsx`          | Chat message display + branching   | useState, useCallback, useContext, useMemo, useEffect, memo   | `MessageBranchContext`  | ✅           |
| `conversation.tsx`     | Message list with auto-scroll      | useRef, useEffect, useCallback                                | —                       | ✅           |
| `prompt-input.tsx`     | AI prompt input with attachments   | useState, useRef, useCallback, useEffect                      | —                       | ✅           |
| `reasoning.tsx`        | Collapsible AI reasoning display   | useState, useCallback, useContext, useMemo, useEffect, useRef | `ReasoningContext`      | ✅           |
| `chain-of-thought.tsx` | Multi-step reasoning with progress | useState, useContext, useMemo                                 | `ChainOfThoughtContext` | ✅           |
| `code-block.tsx`       | Syntax-highlighted code blocks     | useState, useCallback                                         | —                       | ✅           |
| `shimmer.tsx`          | Animated loading text              | useMemo, memo                                                 | —                       | ✅           |
| `sources.tsx`          | Collapsible source citations       | —                                                             | —                       | ✅           |
| `context.tsx`          | Token usage + model display        | useContext, useState, useRef                                  | `ContextContext`        | ✅           |
| `task.tsx`             | Task status display                | useState                                                      | —                       | ✅           |
| `tool.tsx`             | Tool invocation display            | —                                                             | —                       | ✅           |
| `plan.tsx`             | Plan display                       | useState                                                      | —                       | ✅           |
| `queue.tsx`            | Queue display                      | —                                                             | —                       | ✅           |
| `model-selector.tsx`   | Model selector dropdown            | useState, useCallback                                         | —                       | ✅           |
| `attachments.tsx`      | File attachments display           | —                                                             | —                       | ✅           |
| `confirmation.tsx`     | User confirmation dialog           | useState, useCallback                                         | —                       | ✅           |
| `checkpoint.tsx`       | Checkpoint display                 | —                                                             | —                       | ✅           |
| `suggestion.tsx`       | Suggestion chips                   | —                                                             | —                       | ✅           |
| `inline-citation.tsx`  | Inline citations with carousel     | useState, useCallback                                         | —                       | ✅           |

---

## Data Flow

### How Components Compose

```
Consumer Application
  └─> @packery/ui deep import
       ├── import { Button } from '@packery/ui/components/button'
       ├── import { Dialog, DialogContent } from '@packery/ui/components/dialog'
       └── import { Message, MessageContent } from '@packery/ui/elements/ai/message'
            │
            ▼
       Component tree:
       <Dialog>                    ← Radix Dialog.Root wrapper
         <DialogContent>           ← Radix Dialog.Content + custom overlay
           <Field orientation="vertical">
             <FieldLabel>          ← Wraps Label component
               <FieldTitle>Label</FieldTitle>
             </FieldLabel>
             <Input />             ← Native <input> with data-slot
             <FieldDescription>    ← Styled <p>
             <FieldError errors={formErrors} />  ← Deduped error messages
           </Field>
           <DialogFooter>
             <Button variant="outline">Cancel</Button>
             <Button>Save</Button>
           </DialogFooter>
         </DialogContent>
       </Dialog>
```

### Import Resolution

Consumers use deep-import paths matching `package.json` exports:

```typescript
import { Button } from '@packery/ui/components/button'
import { Message } from '@packery/ui/elements/ai/message'
import { cn } from '@packery/ui/lib/utils'
import { useIsMobile } from '@packery/ui/hooks/use-mobile'
```

Internally, all cross-directory imports use `#/` aliases:

```typescript
import { cn } from '#/lib/utils'
import { Button } from '#/components/button'
```

---

## External Integrations

| Integration                  | Used By                        | Type       |
| ---------------------------- | ------------------------------ | ---------- |
| **Radix UI v2**              | 37 components                  | dependency |
| **@base-ui/react**           | combobox only                  | dependency |
| **lucide-react**             | Icons throughout               | dependency |
| **class-variance-authority** | 12 components                  | dependency |
| **tailwind-merge**           | cn() utility                   | dependency |
| **cmdk**                     | command.tsx                    | dependency |
| **react-day-picker**         | calendar.tsx                   | dependency |
| **embla-carousel-react**     | carousel.tsx                   | dependency |
| **recharts**                 | chart.tsx                      | dependency |
| **vaul**                     | drawer.tsx                     | dependency |
| **react-resizable-panels**   | resizable.tsx                  | dependency |
| **input-otp**                | input-otp.tsx                  | dependency |
| **sonner**                   | sonner.tsx                     | dependency |
| **next-themes**              | sonner.tsx (theme detection)   | dependency |
| **zod**                      | form validation schemas        | dependency |
| **react-hook-form**          | form.tsx                       | peer dep   |
| **ai** (Vercel AI SDK)       | elements/ai/\*                 | peer dep   |
| **streamdown**               | message.tsx (MessageResponse)  | peer dep   |
| **motion**                   | shimmer.tsx                    | peer dep   |
| **@tanstack/react-table**    | examples/dashboard/data-table  | peer dep   |
| **@dnd-kit**                 | (peer dep, not currently used) | peer dep   |
| **shadcn**                   | (peer dep, CLI tool)           | peer dep   |

---

## Configuration

### TypeScript (`tsconfig.json`)

- **`strict: true`** — full strict mode
- **`noEmit: true`** — no build output; consumers import `.tsx` source
- **`moduleResolution: "bundler"`** — for `#/` imports
- **`verbatimModuleSyntax: true`** — enforces `import type`
- **`noUncheckedIndexedAccess: true`** — catches undefined array access

### Package Exports (`package.json`)

All source directories mapped via `"exports"` field for consumer deep imports:

```
./components/* → ./src/components/*.tsx
./elements/*   → ./src/elements/*.tsx
./hooks/*      → ./src/hooks/*.ts
./lib/*        → ./src/lib/*.ts
./icons/*      → ./src/icons/*.tsx
./themes/*     → ./src/themes/*.css
```

### Internal Aliases (`package.json` `imports`)

```
#/components/* → ./src/components/*.tsx
#/elements/*   → ./src/elements/*.tsx
#/hooks/*      → ./src/hooks/*.ts
#/lib/*        → ./src/lib/*.ts
#/icons/*      → ./src/icons/*.tsx
#/themes/*     → ./src/themes/*.css
```

### Styling (`src/themes/global.css`)

- **Tailwind v4** via `@import 'tailwindcss'`
- **shadcn/tailwind.css** for design tokens
- **tw-animate-css** for animation utilities
- **Dark mode** via `.dark` class selector (`@custom-variant dark (&:is(.dark *))`)
- **OKLCH color space** for all design tokens
- CSS custom properties for theming: `--background`, `--foreground`, `--primary`, `--radius`, etc.

### shadcn Config (`components.json`)

- Style: `"base-vega"`
- Tailwind v4, CSS variables enabled
- Icon library: lucide

### Prettier

- Single quotes, no semicolons, trailing commas, 100 char width, 2-space tabs

---

## Build & Development

### No Build Step

This package uses `noEmit: true`. Consumers import TypeScript source directly. There is no `dist/` directory.

### Commands

```bash
bun run dev              # Start Storybook on port 6006
bun run typecheck        # TypeScript check (tsc --noEmit)
bun run format           # Prettier format src/**/*.{ts,tsx,css}
bun run build:storybook  # Build static Storybook site
```

### Storybook

- **Framework**: `@storybook/react-vite`
- **Config**: `.storybook/main.tsx` (Vite aliases for `#/` imports), `.storybook/preview.tsx`
- **Addons**: a11y, docs (autodocs enabled)
- **Stories location**: `src/stories/ui/` and `src/stories/elements/ai/`
- **Decorators**: Wraps all stories in `<TooltipProvider>`, manages dark/light theme class on `<html>`

### CI

- `.github/workflows/` exists but is empty. Recommended: `bun run typecheck` + `bun run format --check`.
