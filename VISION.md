# VISION.md — @packery/ui

**What I understand this project to be, after analyzing every file, every pattern,
and every architectural decision.**

---

## Identity

`@packery/ui` is a **personal, curated, reusable code toolkit** — not a generic
open-source component library. It houses anything worth reusing across projects:
React components, hooks, utilities, patterns, AI chat elements, CSS, icons, and
more.

It's published to npm so any project can `npm install @packery/ui` and import
exactly what it needs via deep-import paths. There is no build step — consumers
import `.tsx` source directly and bundle themselves.

This is not shadcn/ui. It started there, but it has evolved into something
fundamentally different: a **two-tier architecture** with universal primitives
at the bottom and domain-specific compound patterns on top.

---

## The Two-Tier Architecture

This is the key innovation. It's not just a flat list of components — there's a
deliberate hierarchy:

### Tier 1: Components (`src/components/`)

**Universal UI primitives.** These are the atoms and molecules — buttons, inputs,
dialogs, tables, forms. They're shadcn-style wrappers around Radix UI v2, styled
with Tailwind v4 and `class-variance-authority`. They don't know about any
specific domain. Any React project could use them.

Examples: `button`, `dialog`, `select`, `table`, `input-group`, `field`, `sidebar`, `tooltip`, `card`, `badge`, `popover`, `accordion`, `tabs`, `form`, `chart`

**Pattern**: Every component wraps exactly one Radix primitive (or is pure
presentational). Props are derived via `ComponentProps<typeof Primitive>`.
Variants use `cva()`. Every wrapper element gets `data-slot="name"`.

**Expected count**: ~57 files. One component per file. Stable and complete.

### Tier 2: Elements (`src/elements/<domain>/`)

**Domain-specific compound patterns built FROM components.** These are the
organisms and templates — conversation UIs, prompt inputs, tool displays,
streaming plan cards. They compose Tier 1 components into higher-level patterns
that solve specific domain problems.

Currently, only one domain exists: **`ai/`** — a complete AI chat UI suite.

**Pattern**: Every element is a **compound component family** — a namespace of
composable sub-components that share state via React Context. Think
`<Conversation>` + `<ConversationContent>` + `<ConversationEmptyState>`, not
`<Conversation variant="empty">`.

**Expected count**: 19 AI elements. More domains will be added as needed.

---

## The AI Element Suite — The Crown Jewel

The 19 AI elements in `src/elements/ai/` are the most sophisticated part of the
library. They form a complete toolkit for building AI chat interfaces:

| Category         | Elements                                                                                                  |
| ---------------- | --------------------------------------------------------------------------------------------------------- |
| **Conversation** | `conversation` (scroll management, empty state, download)                                                 |
| **Input**        | `prompt-input` (600+ lines: attachments, drag-drop, screenshot, validation, model selection, action menu) |
| **Messages**     | `message` (role-based, branches, actions, streaming response, toolbar)                                    |
| **Tool Use**     | `tool` (collapsible, status-aware: approval, streaming, output, error)                                    |
| **Reasoning**    | `reasoning` (collapsible, controllable state), `chain-of-thought`                                         |
| **Plans**        | `plan` (collapsible card, streaming shimmer, trigger pattern)                                             |
| **Sources**      | `sources`, `inline-citation` (carousel-based source browsing)                                             |
| **Code**         | `code-block` (syntax highlighting, language selection, copy)                                              |
| **Context**      | `context` (token usage, progress bar, hover card details)                                                 |
| **Model**        | `model-selector` (40+ providers, auto-logo from models.dev CDN)                                           |
| **UX**           | `confirmation`, `checkpoint`, `suggestion`, `queue`, `attachments`, `shimmer`, `task`                     |

Each element integrates with the **Vercel AI SDK** (`ai` package) via its
`UIMessage`, `FileUIPart`, `SourceDocumentUIPart`, `DynamicToolUIPart`, and
`ToolUIPart` types. Streaming markdown is rendered via `streamdown` with plugins
for CJK, code, math, and Mermaid diagrams.

---

## Design Philosophy

### Source-Distributed, Zero Build

There is no `dist/` directory. No bundler. No transpilation. The library is
distributed as raw TypeScript source with `noEmit: true`. Consumers import `.tsx`
files directly and handle bundling themselves. This is enabled by:

- `moduleResolution: "bundler"` — consumers' bundlers resolve TypeScript source
- `package.json` `"imports"` field — `#/components/button` maps to `src/components/button.tsx`
- `package.json` `"exports"` field — deep-import paths for every public file

