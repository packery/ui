# AGENTS.md — @packery/ui

## What this project is

A **personal reusable code toolkit** published as `@packery/ui` on npm. Not just a UI library — it houses anything worth reusing across projects: React components, hooks, utilities, patterns, AI chat elements, CSS, icons, etc.

Two-tier architecture:

- **`src/components/`** — Universal UI primitives (button, dialog, form, table…)
- **`src/elements/<domain>/`** — Domain-specific compound patterns (currently `ai/` for chat)
- **`src/hooks/`**, **`src/lib/`**, **`src/icons/`**, **`src/themes/`** — Everything else reusable

Distributed via **named deep-import exports** from source. No build step — `noEmit: true`. Consumers import `.tsx` directly and bundle themselves.

**Repository**: https://github.com/packery/ui

---

## Before you write a single line of code

1. **Read CODE_STYLE.md** — Every pattern, template, and rule is there. If you skip this, you'll get the conventions wrong.
2. **Read ARCHITECTURE.md** — Understand where things go and why.
3. **Think before coding.** AI defaults to "just write it." Resist that. Consider:
   - Does this fit in `components/`, `elements/<domain>/`, `lib/`, or `hooks/`?
   - What does the consumer's import look like? Is that ergonomic?
   - Any new dependencies needed? Prefer what's already in the stack.
   - For elements: does this need a compound component family, or is a single component enough?
4. **Brainstorm before implementing** when the scope is more than a single file or introduces a new pattern.

---

## Hard rules (these are NOT negotiable)

### Imports

- **ALWAYS use `#/` aliases** for internal imports. Never relative paths across directories.
- Exception: same-directory relative imports (e.g., `./shimmer` from another AI element) are fine.
- Radix imports: `import { X as XPrimitive } from 'radix-ui'`
- `@base-ui/react` is ONLY for Combobox. For everything else, use `radix-ui`.
- Import order: React → external libs → `#/` internals → icons. Blank line between each group.

### Exports

- **NAMED exports only.** No `export default`. Ever.
- All exports in a single `export { ... }` block at file bottom.
- Export variant objects alongside their components (consumers need `VariantProps`).

### Components

- Use **`function` keyword** for component declarations. Not `const` arrow functions.
- Every component/wrapper element gets a **`data-slot="component-name"`** attribute. Use kebab-case for slot names.
- Merge classes with **`cn()`** — never string concatenation.
- **`'use client'`** directive at line 1 ONLY if the component uses React hooks, context, or browser APIs. Pure presentational components should NOT have it.
- Props typed via `React.ComponentProps<'element'>` or `ComponentProps<typeof Primitive>`.
- Context values passed to providers should be wrapped in `useMemo`.
- Context guard hooks must **throw** if used outside their provider — no silent returns.

### New component checklist

1. Create file: `src/components/<kebab-case>.tsx` or `src/elements/<domain>/<kebab-case>.tsx`
2. Follow the template from CODE_STYLE.md
3. Create story: `src/stories/ui/<kebab-case>.stories.tsx`
4. Verify exports are declared in `package.json` `exports` field
5. Run `bun run typecheck` — zero errors required
6. Run `bun run format`

---

## Library awareness (this ships to npm)

- **Dependencies are liability.** Before adding any new package, check if `radix-ui`, `lucide-react`, or an existing dep can do the job.
- **`radix-ui` (unified v2)** is the primary primitive library. `@base-ui/react` is only used for Combobox because Radix doesn't have one.
- **Peer dependencies** (`ai`, `streamdown`, `motion`, `react-hook-form`, `@tanstack/react-table`, `@dnd-kit`, `shadcn`, `use-stick-to-bottom`) must remain peer deps. Never move them to `dependencies`.
- **Missing dependency alert**: `@radix-ui/react-use-controllable-state` is imported by `reasoning.tsx` and `chain-of-thought.tsx` but is NOT listed in `package.json`. It works via hoisting but should be added to dependencies.
- New component files must be added to `package.json` → `"exports"` field. Otherwise consumers get a resolution error.
- The `"files"` field says `["dist", ...]` but there's no `dist`. This is fine for now (no build step, consumers use source). Don't add build tools unless explicitly asked.

---

## GitHub & CI

- **`.github/workflows/` exists but is empty.** Any CI added should include at minimum:
  - `bun run typecheck`
  - `bun run format --check`
- No automated tests exist yet. Storybook stories serve as interactive documentation, not testing.
- Conventional commits preferred: `feat(scope):`, `fix(scope):`, `refactor(scope):`, `docs(scope):`, `chore(scope):`

---

## Dev commands

```bash
bun run dev           # Storybook on http://localhost:6006
bun run typecheck     # tsc --noEmit (strict mode)
bun run format        # Prettier --write "src/**/*.{ts,tsx,css}"
bun run build:storybook  # Static Storybook build
```

---

## Project-specific notes

- `src/internal/` — empty directory reserved for components not exported publicly. Use for experimental or internal-only code.
- `TODO.md` — pending components. Keep it updated when planning new work.
- `components.json` — shadcn config. `style: "base-vega"`, `tailwind: v4`, `cssVariables: true`.
- Tailwind v4 with `@import 'shadcn/tailwind.css'`, `@import 'tw-animate-css'`, `@custom-variant dark`.
- Dark mode via `.dark` class (not media query).

---

## When `/init` or `/mindmodel` is run

These commands scan the project to generate/update documentation. They spawn multiple agents. This file (`AGENTS.md`) is read by those agents to understand:

1. **This is a library** — documentation must cover exports, peer deps, consumer-facing APIs.
2. **Two-tier architecture** — distinguish `components/` from `elements/`.
3. **No build, no server, no backend** — don't document things that don't exist (APIs, databases, deployment).
4. **AI models tend to hallucinate patterns** — if a doc claims a pattern exists, it MUST exist in the source code. No inventing conventions.

---

## Philosophy

This is not a generic open-source library. It's a **personal, curated toolkit**. Quality over quantity. Every addition should:

- Be something you'd actually copy into another project
- Follow the established patterns exactly (consistency > cleverness)
- Come with a Storybook story showing all variants/states
- Not introduce unnecessary dependencies or complexity

When in doubt, ask. Don't guess.
