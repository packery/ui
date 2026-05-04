---
date: 2026-05-04
topic: 'Packery UI Roadmap — Ecommerce & SaaS Elements'
status: validated
---

# Packery UI Roadmap Design

## Problem Statement

`@packery/ui` currently has one domain (`elements/ai/`) with 19 AI chat elements
and 57 universal components. But the user builds across multiple project types —
ecommerce, SaaS, dashboards — where the same domain patterns repeat (product
cards, pricing tables, checkout flows, billing, subscriptions, team management).

The problem is **not** that these patterns are hard to build. The problem is
that they're built from scratch in every project, accumulating drift and
inconsistency. `@packery/ui` should be the single source of truth for ALL
reusable code, not just AI chat and UI primitives.

We need a roadmap to grow the library from one domain to four domains, with the
missing universal components that support them.

## Constraints

- **No build step** — all source distributed as `.tsx`. Consumers bundle themselves.
- **Two-tier architecture** — `components/` (universal) vs `elements/<domain>/` (domain patterns).
- **Named exports only** — no `export default` anywhere.
- **Compound component families** — every element is a namespace of composable sub-components.
- **`data-slot` on everything** — slot-based CSS targeting on every component wrapper.
- **`function` keyword** for component declarations (in `components/` at minimum).
- **`#/` aliases** via `package.json` `"imports"` field.
- **Peer dependencies** are a liability — prefer existing deps (radix-ui, lucide-react).
- **Storybook story** required for every component and element.
- **`package.json` exports** must be updated for every new public file.
- **`bun run typecheck`** must pass with zero errors.
- **Domain isolation** — `elements/ecommerce/` must not import from `elements/saas/` or vice versa.

## Approach

We're taking a **stack-ranked, dependency-aware approach**: build foundational
pieces first, then layer domain patterns on top, then showcase them in full
examples.

### Why this order matters

1. **Missing universal components** come first because ecommerce and SaaS
   elements will need them (stepper for checkout/onboarding, rating for
   reviews, navigation-bar for store-layout, toolbar for dashboards).
2. **Ecommerce elements** come before SaaS because they're the most visually
   distinct — they stress-test the component system with image-heavy,
   interactive patterns.
3. **SaaS elements** benefit from patterns established in ecommerce
   (subscription flows mirror checkout flows; billing mirrors cart).
4. **Examples** come after all elements exist — they integrate everything.
5. **Hardening** (CI, tests, dependency fixes from the 44-issue audit) runs
   in parallel as a quality gate.
6. **AI polish** (data-slot on AI elements) is lowest priority because it's
   cosmetic and non-blocking for new domains.

## Architecture — How New Domains Fit

The two-tier architecture stays the same. New domains are peers to `elements/ai/`:

```
src/
├── components/          # 57 universal primitives (growing to ~61)
│   ├── button.tsx
│   ├── dialog.tsx
│   ├── ...
│   ├── navigation-bar.tsx    # NEW
│   ├── toolbar.tsx           # NEW
│   ├── stepper.tsx           # NEW
│   └── rating.tsx            # NEW
│
├── elements/
│   ├── ai/              # 19 elements (existing)
│   │   ├── conversation.tsx
│   │   ├── prompt-input.tsx
│   │   └── ...
│   │
│   ├── ecommerce/       # NEW DOMAIN — 10 elements
│   │   ├── product-cards.tsx
│   │   ├── pricing.tsx
│   │   ├── cart.tsx
│   │   ├── checkout.tsx
│   │   ├── payment-methods.tsx
│   │   ├── product-gallery.tsx
│   │   ├── reviews.tsx
│   │   ├── order-history.tsx
│   │   ├── promo-banners.tsx
│   │   └── store-layout.tsx
│   │
│   └── saas/            # NEW DOMAIN — 8 elements
│       ├── billing.tsx
│       ├── subscriptions.tsx
│       ├── user-settings.tsx
│       ├── onboarding.tsx
│       ├── team-management.tsx
│       ├── notifications.tsx
│       ├── api-keys.tsx
│       └── audit-logs.tsx
│
├── examples/
│   ├── dashboard/       # existing (skeleton)
│   ├── ecommerce-store/ # NEW
│   └── saas-dashboard/  # NEW
│
├── stories/
│   ├── ui/              # 57 component stories
│   └── elements/
│       ├── ai/          # 18 element stories
│       ├── ecommerce/   # NEW — 10 element stories
│       └── saas/        # NEW — 8 element stories
```

