# Commerce Elements — Implementation Plan

**Date**: 2026-05-04
**Design**: thoughts/shared/designs/2026-05-04-packery-ui-roadmap-design.md (Phase 2)
**Domain**: `src/elements/commerce/`
**Pattern**: Pattern D — AI Element Composition (see .mindmodel/constraints/patterns/ai-element.yaml)

## Architecture Decisions

- Folder: `src/elements/commerce/` (not `src/elements/ecommerce/`)
- Format utilities: `src/lib/format.ts` (`.ts` extension, already covered by `#/lib/*` wildcard)
- Product type: defined and exported from `product-cards.tsx` (canonical source)
- All elements follow Pattern D: `'use client'`, `export const`, `memo()`, context + guard hooks
- Every element uses existing `#/components/*` primitives — never reimplement HTML directly
- Imports: React → external → #/ internals → lucide-react icons

## Dependency Order

```
Phase 1 (no element deps):
  format.ts → product-cards.tsx

Phase 2 (need Product type only):
  pricing.tsx, promo-banners.tsx, order-history.tsx,
  product-gallery.tsx, reviews.tsx, cart.tsx

Phase 3 (need Cart / CartItem):
  checkout.tsx, payment-methods.tsx, store-layout.tsx
```

## Batch 1 — Foundation (2 tasks, sequential)

### Task 1.1: `src/lib/format.ts`

Format utilities: formatCurrency, formatDiscountPercentage, formatInstallments.
No story needed (utility file).

### Task 1.2: `src/elements/commerce/product-cards.tsx` + story

Root element. Defines `Product` type. 7 sub-components:
ProductCards, ProductCard, ProductCardImage, ProductCardContent,
ProductCardTitle, ProductCardPrice, ProductCardBadge.
CVA: productCardVariants({ variant: 'default' | 'compact' | 'horizontal' })
'use client': SIM (if adding ProductCardsContext later; otherwise depende de hooks)
data-slot: product-cards, product-card, product-card-image, product-card-content,
product-card-title, product-card-price, product-card-badge

## Batch 2 — Independent Elements (6 tasks, parallel after Batch 1)

### Task 2.1: `src/elements/commerce/pricing.tsx` + story

10 sub-components. Billing toggle (monthly/yearly). Context + guard hook.
data-slot: pricing, pricing-plan, pricing-plan-header, pricing-plan-price,
pricing-plan-features, pricing-plan-action, pricing-plan-badge,
pricing-toggle, pricing-comparison-table

### Task 2.2: `src/elements/commerce/promo-banners.tsx` + story

12 sub-components. CVA 4 variants. Countdown timer. Copy-to-clipboard coupon.
data-slot: promo-banners, promo-banner, promo-banner-content, promo-banner-title,
promo-banner-description, promo-banner-action, promo-banner-timer,
promo-banner-close, promo-coupon, promo-coupon-code, promo-coupon-copy

### Task 2.3: `src/elements/commerce/order-history.tsx` + story

13 sub-components. Order status timeline. Dialog detail view.
data-slot: order-history, order-history-list, order-history-item,
order-history-item-header, order-history-item-products,
order-history-item-total, order-history-item-actions,
order-history-empty, order-detail, order-detail-timeline,
order-detail-items, order-detail-shipping, order-detail-payment

### Task 2.4: `src/elements/commerce/product-gallery.tsx` + story

6 sub-components. Carousel + zoom + fullscreen dialog.
data-slot: product-gallery, product-gallery-main, product-gallery-thumbnails,
product-gallery-thumbnail, product-gallery-zoom, product-gallery-fullscreen

### Task 2.5: `src/elements/commerce/reviews.tsx` + story

13 sub-components. Rating stars + review list + form.
data-slot: reviews, reviews-header, reviews-summary, reviews-breakdown,
reviews-list, reviews-item, reviews-item-header, reviews-item-rating,
reviews-item-content, reviews-item-photos, reviews-form,
reviews-sort, reviews-empty

### Task 2.6: `src/elements/commerce/cart.tsx` + story

15+ sub-components. Provider + MiniCart + summary. This is the second most
complex element after prompt-input.
data-slot: cart, cart-item, cart-item-image, cart-item-info, cart-item-price,
cart-item-quantity, cart-item-remove, cart-summary, cart-summary-row,
cart-summary-total, cart-empty, mini-cart, mini-cart-trigger,
mini-cart-content

## Batch 3 — Dependent Elements (3 tasks, parallel after Batch 2)

### Task 3.1: `src/elements/commerce/checkout.tsx` + story

11 sub-components. Multi-step wizard using stepper component.
data-slot: checkout, checkout-stepper, checkout-step, checkout-step-address,
checkout-step-shipping, checkout-step-payment, checkout-step-review,
checkout-step-confirmation, checkout-summary, checkout-actions

### Task 3.2: `src/elements/commerce/payment-methods.tsx` + story

10 sub-components. Credit card / PIX / boleto forms.
data-slot: payment-methods, payment-method-option, payment-method-option-icon,
payment-method-option-label, payment-method-form,
payment-method-credit-card, payment-method-pix, payment-method-boleto

### Task 3.3: `src/elements/commerce/store-layout.tsx` + story

14 sub-components. Header + navigation + footer. Optionally integrates with CartContext.
data-slot: store-layout, store-header, store-header-logo, store-header-search,
store-header-actions, store-header-cart-trigger, store-header-mobile-menu,
store-navigation, store-navigation-item, store-navigation-sub,
store-footer, store-footer-section, store-footer-bottom

## Verification

- `bun run typecheck` → Zero errors
- `bun run format --check` → All files match