This means: **no build step to maintain, no source maps to debug, no
dual-package hazard.** What you see in `src/` is exactly what consumers get.

### Radix UI v2, Not @base-ui/react

The library uses the **unified `radix-ui` v2 package** — a single import for all
Radix primitives. Only `combobox.tsx` uses `@base-ui/react` because Radix v2
doesn't have a Combobox primitive. This is a deliberate choice for consistency
and bundle size.

Import style: `import { Dialog as DialogPrimitive } from 'radix-ui'`
Exception: `Slot` from `radix-ui` is NOT aliased (used directly).

### Compound Components + Context

State is shared via React Context, not prop drilling. A compound family like
`PromptInput` uses `PromptInputController` context to let sub-components
(`PromptInputTextarea`, `PromptInputSubmit`, `PromptInputButton`) access shared
state without explicit props.

Context values are wrapped in `useMemo` to prevent unnecessary re-renders.
Guard hooks `throw` if used outside their provider — no silent failures.

### `data-slot` — Slot-Based Theming

Every component wrapper element gets a `data-slot="component-name"` attribute.
This enables CSS targeting by slot name, even through portal boundaries. It's
the foundation for a theming system where consumers can style components by slot
without knowing internal DOM structure.

This convention applies to ALL components. AI elements currently lag behind
(only `plan.tsx` has them), but the intent is universal.

### Named Exports, `function` Keyword, Single Export Blocks

**In `components/`:** Every component uses `function` keyword (not `const`
arrows), has a single `export { ... }` block at the bottom, and never uses
`export default`.

**In `elements/`:** Convention diverges — uses `export const` arrows and inline
exports. This may be intentional (elements are different beasts) or a
convention that needs alignment. Either way, it's consistent within the domain.

**Exception:** `typography.tsx` uses `React.forwardRef` + `const` arrows, no
`data-slot`. This is acknowledged as legacy that needs refactoring.

---

## How It Grows

This is not a library that tries to have everything. It's a **library that
learns**. The process is:

1. Build something in a project
2. Realize it's reusable
3. Extract it into `@packery/ui`
4. Polish it to library quality (Storybook story, variants, `data-slot`, exports)
5. Publish

New domains (`elements/<domain>/`) are created when a project produces enough
related compound patterns to justify a category. Currently only `ai/` exists.
Future candidates might include dashboards, data tables, forms, or whatever you
build next that proves reusable.

`src/internal/` exists as a staging area — components that aren't ready for
public export but need a home within the library.

---

## What This Is NOT

- **Not a generic open-source library** — it doesn't need to satisfy everyone.
  It's curated for your use cases.
- **Not a design system** — it doesn't enforce a specific visual language. It
  provides primitives; consumers bring their own theme.
- **Not shadcn/ui compatible** — it started there but has diverged significantly
  (Tailwind v4, `#/` aliases, Radix v2, two-tier architecture, AI elements).
  Don't expect drop-in compatibility.
- **Not a framework** — it doesn't dictate project structure, routing, or data
  fetching. It's a component toolkit that integrates into any React project.
- **Not built** — there's no `dist/`, no build pipeline, no transpilation. The
  source IS the artifact.

---

## The Name

"Packery" suggests a place where things are packed, organized, and made ready
for use. That's exactly what this library does — it packs reusable code into a
coherent, importable toolkit. The `@packery/ui` scope on npm makes it clear this
is part of a larger Packery ecosystem.

---

## Current State (May 2026)

The library is young but substantial:

- **57 universal components** — covering inputs, layout, feedback, navigation, display
- **19 AI chat elements** — the most complete AI chat UI toolkit I've seen in open source
- **Zero tests** — Storybook is the primary dev and documentation environment
- **Zero CI** — `.github/workflows/` exists but is empty
- **2 missing dependencies** — `nanoid` and `@radix-ui/react-use-controllable-state` are used but not in `package.json`
- **1 legacy component** — `typography.tsx` needs refactoring to match current conventions

The foundation is solid. The architecture is sound. The patterns are consistent.
What's needed now is hardening: CI, tests, dependency hygiene, and bringing AI
elements up to full convention compliance (especially `data-slot`).

---

## The Bigger Picture

I believe the vision is: **a toolkit that grows with you.** Every project you
build deposits reusable patterns into `@packery/ui`. Over time, the library
becomes a reflection of your engineering taste — the patterns you've vetted, the
abstractions you trust, the code you'd reach for again.

The AI elements are the first proof of this vision. They started as a project
need and graduated into a first-class part of the library. Future domains will
follow the same path.

This is not a library you build and forget. It's a library you build BY using.
