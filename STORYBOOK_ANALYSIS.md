# Storybook Pattern Analysis & Rollout Plan

**Status**: 21 of 55 components have stories (38% coverage)  
**Analysis Date**: 2026-04-18  
**Reference Pattern**: `src/components/button.stories.tsx`

---

## 1. Pattern Groups & Shared Story Templates

### Group A: Single-Element Form Controls (SIMPLE)

**Pattern**: Args-only, no render functions needed  
**Complexity**: ⭐ (5-10 min per component)  
**Reference**: `badge.stories.tsx`, `spinner.stories.tsx`

**Current members** (7):

- checkbox
- switch
- slider
- progress
- spinner
- skeleton
- avatar

**Template structure**:

```typescript
const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    // variant, size, disabled, etc.
  },
  args: {
    /* defaults */
  },
}

export const Default: Story = {}
export const Variant1: Story = { args: { variant: 'variant1' } }
export const Disabled: Story = { args: { disabled: true } }
```

**Candidates for this pattern** (6):

- `aspect-ratio` - likely just className-based sizing
- `direction` - probably just prop variants
- `empty` - visual state variants
- `item` - simple list item wrapper
- `native-select` - HTML select wrapper
- `sonner` - toast notification (may need decorator)

---

### Group B: Text Input Variants (SIMPLE)

**Pattern**: Input-like components with type/state variants  
**Complexity**: ⭐ (5-10 min per component)  
**Reference**: `input.stories.tsx`, `textarea.stories.tsx`

**Current members** (2):

- input
- textarea

**Template structure**:

```typescript
const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: [...] },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
  args: { placeholder: '...', className: 'w-64' },
}

export const Default: Story = {}
export const TypeVariant: Story = { args: { type: 'email' } }
export const Disabled: Story = { args: { disabled: true } }
export const Invalid: Story = { args: { 'aria-invalid': true } }
```

**Candidates for this pattern** (0):

- None identified - input/textarea cover this space

---

### Group C: Simple Visual Elements (SIMPLE)

**Pattern**: Styling-only components, minimal props  
**Complexity**: ⭐ (3-5 min per component)  
**Reference**: `badge.stories.tsx`, `separator.stories.tsx`, `kbd.stories.tsx`

**Current members** (4):

- badge
- separator
- kbd
- label (basic version)

**Template structure**:

```typescript
const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: [...] },
  },
  args: { children: 'Label text', variant: 'default' },
}

export const Default: Story = {}
export const Variant1: Story = { args: { variant: 'variant1' } }
```

**Candidates for this pattern** (0):

- None - badge/separator/kbd already cover this

---

### Group D: Form Groups with Labels (MEDIUM)

**Pattern**: Multi-part components requiring composition with Label  
**Complexity**: ⭐⭐ (15-20 min per component)  
**Reference**: `radio-group.stories.tsx`, `checkbox.stories.tsx` (WithLabel variant)

**Current members** (2):

- radio-group
- label (with composition)

**Template structure**:

```typescript
const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: { /* control props */ },
  args: { /* defaults */ },
}

export const Default: Story = {
  render: (args) => (
    <ComponentName {...args}>
      <Item id="item-1" />
      <Label htmlFor="item-1">Label</Label>
    </ComponentName>
  ),
}

export const Horizontal: Story = {
  render: (args) => (
    <ComponentName {...args} className="flex gap-4">
      {/* items */}
    </ComponentName>
  ),
}
```

**Candidates for this pattern** (3):

- `field` - form field wrapper with label
- `input-group` - input with prefix/suffix
- `toggle-group` - group of toggles (like radio-group)

**Note**: `button-group` and `input-otp` may need custom approaches

---

### Group E: Multi-Part Composites (COMPLEX)

**Pattern**: Components with multiple child parts, render functions required  
**Complexity**: ⭐⭐⭐ (25-40 min per component)  
**Reference**: `accordion.stories.tsx`, `tabs.stories.tsx`, `collapsible.stories.tsx`

