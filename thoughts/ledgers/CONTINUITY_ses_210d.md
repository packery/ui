---
session: ses_210d
updated: 2026-05-03T18:56:36.730Z
---

# Session Summary

## Goal
Complete a deep audit of `/Users/daniel/github.com/Packery/ui/AGENTS.md` against actual source code, configuration, and project files — producing a detailed report with file:line references for every discrepancy.

## Constraints & Preferences
- Verify EVERY claim in AGENTS.md systematically: import rules, export rules, component patterns, package.json exports/missing deps, directory claims, CSS config, dev scripts
- For each issue: severity + exact correction needed with file:line references
- Sample 15+ component files from both `src/components/` and `src/elements/ai/`
- Check package.json dependencies, peerDependencies, exports field, imports field, files field
- Report both AGENTS.md rule violations AND missing rules that should exist

## Progress
### Done
- [x] Read and indexed AGENTS.md (all 250+ lines of hard rules, conventions, stack claims)
- [x] Read package.json — dependencies, peerDependencies, imports, exports, scripts, files, publishConfig
- [x] Read tsconfig.json — `noEmit: true`, `moduleResolution: "bundler"`, paths commented out
- [x] Read components.json — shadcn schema, `"css": "src/themes/globals.css"` (note: actual file is `global.css` without 's')
- [x] Read TODO.md — exists, lists `data-list.tsx`, `navigation-bar.tsx`, `toolbar.tsx`, `typography.tsx` sub-components
- [x] Cataloged all 58 `src/components/*.tsx`, 19 `src/elements/ai/*.tsx`, 1 `src/hooks/`, 1 `src/lib/`, 1 `src/themes/`
- [x] Verified `.github/workflows/` — exists but EMPTY (no workflows)
- [x] Verified `src/internal/` — exists but EMPTY (zero files)
- [x] Verified `CODE_STYLE.md` — exists at root
- [x] Verified `ARCHITECTURE.md` — exists at root
- [x] Sampled 15+ component files + 15+ AI element files for import/export/component rule compliance
- [x] Grepped for `export default` across all `src/**/*.{ts,tsx}` — stories use it (CSF required), source files don't
- [x] Grepped for `@radix-ui/react-use-controllable-state` — imported in `reasoning.tsx:3` and `chain-of-thought.tsx:3`, NOT in package.json, only in `dependency-analysis.json`
- [x] Grepped for `nanoid` — imported/used in `prompt-input.tsx:31,239,564,768`, NOT in package.json at all
- [x] Grepped for `@streamdown/*` — 8 imports across `reasoning.tsx` and `message.tsx`, present in peerDependencies ✅
- [x] Grepped for cross-directory relative imports (`../`) — 4 violations found in `src/examples/`, `src/stories/`, `src/icons/`
- [x] Checked `data-slot` presence in AI elements — only `plan.tsx` has them (8 matches), all other AI files lack them
- [x] Checked same-directory relative imports (`./`) in AI elements — 3 valid cases (`./shimmer`, `./code-block`) per rule

### In Progress
- [ ] Compiling final detailed audit report with issue severity/corrections by section
- [ ] Checking remaining claims: Tailwind v4 CSS config, package.json exports completeness, all missing peer deps from AGENTS.md list, `bun run dev/typecheck/format` against scripts

### Blocked
- (none)

## Key Decisions
- **Story files exempted from `export default` rule**: `export default meta` is required by Storybook CSF 3; all 58+ story files use it legitimately. This is an acceptable exception not documented in AGENTS.md.
- **AI elements exempt themselves from component rules**: Most `elements/ai/` files intentionally use `export const` arrow functions instead of `function` keyword, scattered inline exports instead of single blocks, and omit `data-slot` attributes. This appears to be an intentional divergence from `components/` patterns, but AGENTS.md does not document this exception.
- **`typography.tsx` is an anomaly**: It's the only `components/` file using `React.forwardRef` + `const` arrows instead of `function` keyword, and the only one missing `data-slot` attributes entirely. Likely a holdover that needs refactoring.

## Critical Context
### Confirmed Violations Found (preliminary)
1. **`nanoid` missing from dependencies** — imported/used in `prompt-input.tsx:31,239,564,768`, zero entries in package.json. SEVERE: breaks consumers.
2. **`@radix-ui/react-use-controllable-state` missing from dependencies** — imported in `reasoning.tsx:3`, `chain-of-thought.tsx:3`, only in `dependency-analysis.json` not package.json. HIGH.
3. **`typography.tsx` violates `function` keyword rule** — lines 5-167 use `const X = React.forwardRef((...))` pattern. HIGH.
4. **AI elements violate `function` keyword rule** — ALL 19 files use `export const ComponentName = ...` arrow functions (e.g., `message.tsx:21`, `reasoning.tsx:54`, `checkpoint.tsx:13`). HIGH.
5. **AI elements violate single export block rule** — ALL 19 files use scattered `export const`/`export type` inline declarations instead of `export { ... }` at bottom. HIGH.
6. **AI elements mostly lack `data-slot`** — only `plan.tsx` uses them (8 matches); 18 other AI files have zero `data-slot` attributes. HIGH.
7. **Import order violations in AI elements** — `reasoning.tsx:3` imports `@radix-ui/...` before React imports; `chain-of-thought.tsx:3-8` imports external/`#/`/icons before React. MEDIUM.
8. **Import order violations in components** — `dialog.tsx:8`, `accordion.tsx:7`, `combobox.tsx:14`, `sidebar.tsx:15` all lack blank line between `#/` internals and icon imports. MEDIUM.
9. **Cross-directory relative imports in examples** — `src/examples/dashboard/components/app-sidebar.tsx:50-51` uses `../../../components/` instead of `#/components/`. LOW (examples).
10. **Cross-directory relative imports in stories** — `src/stories/ui/accordion.stories.tsx:1`, `src/icons/social.stories.tsx:1` use `../../.storybook/preview` instead of `#/.storybook/preview`. LOW.
11. **`components.json` references `globals.css`** — line 8 says `"css": "src/themes/globals.css"` but actual file is `src/themes/global.css`. MEDIUM.
12. **AGENTS.md missing `tokenlens` from peer dep list** — used in `context.tsx:10`, in peerDependencies but not documented. LOW.
13. **AGENTS.md missing `@streamdown/*` from peer dep list** — 4 packages used in reasoning/message, not documented. LOW.
14. **form.tsx context values not wrapped in useMemo** — `FormFieldContext.Provider value={{ name: props.name }}` (line 37), `FormItemContext.Provider value={{ id }}` (form.tsx form-item). LOW.
15. **`.github/workflows/` empty** — AGENTS.md claims workflows exist but directory is empty. MEDIUM.