### Domain isolation rules

Elements in one domain must NOT import from another domain. `elements/ecommerce/`
can import from `components/`, `lib/`, `hooks/`, `icons/`, and `themes/` — but
not from `elements/ai/` or `elements/saas/`. This keeps domains independently
consumable.

If a pattern appears in multiple domains, it graduates to `components/`. For
example, if both ecommerce and SaaS need a "plan selector" pattern, that's not
two copies — that's one universal component.

## Implementation Phases

### Phase 1: Missing Universal Components (4 files + stories)

These are the building blocks that ecommerce and SaaS elements will compose.

**1. `stepper.tsx`** — Step indicator for multi-step flows

- Used by: checkout (address → payment → confirmation), onboarding wizard
- Pattern: compound family with StepIndicator + Step + StepLabel + StepDescription
- Variants: horizontal, vertical; numbered, icon-based
- States: completed, current, upcoming, disabled
- Radix dependency: none (pure presentational)
- Reference: `#/components/` conventions (function keyword, data-slot, single export block)

**2. `rating.tsx`** — Star rating component

- Used by: reviews (ecommerce), potentially feedback forms (SaaS)
- Pattern: simple wrapper with controlled/uncontrolled value
- Variants: stars, numeric, emoji; sizes (sm, md, lg)
- States: interactive (clickable), read-only, disabled
- Radix dependency: `RadioGroup` (for accessible keyboard navigation)
- Reference: `#/components/toggle.tsx` (controlled value pattern)

**3. `navigation-bar.tsx`** — Top/side navigation bar

- From TODO.md
- Used by: store-layout (ecommerce), potentially SaaS dashboards
- Pattern: compound family with NavigationBar + NavigationBarItem + NavigationBarGroup + NavigationBarSeparator
- Variants: horizontal (top bar), vertical (sidebar)
- Radix dependency: `NavigationMenu` (existing in `#/components/navigation-menu.tsx`)
- Reference: `#/components/navigation-menu.tsx` (compose on top)

**4. `toolbar.tsx`** — Action toolbar

- From TODO.md
- Used by: various ecommerce and SaaS elements (action bars, filter bars)
- Pattern: simple wrapper with horizontal layout, optional separator and overflow
- Variants: default, compact, with-label
- Radix dependency: `Toolbar` (if available) or pure flex layout
- Reference: `#/components/button-group.tsx` (horizontal grouping pattern)

**Also in TODO.md but deferred:** `data-list.tsx` — not needed by any selected
ecommerce or SaaS element. Can be added opportunistically.

### Phase 2: Ecommerce Elements (10 families + stories)

Each element is a **compound component family** following the AI element
pattern: context for state sharing, composable sub-components, `'use client'`
directive (most will use hooks/context).

**1. `product-cards.tsx`** — Product cards with image, price, discount badge, variants

- Sub-components: ProductCard, ProductCardImage, ProductCardContent, ProductCardPrice, ProductCardDiscount, ProductCardVariants, ProductCardActions
- Depends on: button, badge, card (existing components)
- Context: ProductCardContext (shares product data)

**2. `pricing.tsx`** — Pricing tables with plans and feature comparison

- Sub-components: PricingTable, PricingPlan, PricingPlanHeader, PricingPlanPrice, PricingPlanFeatures, PricingPlanAction
- Depends on: button, badge, card, separator
- Variants: monthly/annual toggle, featured plan highlight

**3. `cart.tsx`** — Shopping cart, mini-cart, order summary

- Sub-components: Cart, CartItem, CartItemImage, CartItemDetails, CartItemQuantity, CartItemPrice, CartSummary, MiniCart, MiniCartTrigger
- Depends on: button, input, separator, sheet (or dialog), spinner
- Variants: full cart, mini cart (sidebar/overlay), order summary only

