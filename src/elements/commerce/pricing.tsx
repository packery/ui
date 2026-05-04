/**
 * Pricing — Tabelas de preços, planos e comparação de features.
 *
 * Elemento independente — não depende de Product ou outros elementos commerce.
 * Útil tanto pra SaaS (planos) quanto ecommerce (tabela de frete, comparativo).
 *
 * API:
 * - Pricing: container wrapper
 * - PricingTable: tabela/grid de planos (default: 3 cols desktop)
 * - PricingPlan: card de um plano individual
 * - PricingPlanHeader: nome do plano + ícone
 * - PricingPlanPrice: preço mensal/anual com toggle
 * - PricingPlanFeatures: lista de features (CheckIcon/XIcon)
 * - PricingPlanAction: CTA button (Button)
 * - PricingPlanBadge: badge "Popular", "Recomendado", etc.
 * - PricingToggle: toggle mensal/anual
 * - PricingComparisonTable: tabela linha-por-linha comparando planos
 *
 * Tipos exportados: PricingPlan, PricingFeature
 * Contexto: PricingContext (interval: monthly/yearly)
 *
 * Dependências: #/components/button, #/components/badge, #/components/toggle-group, #/lib/format
 * lucide-react: CheckIcon, XIcon
 *
 * 'use client': SIM
 * data-slot: pricing, pricing-table, pricing-plan, pricing-plan-header, pricing-plan-price,
 *            pricing-plan-features, pricing-plan-action, pricing-plan-badge,
 *            pricing-toggle, pricing-comparison-table
 */

'use client'

