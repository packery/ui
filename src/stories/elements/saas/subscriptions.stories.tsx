import type { Meta, StoryObj } from '@storybook/react'

import {
  SubscriptionManager,
  SubscriptionPlan,
  SubscriptionCurrent,
  SubscriptionUpgrade,
  SubscriptionCancel,
  SubscriptionUsage,
} from '#/elements/saas/subscriptions'
import type { Plan, UsageMetric } from '#/elements/saas/subscriptions'

const meta: Meta<typeof SubscriptionManager> = {
  title: 'Elements/SaaS/Subscriptions',
  component: SubscriptionManager,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof SubscriptionManager>

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

const starterPlan: Plan = {
  id: 'starter',
  name: 'Starter',
  price: 29,
  currency: 'USD',
  interval: 'monthly',
  features: ['Up to 5 team members', '10 GB storage', 'Email support', 'Basic analytics'],
}

const proPlan: Plan = {
  id: 'pro',
  name: 'Pro',
  price: 99,
  currency: 'USD',
  interval: 'monthly',
  highlighted: true,
  features: [
    'Up to 20 team members',
    '100 GB storage',
    'Priority support',
    'Advanced analytics',
    'API access',
    'Custom integrations',
  ],
}

const enterprisePlan: Plan = {
  id: 'enterprise',
  name: 'Enterprise',
  price: 299,
  currency: 'USD',
  interval: 'monthly',
  features: [
    'Unlimited team members',
    '1 TB storage',
    'Dedicated support',
    'Custom analytics',
    'API access',
    'Custom integrations',
    'SSO / SAML',
    '99.9% SLA',
  ],
}

const plans: Plan[] = [starterPlan, proPlan, enterprisePlan]

const usageMetrics: UsageMetric[] = [
  { label: 'API Calls', current: 4500, limit: 10000, unit: 'calls', percentage: 45 },
  { label: 'Storage', current: 82, limit: 100, unit: 'GB', percentage: 82 },
  { label: 'Team Seats', current: 19, limit: 20, unit: 'seats', percentage: 95 },
]

// ---------------------------------------------------------------------------
// Helper: format plan price
// ---------------------------------------------------------------------------

function formatPlanPrice(plan: Plan): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: plan.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(plan.price)
}

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <SubscriptionManager
      plans={plans}
      currentPlanId="pro"
      usageMetrics={usageMetrics}
      className="max-w-5xl mx-auto py-12 space-y-8"
    >
      <SubscriptionCurrent className="mb-8" />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Available Plans</h3>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-start">
          {plans.map((plan) => (
            <SubscriptionPlan key={plan.id} plan={plan} />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Usage</h3>
        <SubscriptionUsage />
      </div>
    </SubscriptionManager>
  ),
}

export const UpgradeFlow: Story = {
  render: () => (
    <SubscriptionManager
      plans={plans}
      currentPlanId="pro"
      usageMetrics={usageMetrics}
      className="max-w-5xl mx-auto py-12 space-y-8"
    >
      <SubscriptionPlan plan={proPlan} />

      <SubscriptionUpgrade targetPlan={enterprisePlan}>
        <button className="inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-primary px-2.5 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/80">
          Upgrade to Enterprise
        </button>
      </SubscriptionUpgrade>
    </SubscriptionManager>
  ),
}

export const CancelFlow: Story = {
  render: () => (
    <SubscriptionManager
      plans={plans}
      currentPlanId="pro"
      usageMetrics={usageMetrics}
      className="max-w-5xl mx-auto py-12"
    >
      <SubscriptionCancel>
        <button className="inline-flex shrink-0 items-center justify-center rounded-md border border-border bg-background px-2.5 py-1.5 text-sm font-medium text-destructive hover:bg-destructive/10">
          Cancel Subscription
        </button>
      </SubscriptionCancel>
    </SubscriptionManager>
  ),
}

export const UsageOnly: Story = {
  render: () => (
    <SubscriptionManager
      plans={plans}
      currentPlanId="pro"
      usageMetrics={usageMetrics}
      className="max-w-lg mx-auto py-12 space-y-6"
    >
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Usage Meters</h3>
        <SubscriptionUsage />
      </div>
    </SubscriptionManager>
  ),
}