**Current members** (3):

- accordion
- tabs
- collapsible

**Template structure**:

```typescript
const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: { /* control props */ },
  args: { /* defaults */ },
}

export const Default: Story = {
  render: (args) => (
    <ComponentName {...args}>
      <Part1>
        <Trigger>Title</Trigger>
        <Content>Content</Content>
      </Part1>
      <Part2>
        <Trigger>Title 2</Trigger>
        <Content>Content 2</Content>
      </Part2>
    </ComponentName>
  ),
}

export const Variant: Story = {
  render: (args) => (
    <ComponentName {...args} variant="variant">
      {/* items */}
    </ComponentName>
  ),
}
```

**Candidates for this pattern** (3):

- `breadcrumb` - list of breadcrumb items
- `pagination` - list of page buttons
- `navigation-menu` - menu with items/groups

---

### Group F: Popovers & Overlays (COMPLEX)

**Pattern**: Trigger + content components, may need decorators  
**Complexity**: ⭐⭐⭐ (25-35 min per component)  
**Reference**: `popover.stories.tsx`, `tooltip.stories.tsx`

**Current members** (2):

- popover
- tooltip (uses TooltipProvider decorator)

**Template structure**:

```typescript
const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Provider>
        <Story />
      </Provider>
    ),
  ],
}

export const Default: Story = {
  render: () => (
    <ComponentName>
      <Trigger asChild>
        <Button>Trigger</Button>
      </Trigger>
      <Content>Content</Content>
    </ComponentName>
  ),
}

export const Variant: Story = {
  render: () => (
    <div className="flex gap-4">
      {/* multiple examples */}
    </div>
  ),
}
```

**Candidates for this pattern** (6):

- `hover-card` - like popover but on hover
- `dropdown-menu` - menu trigger + items
- `context-menu` - right-click menu
- `sheet` - side panel/drawer
- `dialog` - modal dialog
- `alert-dialog` - confirmation dialog

---

### Group G: Buttons & Toggles (MEDIUM-COMPLEX)

**Pattern**: Variant/size matrix with icon examples  
**Complexity**: ⭐⭐ (20-30 min per component)  
**Reference**: `button.stories.tsx`, `toggle.stories.tsx`

**Current members** (2):

- button
- toggle

**Template structure**:

```typescript
const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: [...] },
    size: { control: 'select', options: [...] },
    disabled: { control: 'boolean' },
  },
  args: { /* defaults */ },
}

export const Default: Story = {}
export const Variant1: Story = { args: { variant: 'variant1' } }
export const WithIcon: Story = {
  render: (args) => (
    <ComponentName {...args}>
      <Icon /> Text
    </ComponentName>
  ),
}
export const Disabled: Story = { args: { disabled: true } }
```

**Candidates for this pattern** (1):

- `button-group` - group of buttons (may need custom layout)

---

## 2. Complexity Classification

### SIMPLE Components (3-10 min each)

**Total effort**: ~1-2 hours for all 6

1. **aspect-ratio** - Likely just className wrapper
2. **direction** - RTL/LTR prop variants
3. **empty** - Empty state visual
4. **item** - List item wrapper
5. **native-select** - HTML select wrapper
6. **sonner** - Toast notifications (may need decorator)

### MEDIUM Components (15-25 min each)

**Total effort**: ~2-3 hours for all 4

1. **field** - Form field with label composition
2. **input-group** - Input with prefix/suffix
3. **toggle-group** - Group of toggles
4. **button-group** - Group of buttons

### COMPLEX Components (25-50 min each)

**Total effort**: ~8-12 hours for all 23

**Breadcrumb-like** (multi-item lists):

- breadcrumb
- pagination
- navigation-menu

**Popover-like** (trigger + content):

- hover-card
- dropdown-menu
- context-menu
- sheet
- dialog
- alert-dialog

**Accordion-like** (multi-part composites):

- card (with header/content/footer)
- carousel (with slides)
- table (with rows/cells)

**Data/Complex**:

- calendar
- chart
- combobox
- command
- drawer
- menubar
- resizable
- scroll-area
- select
- sidebar

---

## 3. Recommended Rollout Order

### Phase 1: Quick Wins (SIMPLE) - Week 1

**Effort**: ~1-2 hours | **Impact**: +6 stories (27% → 38%)

1. `aspect-ratio` - 5 min
2. `direction` - 5 min
3. `empty` - 5 min
4. `item` - 5 min
5. `native-select` - 10 min
6. `sonner` - 15 min (may need decorator)

**Why first**: Establishes pattern, quick wins build momentum

---

### Phase 2: Medium Complexity (MEDIUM) - Week 1-2

**Effort**: ~2-3 hours | **Impact**: +4 stories (38% → 45%)

1. `field` - 20 min (reuse label composition pattern)
2. `input-group` - 20 min (similar to field)
3. `toggle-group` - 20 min (reuse radio-group pattern)
4. `button-group` - 25 min (custom layout needed)

**Why second**: Reuse patterns from Phase 1 + existing stories

---

### Phase 3: Complex - Multi-Item Lists (COMPLEX) - Week 2-3

**Effort**: ~2-3 hours | **Impact**: +3 stories (45% → 50%)

1. `breadcrumb` - 30 min (reuse accordion pattern)
2. `pagination` - 35 min (similar to breadcrumb)
3. `navigation-menu` - 40 min (most complex of this group)

**Why third**: Reuse multi-part pattern from accordion/tabs

---

### Phase 4: Complex - Trigger/Content (COMPLEX) - Week 3-4

**Effort**: ~3-4 hours | **Impact**: +6 stories (50% → 61%)

1. `hover-card` - 25 min (reuse popover pattern)
2. `dropdown-menu` - 30 min (reuse popover pattern)
3. `context-menu` - 30 min (similar to dropdown)
4. `sheet` - 35 min (reuse dialog pattern)
5. `dialog` - 40 min (reuse popover pattern)
6. `alert-dialog` - 35 min (reuse dialog pattern)

**Why fourth**: Reuse popover/tooltip pattern

---

### Phase 5: Complex - Data/Advanced (COMPLEX) - Week 4-5

**Effort**: ~4-6 hours | **Impact**: +8 stories (61% → 75%)

1. `card` - 30 min (multi-part with header/content)
2. `carousel` - 40 min (slides + controls)
3. `table` - 45 min (rows/cells + variants)
4. `select` - 40 min (trigger + options, like dropdown)
5. `combobox` - 45 min (input + options)
6. `command` - 45 min (search + items)
7. `menubar` - 40 min (menu groups)
8. `scroll-area` - 30 min (viewport + scrollbar)

**Why fifth**: Most complex, but pattern established

---

### Phase 6: Complex - Specialized (COMPLEX) - Week 5-6

**Effort**: ~3-4 hours | **Impact**: +6 stories (75% → 89%)

1. `calendar` - 50 min (date grid + navigation)
2. `chart` - 50 min (data visualization)
3. `drawer` - 35 min (reuse sheet pattern)
4. `sidebar` - 40 min (layout + nav)
5. `resizable` - 35 min (resize handles)
6. `input-otp` - 30 min (input variant)

**Why last**: Most specialized, lowest reusability

---

## 4. Key Patterns to Establish

### Pattern 1: Simple Args-Only

```typescript
// Use for: badge, spinner, progress, etc.
export const Default: Story = {}
export const Variant: Story = { args: { variant: 'variant' } }
export const Disabled: Story = { args: { disabled: true } }
```

### Pattern 2: Render with Composition

```typescript
// Use for: radio-group, field, input-group
export const Default: Story = {
  render: (args) => (
    <Component {...args}>
      <Child1 />
      <Child2 />
    </Component>
  ),
}
```

### Pattern 3: Multi-Part with Multiple Stories