**4. `checkout.tsx`** — Multi-step checkout flow

- Sub-components: CheckoutFlow, CheckoutStep, CheckoutStepAddress, CheckoutStepPayment, CheckoutStepConfirmation
- Depends on: stepper (new), button, input, radio-group, form (react-hook-form integration)
- Context: CheckoutContext (shares cart data, step state)

**5. `payment-methods.tsx`** — Payment method selector

- Sub-components: PaymentMethodList, PaymentMethodOption, PaymentMethodCreditCard, PaymentMethodPix, PaymentMethodBoleto
- Depends on: radio-group, button, input, badge
- Variants: card layout, list layout

**6. `product-gallery.tsx`** — Image gallery with zoom and variations

- Sub-components: ProductGallery, ProductGalleryMain, ProductGalleryThumbnails, ProductGalleryZoom
- Depends on: carousel, dialog, button
- Context: ProductGalleryContext (selected image, zoom state)

**7. `reviews.tsx`** — Ratings, stars, customer comments

- Sub-components: Reviews, ReviewsList, ReviewsItem, ReviewsSummary, ReviewsForm, ReviewsRating
- Depends on: rating (new), button, textarea, avatar, badge
- Variants: list view, grid view, summary with breakdown

**8. `order-history.tsx`** — Order history with status and tracking

- Sub-components: OrderHistory, OrderHistoryList, OrderHistoryItem, OrderHistoryStatus, OrderHistoryTracking, OrderHistoryActions
- Depends on: badge, button, table, collapsible
- Variants: table view, card view

**9. `promo-banners.tsx`** — Promotional banners, coupon codes, countdown

- Sub-components: PromoBanner, PromoBannerContent, PromoBannerCountdown, PromoCoupon, PromoCouponCode
- Depends on: button, badge, card, motion (animation)
- Variants: top bar, hero banner, inline, sticky

**10. `store-layout.tsx`** — Store header, category navigation, footer, breadcrumbs

- Sub-components: StoreLayout, StoreHeader, StoreNavigation, StoreFooter, StoreBreadcrumbs, StoreSearch
- Depends on: navigation-bar (new), button, input, breadcrumb, separator
- Context: StoreLayoutContext (mobile menu state, search state)

### Phase 3: SaaS Elements (8 families + stories)

**1. `billing.tsx`** — Invoices, billing history, receipts

- Sub-components: BillingHistory, BillingInvoice, BillingReceipt, BillingPaymentMethod, BillingSummary
- Depends on: table, badge, button, dialog, separator

**2. `subscriptions.tsx`** — Plan management, upgrade/downgrade, cancel

- Sub-components: SubscriptionManager, SubscriptionPlan, SubscriptionCurrent, SubscriptionUpgrade, SubscriptionCancel, SubscriptionUsage
- Depends on: card, button, badge, progress, dialog (for confirmation), separator

**3. `user-settings.tsx`** — Account settings, profile, security, notifications

- Sub-components: UserSettings, UserSettingsSection, UserSettingsProfile, UserSettingsSecurity, UserSettingsNotifications, UserSettingsDangerZone
- Depends on: button, input, switch, select, separator, avatar, card

**4. `onboarding.tsx`** — Onboarding wizard, guided tour, checklists

- Sub-components: OnboardingWizard, OnboardingStep, OnboardingChecklist, OnboardingTour, OnboardingProgress
- Depends on: stepper (new), button, card, progress, checkbox, tooltip

**5. `team-management.tsx`** — Manage members, roles, invites, permissions

- Sub-components: TeamManager, TeamMemberList, TeamMemberItem, TeamMemberRole, TeamInvite, TeamPermissions
- Depends on: table, button, badge, input, select, dialog, avatar

**6. `notifications.tsx`** — Notification center, inbox, preferences

- Sub-components: NotificationCenter, NotificationInbox, NotificationItem, NotificationPreferences, NotificationBell
- Depends on: button, badge, popover, switch, tabs, separator

**7. `api-keys.tsx`** — API key management, tokens, webhooks

