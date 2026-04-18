# Storybook Story Coverage Rollout Plan

## Snapshot

- Total components: **54**
- Existing story files: **21**
- Missing stories: **33**
- Reference quality bar: `src/components/button.stories.tsx`
- Rule: **shallow prop-matrix stories are not enough**. New stories must show realistic usage, not just prop permutations.

## Rationale for rollout order

Start with the lightest primitives and wrappers to lock the story format, naming, docs tone, and composed-example pattern from `button.stories.tsx`. Next, cover form and navigation building blocks that other stories will reuse. Then move to stateful compound controls, followed by portals/overlays, and finish with integration-heavy components that need decorators, fixed demo data, or more Storybook-specific setup.

## Execution model

- Create one file per missing component at `src/components/<component>.stories.tsx`.
- Parallelize freely **within** a phase; gate the next phase on a clean Storybook build.
- Verification after each phase: `bun run build-storybook`
- Extra smoke check for phases 3-5: run `bun run dev` and manually open the new stories.

## Reusable story quality checklist (derived from `button.stories.tsx`)

1. Match the `button.stories.tsx` meta shape: `title`, `component`, `tags: ['autodocs']`, intentional `layout`, focused `argTypes`, and useful default `args`.
2. Use action spies with `fn()` for interactive callbacks when the component emits user actions.
3. Include a **default story** plus scenario stories for the meaningful variants, sizes, and states.
4. Use `render` stories whenever the component is compound, needs sibling primitives, needs fixed container sizing, or needs provider/decorator setup.
5. Include realistic states such as disabled, destructive, loading, selected, empty, with-icon, with-label, error, overflow, or responsive behavior when relevant.
6. Add short JSDoc story descriptions that explain **when to use** the scenario, not just what prop changed.
7. Hide noisy or non-doc-friendly controls (`asChild`, refs, implementation-only props, or similar) the way `button.stories.tsx` hides `asChild`.
8. Keep demos deterministic: fixed dimensions, fixed sample data, no network, no random dates, no unstable timers.
9. For portal/provider components, include the required wrapper/decorator so the story behaves like the real component.
10. Every file must contain at least one **composed, scenario-driven** story. A shallow prop matrix by itself is incomplete.

## Existing story upgrades to do before/during rollout

### Upgrade before Phase 2

1. `src/components/input.stories.tsx`
2. `src/components/textarea.stories.tsx`
3. `src/components/checkbox.stories.tsx`
4. `src/components/switch.stories.tsx`
5. `src/components/badge.stories.tsx`

These are currently the clearest examples of simple stories that need to move from prop coverage to scenario coverage. They should become the reference set for `field`, `input-group`, `native-select`, `select`, `combobox`, and related stories.

### Upgrade during rollout

6. `src/components/slider.stories.tsx`
7. `src/components/progress.stories.tsx`
8. `src/components/toggle.stories.tsx`
9. `src/components/separator.stories.tsx`
10. `src/components/spinner.stories.tsx`
11. `src/components/label.stories.tsx`
12. `src/components/skeleton.stories.tsx`

## Phase 1 — Foundational primitives and wrappers

**Goal:** establish the non-matrix story pattern on the easiest components.

**Create:**

- `src/components/alert.stories.tsx`
- `src/components/aspect-ratio.stories.tsx`
- `src/components/button-group.stories.tsx`
- `src/components/card.stories.tsx`
- `src/components/direction.stories.tsx`
- `src/components/empty.stories.tsx`
- `src/components/item.stories.tsx`

**Coverage focus:** default usage, contextual layout, and at least one composed example that shows the component inside realistic content instead of in isolation.

**Acceptance criteria:**

- All 7 story files exist and render in Storybook.
- Each file includes a default story and at least one composed scenario story.
- None of the files are only variant/prop matrices.
- `bun run build-storybook` passes.

## Phase 2 — Lightweight form and navigation composition

**Goal:** lock the field/input/navigation patterns used by the rest of the library.

**Create:**

- `src/components/breadcrumb.stories.tsx`
- `src/components/field.stories.tsx`
- `src/components/input-group.stories.tsx`
- `src/components/input-otp.stories.tsx`
- `src/components/native-select.stories.tsx`
- `src/components/pagination.stories.tsx`
- `src/components/select.stories.tsx`
- `src/components/toggle-group.stories.tsx`

**Coverage focus:** labels, descriptions, errors, grouped actions, selected states, and realistic navigation/form layouts.

**Acceptance criteria:**

- Stories show full user-facing composition rather than bare controls.
- Disabled, invalid, and selected states are covered where relevant.
- Upgraded `input` / `textarea` / `checkbox` / `switch` patterns are reused.
- `bun run build-storybook` passes.

## Phase 3 — Stateful compound controls

**Goal:** cover components that need realistic content, fixed dimensions, or visible state changes.

**Create:**

- `src/components/calendar.stories.tsx`
- `src/components/combobox.stories.tsx`
- `src/components/navigation-menu.stories.tsx`
- `src/components/resizable.stories.tsx`
- `src/components/scroll-area.stories.tsx`
- `src/components/table.stories.tsx`

**Coverage focus:** realistic sample data, overflow, keyboard/focus states, and full slot composition.

**Acceptance criteria:**

- Each file has at least one scenario story that makes the stateful behavior obvious without manual arg tweaking.
- Data-heavy stories use fixed sample data and fixed dimensions.
- The stories are manually spot-checked in `bun run dev` after `bun run build-storybook` passes.

## Phase 4 — Overlays, portals, and menu systems

**Goal:** standardize trigger/content/dismiss stories before tackling app-shell integrations.

**Create:**

- `src/components/alert-dialog.stories.tsx`
- `src/components/command.stories.tsx`
- `src/components/context-menu.stories.tsx`
- `src/components/dialog.stories.tsx`
- `src/components/drawer.stories.tsx`
- `src/components/dropdown-menu.stories.tsx`
- `src/components/hover-card.stories.tsx`
- `src/components/sheet.stories.tsx`

**Coverage focus:** trigger + content + dismiss path, grouped menu items, destructive flows, checkbox/radio/submenu states where supported, and realistic dialog/drawer/sheet tasks.

**Acceptance criteria:**

- Every overlay/menu story demonstrates a real task flow, not just an open shell.
- Portal content renders correctly in Storybook without manual setup by the reviewer.
- The addon a11y panel is reviewed for the new overlay stories.
- `bun run build-storybook` passes.

## Phase 5 — Integration-heavy and app-shell stories

**Goal:** finish with the components most likely to need decorators, providers, or special demo harnesses.

**Create:**

- `src/components/carousel.stories.tsx`
- `src/components/chart.stories.tsx`
- `src/components/sidebar.stories.tsx`
- `src/components/sonner.stories.tsx`

**Coverage focus:** deterministic sample data, provider/decorator setup, fixed containers, and realistic app-shell behavior.

**Acceptance criteria:**

- `carousel` shows slides plus controls/orientation.
- `chart` uses fixed sample data with tooltip/legend coverage.
- `sidebar` shows at least expanded/collapsed and one mobile or inset/floating variant.
- `sonner` uses a stable trigger-driven demo wrapper instead of relying on ad hoc manual clicks outside the story.
- `bun run build-storybook` passes and all 4 stories are manually smoke-tested in `bun run dev`.

## Done definition

- Coverage moves from **21** story files to **54** story files.
- All **33** missing components have story files.
- The priority upgrades for existing shallow stories are complete.
- `src/components/button.stories.tsx` remains the quality bar.
- Any story that is only a shallow prop matrix is considered incomplete and should not be counted as done.