```typescript
// Use for: accordion, tabs, collapsible
export const Default: Story = {
  render: (args) => (
    <Component {...args}>
      <Part1>
        <Trigger>Title</Trigger>
        <Content>Content</Content>
      </Part1>
    </Component>
  ),
}
```

### Pattern 4: Trigger + Content

```typescript
// Use for: popover, tooltip, dropdown-menu
export const Default: Story = {
  render: () => (
    <Component>
      <Trigger asChild>
        <Button>Trigger</Button>
      </Trigger>
      <Content>Content</Content>
    </Component>
  ),
}
```

### Pattern 5: Decorator for Provider

```typescript
// Use for: tooltip, sonner, etc.
const meta = {
  decorators: [
    (Story) => (
      <Provider>
        <Story />
      </Provider>
    ),
  ],
}
```

---

## 5. Comparison: Button vs Badge Pattern

### button.stories.tsx (COMPLEX)

- **Lines**: 197
- **Stories**: 13
- **Patterns**: Args-only + render functions
- **Features**: Variants, sizes, icons, loading state, disabled
- **Key technique**: Spreading args from other stories (`...Outline.args`)

### badge.stories.tsx (SIMPLE)

- **Lines**: 48
- **Stories**: 6
- **Patterns**: Args-only
- **Features**: Variants only
- **Key technique**: Simple args override

**Lesson**: Button is 4x more complex because it has:

1. Multiple variant dimensions (variant + size)
2. Custom render examples (WithIcon, Loading)
3. Icon composition
4. Conditional argTypes (`if: { arg: 'variant', neq: 'link' }`)

---

## 6. Implementation Checklist

### Before Starting

- [ ] Review button.stories.tsx as reference
- [ ] Understand CSF3 format (Meta + Story objects)
- [ ] Familiarize with argTypes control types
- [ ] Check component props in source files

### For Each Story

- [ ] Read component source (props, variants, composition)
- [ ] Identify primary variants/states
- [ ] Determine if render function needed
- [ ] Check if decorator needed (Provider, etc.)
- [ ] Write JSDoc comments for each story
- [ ] Test in Storybook UI
- [ ] Verify autodocs generation

### Quality Gates

- [ ] All stories have JSDoc comments
- [ ] Default story matches component defaults
- [ ] All variants/states covered
- [ ] Disabled state included (if applicable)
- [ ] Composition examples included (if applicable)
- [ ] No console errors in Storybook
- [ ] Responsive layout tested (if applicable)

---

## 7. Time Estimates Summary

| Phase     | Components | Complexity | Est. Time     | Cumulative    |
| --------- | ---------- | ---------- | ------------- | ------------- |
| 1         | 6          | Simple     | 1-2 hrs       | 1-2 hrs       |
| 2         | 4          | Medium     | 2-3 hrs       | 3-5 hrs       |
| 3         | 3          | Complex    | 2-3 hrs       | 5-8 hrs       |
| 4         | 6          | Complex    | 3-4 hrs       | 8-12 hrs      |
| 5         | 8          | Complex    | 4-6 hrs       | 12-18 hrs     |
| 6         | 6          | Complex    | 3-4 hrs       | 15-22 hrs     |
| **Total** | **34**     | **Mixed**  | **15-22 hrs** | **15-22 hrs** |

**Realistic timeline**: 3-4 weeks at 5 hrs/week, or 2 weeks at 10 hrs/week

---

## 8. Notes & Gotchas

1. **Decorators matter**: Tooltip, Sonner, and similar need providers
2. **asChild pattern**: Many components use `asChild` to wrap other components
3. **Composition examples**: Show real-world usage (e.g., Label with Input)
4. **Icon imports**: Use lucide-react consistently
5. **Width constraints**: Use `className: 'w-64'` or similar for layout
6. **Disabled states**: Always include if component supports it
7. **Invalid/error states**: Include `aria-invalid` examples for form controls
8. **Responsive**: Consider mobile layouts for complex components
9. **Spread args**: Reuse story args with spread operator (see button.stories.tsx)
10. **JSDoc comments**: Keep them concise and actionable