- Sub-components: ApiKeyManager, ApiKeyList, ApiKeyItem, ApiKeyCreate, ApiKeyRevoke, WebhookManager, WebhookList, WebhookItem
- Depends on: button, input, table, dialog, badge, copy-to-clipboard (utility)

**8. `audit-logs.tsx`** — Activity logs, action history

- Sub-components: AuditLog, AuditLogList, AuditLogItem, AuditLogFilter, AuditLogDetail
- Depends on: table, badge, input (for search), select (for filter), collapsible, pagination

### Phase 4: Examples

**1. `ecommerce-store/`** — Full store example integrating all 10 ecommerce elements

- Product listing with product-cards, product-gallery, reviews, promo-banners
- Cart and checkout flow
- Order history
- Store layout (header, navigation, footer)

**2. `saas-dashboard/`** — Full SaaS dashboard integrating all 8 SaaS elements

- Dashboard shell with sidebar navigation
- Billing and subscriptions management
- User settings
- Team management
- API keys
- Audit logs

### Phase 5: Hardening

From the 44-issue deep review, the critical fixes:

- **Add `nanoid` to dependencies** (used in `prompt-input.tsx`, completely missing)
- **Add `@radix-ui/react-use-controllable-state` to dependencies** (used in reasoning.tsx, chain-of-thought.tsx)
- **Set up CI** — minimum: `bun run typecheck` + `bun run format --check`
- **Fix `components.json`** — `globals.css` → `global.css`
- **Fix false anti-pattern claim** — `chart.tsx` uses `function` keyword, not const arrows
- **Fix documentation errors** — component count 58→57, No primitives 12→13, stack.yaml module/target, CVA table missing navigation-menu
- **Fix `table.tsx`** — remove unnecessary `'use client'`
- **Fix `navigation-menu.tsx`** — add missing `'use client'`
- **Fix `model-selector.tsx`** — add missing `'use client'`

### Phase 6: AI Polish

- **Add `data-slot` to all 18 AI elements** — 18 files need `data-slot` attributes following the `plan.tsx` pattern (8 data-slots). This is ~2-4 slots per element.

## Error Handling Strategy

Elements follow AI element conventions:

- **Context guard hooks throw** if used outside their provider (never silent returns)
- **Form validation** via react-hook-form + zod (where applicable)
- **Loading/empty/error states** for every element — consumers render their own fallback UIs
- **Accessible error states** — `aria-invalid`, `aria-errormessage` on form fields

## Testing Strategy

The testing strategy follows the hardening phase:

1. **Component-level** — Storybook stories serve as interactive documentation AND visual regression baseline
2. **Type-level** — `bun run typecheck` catches prop mismatches, missing exports, type errors
3. **CI-level** — GitHub Actions workflow: typecheck + format check on every PR
4. **No runtime tests initially** — Storybook is the primary dev environment. Runtime tests (Vitest + Testing Library) are added opportunistically during hardening.

## Open Questions

1. **Should `data-slot` be required for elements too?** Currently only `plan.tsx` has them among AI elements. If yes, Phase 6 addresses it. If elements are exempt, we should document the exception.

2. **Should AI elements switch from `const` arrows to `function` keyword?** They currently consistently use `export const`. This might be an intentional divergence (elements ≠ components). Needs explicit decision.

3. **Should `data-list.tsx` be built in Phase 1?** It's in TODO.md but wasn't selected. It doesn't block any ecommerce or SaaS element. Deferred.

4. **`payment-methods.tsx`** — how much payment provider integration? The element should be provider-agnostic (just UI), with consumers wiring up Stripe/PagSeguro/etc. But some patterns (card number formatting, expiry validation) are universal.

5. **`cart.tsx` state management** — should cart state live in the element (via context) or be provided by the consumer? The AI pattern suggests context-based state with optional external control (like `PromptInputProvider`).

6. **`feature-comparison` and `dashboards`** — excluded from SaaS elements but common SaaS patterns. Worth revisiting after the initial 8 are built.

7. **CSS approach for ecommerce/SaaS elements** — do they get their own CSS files or rely entirely on Tailwind classes and `data-slot` targeting?
