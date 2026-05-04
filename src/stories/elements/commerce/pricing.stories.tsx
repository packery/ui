import type { Meta, StoryObj } from '@storybook/react'

import {
  Pricing,
  PricingComparisonTable,
  PricingPlan,
  PricingPlanAction,
  PricingPlanBadge,
  PricingPlanFeatures,
  PricingPlanHeader,
  PricingPlanPrice,
  PricingTable,
  PricingToggle,
} from '#/elements/commerce/pricing'
import type { PricingPlan as TPricingPlan } from '#/elements/commerce/pricing'

const meta: Meta<typeof Pricing> = {
  title: 'Elements/Commerce/Pricing',
  component: Pricing,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof Pricing>

// ---------------------------------------------------------------------------
// Sample plans
// ---------------------------------------------------------------------------

const basicPlan: TPricingPlan = {
  id: 'basic',
  name: 'Basic',
  description: 'Para começar com o essencial.',
  monthlyPrice: 2900,
  yearlyPrice: 29000,
  features: [
    { name: 'Até 5 usuários', included: true },
    { name: '1 GB de armazenamento', included: true },
    { name: 'Suporte por email', included: true },
    { name: 'Relatórios básicos', included: true },
    { name: 'API access', included: false },
    { name: 'SSO / SAML', included: false },
    { name: 'Suporte 24/7', included: false },
  ],
  cta: {
    label: 'Começar grátis',
    onAction: () => alert('Basic selected'),
  },
}

const proPlan: TPricingPlan = {
  id: 'pro',
  name: 'Pro',
  description: 'Para times que precisam de mais poder.',
  monthlyPrice: 9900,
  yearlyPrice: 99000,
  highlighted: true,
  features: [
    { name: 'Até 20 usuários', included: true },
    { name: '50 GB de armazenamento', included: true },
    { name: 'Suporte prioritário', included: true },
    { name: 'Relatórios avançados', included: true },
    { name: 'API access', included: true },
    { name: 'SSO / SAML', included: false },
    { name: 'Suporte 24/7', included: false },
  ],
  cta: {
    label: 'Assinar Pro',
    onAction: () => alert('Pro selected'),
  },
}

const enterprisePlan: TPricingPlan = {
  id: 'enterprise',
  name: 'Enterprise',
  description: 'Para grandes operações com necessidades customizadas.',
  monthlyPrice: 24900,
  yearlyPrice: 249000,
  features: [
    { name: 'Usuários ilimitados', included: true },
    { name: '500 GB de armazenamento', included: true },
    { name: 'Suporte dedicado', included: true },
    { name: 'Relatórios customizados', included: true },
    { name: 'API access', included: true },
    { name: 'SSO / SAML', included: true },
    { name: 'Suporte 24/7', included: true },
  ],
  cta: {
    label: 'Falar com vendas',
    onAction: () => alert('Enterprise selected'),
  },
}

const plans = [basicPlan, proPlan, enterprisePlan]

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function renderPlanCard(plan: TPricingPlan) {
  return (
    <PricingPlan key={plan.id} highlighted={plan.highlighted}>
      {plan.highlighted && <PricingPlanBadge>Popular</PricingPlanBadge>}
      <PricingPlanHeader>{plan.name}</PricingPlanHeader>
      {plan.description && <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>}
      <PricingPlanPrice plan={plan} />
      <PricingPlanFeatures features={plan.features} />
      <PricingPlanAction plan={plan} />
    </PricingPlan>
  )
}

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <Pricing className="max-w-5xl mx-auto py-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-tight">Planos e preços</h2>
        <p className="mt-2 text-muted-foreground">Escolha o plano ideal para o seu negócio.</p>
      </div>
      <PricingToggle className="mb-8" />
      <PricingTable>{plans.map(renderPlanCard)}</PricingTable>
    </Pricing>
  ),
}

export const Highlighted: Story = {
  render: () => (
    <Pricing className="max-w-5xl mx-auto py-12" defaultInterval="yearly">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-tight">Planos e preços</h2>
        <p className="mt-2 text-muted-foreground">O plano Pro é o favorito dos nossos clientes.</p>
      </div>
      <PricingToggle className="mb-8" />
      <PricingTable>{plans.map((plan) => renderPlanCard(plan))}</PricingTable>
    </Pricing>
  ),
}

export const WithComparisonTable: Story = {
  render: () => (
    <Pricing className="max-w-5xl mx-auto py-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-tight">Planos e preços</h2>
        <p className="mt-2 text-muted-foreground">Compare os planos em detalhes.</p>
      </div>
      <PricingToggle className="mb-8" />
      <PricingTable>{plans.map(renderPlanCard)}</PricingTable>
      <div className="mt-16">
        <h3 className="text-xl font-semibold mb-6">Comparação detalhada</h3>
        <PricingComparisonTable plans={plans} />
      </div>
    </Pricing>
  ),
}

export const YearlyDefault: Story = {
  render: () => (
    <Pricing className="max-w-5xl mx-auto py-12" defaultInterval="yearly">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-tight">Economize com o plano anual</h2>
        <p className="mt-2 text-muted-foreground">Até 20% de desconto nos planos anuais.</p>
      </div>
      <PricingToggle className="mb-8" />
      <PricingTable>{plans.map(renderPlanCard)}</PricingTable>
    </Pricing>
  ),
}
