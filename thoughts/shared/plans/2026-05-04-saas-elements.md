# SaaS Elements — Implementation Plan

**Date**: 2026-05-04
**Domain**: `src/elements/saas/`
**Pattern**: Pattern D — AI Element Composition (export const, memo, context + guard hooks, data-slot, 'use client')

## Architecture

All 8 elements are independent — no inter-element dependencies within SaaS. Each imports only from `#/components/*` and `#/lib/utils`. All can run in parallel.

| #   | Element               | Sub-components                                                                                                                      | Depends On                                                           |
| --- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 1   | `billing.tsx`         | BillingHistory, BillingInvoice, BillingReceipt, BillingPaymentMethod, BillingSummary (5)                                            | table, badge, button, dialog, separator, card                        |
| 2   | `subscriptions.tsx`   | SubscriptionManager, SubscriptionPlan, SubscriptionCurrent, SubscriptionUpgrade, SubscriptionCancel, SubscriptionUsage (6)          | card, button, badge, progress, dialog, separator                     |
| 3   | `user-settings.tsx`   | UserSettings, UserSettingsSection, UserSettingsProfile, UserSettingsSecurity, UserSettingsNotifications, UserSettingsDangerZone (6) | button, input, switch, select, separator, avatar, card, tabs         |
| 4   | `onboarding.tsx`      | OnboardingWizard, OnboardingStep, OnboardingChecklist, OnboardingTour, OnboardingProgress (5)                                       | stepper, button, card, progress, checkbox, tooltip                   |
| 5   | `team-management.tsx` | TeamManager, TeamMemberList, TeamMemberItem, TeamMemberRole, TeamInvite, TeamPermissions (6)                                        | table, button, badge, input, select, dialog, avatar, dropdown-menu   |
| 6   | `notifications.tsx`   | NotificationCenter, NotificationInbox, NotificationItem, NotificationPreferences, NotificationBell (5)                              | button, badge, popover, switch, tabs, separator                      |
| 7   | `api-keys.tsx`        | ApiKeyManager, ApiKeyList, ApiKeyItem, ApiKeyCreate, ApiKeyRevoke, WebhookManager, WebhookList, WebhookItem (8)                     | button, input, table, dialog, badge, switch                          |
| 8   | `audit-logs.tsx`      | AuditLog, AuditLogList, AuditLogItem, AuditLogFilter, AuditLogDetail (5)                                                            | table, badge, input, select, collapsible, pagination, button, avatar |

## Single Batch (8 parallel tasks)

All 8 can run in parallel. Each micro-task: ONE element file + ONE story file.

### Verification

- `bun run typecheck` → Zero errors
- `bun run format --check` → All files match

## Conventions (same as commerce)

- `export const` arrow functions for all sub-components
- Main component wrapped in `memo()`
- Context values in `useMemo`
- Guard hooks MUST throw
- `data-slot` on every wrapper element (kebab-case)
- `'use client'` on every file
- `cn()` for class merging
- `#/` aliases for internal imports
- Import order: React → external → #/ internals → lucide-react
- Named exports scattered (inline `export const`)
- Single quotes