### Data/References
- All 77 source `.tsx` files in components + elements use `export default` zero times (stories excluded)
- All sampled `components/` files use `function` keyword, `cn()`, `data-slot`, relative same-directory imports okay — pattern is consistent
- AI elements follow different conventions (arrow functions, no data-slot, scattered exports) — pattern is consistently different from components
- `#/` import aliases resolve via `package.json` `imports` field (not tsconfig paths which are commented out) — works with `moduleResolution: "bundler"`
- `@streamdown/*`, `shiki`, `ai`, `use-stick-to-bottom`, `tokenlens`, `react-hook-form` — all peer deps used in source, correctly configured
- `motion` (framer-motion) used in `shimmer.tsx:5` from `motion/react`, correctly in peerDependencies
- `cmdk` used in command.tsx/combobox.tsx/model-selector.tsx, correctly in dependencies
- `class-variance-authority` + `clsx` + `tailwind-merge` — all in deps, utils.ts wraps them in `cn()`
- `date-fns` in deps — likely used but not confirmed in sampled files
- `nanoid` is the only completely missing dependency (not even in peerDeps)

## Next Steps
1. Verify remaining AGENTS.md claims: Tailwind v4 CSS config (global.css uses `@import 'tailwindcss'` + `tw-animate-css` + `shadcn/tailwind.css` — claims match), package.json exports completeness against actual files, `bun run dev/typecheck/format` scripts vs package.json
2. Compile final report organized by AGENTS.md section with severity and correction for each issue
3. Check for missing rules that SHOULD be in AGENTS.md (e.g., AI element exceptions, story export exceptions, `nanoid` explicit dependency requirement, `tokenlens` registration)
4. Verify AGENTS.md claim about `@base-ui/react` being "ONLY for Combobox" — check combobox.tsx imports path
5. Verify `recharts` dep vs chart.tsx usage
6. Check if any component in `.tsx` uses `React.forwardRef` besides typography.tsx

## File Operations
### Read
- `/Users/daniel/github.com/Packery/ui/.github/workflows/`
- `/Users/daniel/github.com/Packery/ui/AGENTS.md`
- `/Users/daniel/github.com/Packery/ui/TODO.md`
- `/Users/daniel/github.com/Packery/ui/components.json`
- `/Users/daniel/github.com/Packery/ui/package.json`
- `/Users/daniel/github.com/Packery/ui/src/components`
- `/Users/daniel/github.com/Packery/ui/src/components/accordion.tsx`
- `/Users/daniel/github.com/Packery/ui/src/components/button.tsx`
- `/Users/daniel/github.com/Packery/ui/src/components/combobox.tsx`
- `/Users/daniel/github.com/Packery/ui/src/components/dialog.tsx`
- `/Users/daniel/github.com/Packery/ui/src/components/empty.tsx`
- `/Users/daniel/github.com/Packery/ui/src/components/field.tsx`
- `/Users/daniel/github.com/Packery/ui/src/components/form.tsx`
- `/Users/daniel/github.com/Packery/ui/src/components/kbd.tsx`
- `/Users/daniel/github.com/Packery/ui/src/components/sidebar.tsx`
- `/Users/daniel/github.com/Packery/ui/src/components/spinner.tsx`
- `/Users/daniel/github.com/Packery/ui/src/components/tabs.tsx`
- `/Users/daniel/github.com/Packery/ui/src/components/typography.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/attachments.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/chain-of-thought.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/checkpoint.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/code-block.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/confirmation.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/context.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/conversation.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/inline-citation.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/message.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/model-selector.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/plan.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/prompt-input.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/queue.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/reasoning.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/shimmer.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/sources.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/suggestion.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/task.tsx`
- `/Users/daniel/github.com/Packery/ui/src/elements/ai/tool.tsx`
- `/Users/daniel/github.com/Packery/ui/src/hooks`
- `/Users/daniel/github.com/Packery/ui/src/hooks/use-mobile.ts`
- `/Users/daniel/github.com/Packery/ui/src/icons`
- `/Users/daniel/github.com/Packery/ui/src/internal`
- `/Users/daniel/github.com/Packery/ui/src/lib`
- `/Users/daniel/github.com/Packery/ui/src/lib/utils.ts`
- `/Users/daniel/github.com/Packery/ui/src/stories/ui`
- `/Users/daniel/github.com/Packery/ui/src/themes`
- `/Users/daniel/github.com/Packery/ui/src/themes/global.css`
- `/Users/daniel/github.com/Packery/ui/tsconfig.json`

### Modified
- (none)