import { Badge } from '#/components/badge'
import { Button } from '#/components/button'
import { ToggleGroup, ToggleGroupItem } from '#/components/toggle-group'
import { formatCurrency } from '#/lib/format'
import { cn } from '#/lib/utils'
import { CheckIcon, XIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { createContext, memo, useCallback, useContext, useMemo, useState } from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface PricingFeature {
  name: string
  included: boolean
  tooltip?: string
}

export interface PricingPlan {
  id: string
  name: string
  description?: string
  monthlyPrice: number
  yearlyPrice: number
  currency?: string
  features: PricingFeature[]
  highlighted?: boolean
  cta: { label: string; onAction: () => void }
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

type BillingInterval = 'monthly' | 'yearly'

interface PricingContextValue {
  interval: BillingInterval
  setInterval: (v: BillingInterval) => void
}

const PricingContext = createContext<PricingContextValue | null>(null)

export const usePricing = () => {
  const ctx = useContext(PricingContext)
  if (!ctx) {
    throw new Error('Pricing components must be used within Pricing')
  }
  return ctx
}

// ---------------------------------------------------------------------------
// Pricing — container + provider
// ---------------------------------------------------------------------------

export type PricingProps = ComponentProps<'div'> & {
  defaultInterval?: BillingInterval
  interval?: BillingInterval
  onIntervalChange?: (v: BillingInterval) => void
}

export const Pricing = memo(
  ({
    className,
    defaultInterval = 'monthly',
    interval: intervalProp,
    onIntervalChange,
    children,
    ...props
  }: PricingProps) => {
    const [internalInterval, setInternalInterval] = useState<BillingInterval>(defaultInterval)

    const isControlled = intervalProp !== undefined
    const interval = isControlled ? intervalProp : internalInterval

    const setInterval = useCallback(
      (v: BillingInterval) => {
        if (!isControlled) {
          setInternalInterval(v)
        }
        onIntervalChange?.(v)
      },
      [isControlled, onIntervalChange],
    )

    const contextValue = useMemo<PricingContextValue>(
      () => ({ interval, setInterval }),
      [interval, setInterval],
    )

    return (
      <PricingContext.Provider value={contextValue}>
        <div data-slot="pricing" className={cn('w-full', className)} {...props}>
          {children}
        </div>
      </PricingContext.Provider>
    )
  },
)

// ---------------------------------------------------------------------------
// PricingToggle — billing interval switch
// ---------------------------------------------------------------------------

export type PricingToggleProps = Omit<
  ComponentProps<typeof ToggleGroup>,
  'type' | 'value' | 'onValueChange' | 'defaultValue'
>

export const PricingToggle = ({ className, ...props }: PricingToggleProps) => {
  const { interval, setInterval } = usePricing()

  return (
    <ToggleGroup
      data-slot="pricing-toggle"
      type="single"
      value={interval}
      onValueChange={(v: string) => {
        if (v) setInterval(v as BillingInterval)
      }}
      className={cn('mx-auto', className)}
      {...props}
    >
      <ToggleGroupItem value="monthly">Mensal</ToggleGroupItem>
      <ToggleGroupItem value="yearly">Anual</ToggleGroupItem>
    </ToggleGroup>
  )
}

// ---------------------------------------------------------------------------
// PricingTable — responsive grid
// ---------------------------------------------------------------------------

export type PricingTableProps = ComponentProps<'div'>

export const PricingTable = ({ className, ...props }: PricingTableProps) => (
  <div
    data-slot="pricing-table"
    className={cn('grid grid-cols-1 gap-6 md:grid-cols-3 items-start', className)}
    {...props}
  />
)

// ---------------------------------------------------------------------------
// PricingPlan — individual plan card
// ---------------------------------------------------------------------------

export type PricingPlanProps = ComponentProps<'div'> & {
  highlighted?: boolean
}

export const PricingPlan = memo(
  ({ className, highlighted, children, ...props }: PricingPlanProps) => (
    <div
      data-slot="pricing-plan"
      className={cn(
        'relative flex flex-col rounded-xl border bg-card p-6 shadow-sm transition-all',
        highlighted && 'ring-2 ring-primary scale-[1.02] bg-primary/5 shadow-md',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
)

// ---------------------------------------------------------------------------
// PricingPlanHeader — plan name
// ---------------------------------------------------------------------------

export type PricingPlanHeaderProps = ComponentProps<'div'>

export const PricingPlanHeader = ({ className, ...props }: PricingPlanHeaderProps) => (
  <div
    data-slot="pricing-plan-header"
    className={cn('text-lg font-semibold', className)}
    {...props}
  />
)

// ---------------------------------------------------------------------------
// PricingPlanBadge — badge overlay
// ---------------------------------------------------------------------------

export type PricingPlanBadgeProps = ComponentProps<'div'> & {
  children: ReactNode
}

export const PricingPlanBadge = ({ className, children, ...props }: PricingPlanBadgeProps) => (
  <div
    data-slot="pricing-plan-badge"
    className={cn('absolute -top-3 inset-x-0 flex justify-center', className)}
    {...props}
  >
    <Badge variant="default">{children}</Badge>
  </div>
)

// ---------------------------------------------------------------------------
// PricingPlanPrice — price display
// ---------------------------------------------------------------------------

export type PricingPlanPriceProps = ComponentProps<'div'> & {
  plan: PricingPlan
}

export const PricingPlanPrice = ({ className, plan, ...props }: PricingPlanPriceProps) => {
  const { interval } = usePricing()
  const price = interval === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice
  const monthlyEquivalent = interval === 'yearly' ? Math.round(plan.yearlyPrice / 12) : null

  return (
    <div
      data-slot="pricing-plan-price"
      className={cn('mt-4 flex flex-col items-baseline gap-1', className)}
      {...props}
    >
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-bold tracking-tight">
          {formatCurrency(price, plan.currency)}
        </span>
        <span className="text-sm text-muted-foreground">
          /{interval === 'monthly' ? 'mês' : 'ano'}
        </span>
      </div>
      {monthlyEquivalent !== null && (
        <span className="text-sm text-muted-foreground">
          {formatCurrency(monthlyEquivalent, plan.currency)}/mês
        </span>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// PricingPlanFeatures — feature list
// ---------------------------------------------------------------------------

export type PricingPlanFeaturesProps = ComponentProps<'ul'> & {
  features: PricingFeature[]
}

export const PricingPlanFeatures = ({
  className,
  features,
  ...props
}: PricingPlanFeaturesProps) => (
  <ul
    data-slot="pricing-plan-features"
    className={cn('mt-6 flex flex-col gap-3 text-sm', className)}
    {...props}
  >
    {features.map((feature) => (
      <li key={feature.name} className="flex items-start gap-2">
        {feature.included ? (
          <CheckIcon className="mt-0.5 size-4 shrink-0 text-green-500" />
        ) : (
          <XIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground/50" />
        )}
        <span className={feature.included ? '' : 'text-muted-foreground'}>{feature.name}</span>
      </li>
    ))}
  </ul>
)

// ---------------------------------------------------------------------------
// PricingPlanAction — CTA button
// ---------------------------------------------------------------------------

export type PricingPlanActionProps = ComponentProps<typeof Button> & {
  plan: PricingPlan
}

export const PricingPlanAction = ({ className, plan, ...props }: PricingPlanActionProps) => (
  <div data-slot="pricing-plan-action" className={cn('mt-8', className)}>
    <Button className="w-full" onClick={plan.cta.onAction} {...props}>
      {plan.cta.label}
    </Button>
  </div>
)

// ---------------------------------------------------------------------------
// PricingComparisonTable — feature comparison table
// ---------------------------------------------------------------------------

export type PricingComparisonTableProps = ComponentProps<'table'> & {
  plans: PricingPlan[]
}

export const PricingComparisonTable = ({
  className,
  plans,
  ...props
}: PricingComparisonTableProps) => {
  // Collect all unique feature names across all plans
  const allFeatures = useMemo(() => {
    const featureMap = new Map<string, PricingFeature>()
    for (const plan of plans) {
      for (const feature of plan.features) {
        if (!featureMap.has(feature.name)) {
          featureMap.set(feature.name, feature)
        }
      }
    }
    return [...featureMap.values()]
  }, [plans])

  const getFeature = (plan: PricingPlan, name: string) => plan.features.find((f) => f.name === name)

  return (
    <div data-slot="pricing-comparison-table" className={cn('w-full overflow-x-auto', className)}>
      <table className="w-full text-left text-sm" {...props}>
        <thead>
          <tr className="border-b">
            <th className="py-3 pr-4 font-medium">Feature</th>
            {plans.map((plan) => (
              <th key={plan.id} className="py-3 px-4 font-medium text-center">
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {allFeatures.map((feature) => (
            <tr key={feature.name} className="border-b last:border-0">
              <td className="py-3 pr-4">{feature.name}</td>
              {plans.map((plan) => {
                const f = getFeature(plan, feature.name)
                return (
                  <td key={plan.id} className="py-3 px-4 text-center">
                    {f?.included ? (
                      <CheckIcon className="mx-auto size-4 text-green-500" />
                    ) : (
                      <XIcon className="mx-auto size-4 text-muted-foreground/50" />
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export type { BillingInterval, PricingContextValue }
