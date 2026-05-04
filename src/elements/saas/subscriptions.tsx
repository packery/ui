'use client'

import type { ComponentProps, ReactNode } from 'react'
import { createContext, memo, useCallback, useContext, useMemo, useState } from 'react'

import { cva } from 'class-variance-authority'

import { Badge } from '#/components/badge'
import { Button } from '#/components/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#/components/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#/components/dialog'
import { Progress } from '#/components/progress'
import { Separator } from '#/components/separator'
import { cn } from '#/lib/utils'
import { AlertTriangleIcon, ArrowUpIcon, CheckIcon, XIcon, ZapIcon } from 'lucide-react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface Plan {
  id: string
  name: string
  price: number
  currency: string
  interval: 'monthly' | 'yearly'
  features: string[]
  highlighted?: boolean
}

export interface UsageMetric {
  label: string
  current: number
  limit: number
  unit: string
  percentage: number
}

// ---------------------------------------------------------------------------
// CVA: planCardVariants
// ---------------------------------------------------------------------------

const planCardVariants = cva('transition-all', {
  variants: {
    highlighted: {
      true: 'ring-2 ring-primary scale-[1.02] bg-primary/5 shadow-md',
      false: '',
    },
  },
  defaultVariants: {
    highlighted: false,
  },
})

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface SubscriptionContextValue {
  currentPlan: Plan | undefined
  availablePlans: Plan[]
  usageMetrics: UsageMetric[]
}

const SubscriptionContext = createContext<SubscriptionContextValue | null>(null)

export const useSubscription = () => {
  const ctx = useContext(SubscriptionContext)
  if (!ctx) {
    throw new Error('Subscription components must be used within SubscriptionManager')
  }
  return ctx
}

// ---------------------------------------------------------------------------
// SubscriptionManager — root container + context provider
// ---------------------------------------------------------------------------

export type SubscriptionManagerProps = ComponentProps<'div'> & {
  plans: Plan[]
  currentPlanId: string
  usageMetrics: UsageMetric[]
}

export const SubscriptionManager = memo(
  ({
    className,
    plans,
    currentPlanId,
    usageMetrics,
    children,
    ...props
  }: SubscriptionManagerProps) => {
    const contextValue = useMemo<SubscriptionContextValue>(() => {
      const currentPlan = plans.find((p) => p.id === currentPlanId)
      return {
        currentPlan,
        availablePlans: plans,
        usageMetrics,
      }
    }, [plans, currentPlanId, usageMetrics])

    return (
      <SubscriptionContext.Provider value={contextValue}>
        <div data-slot="subscription-manager" className={cn('w-full', className)} {...props}>
          {children}
        </div>
      </SubscriptionContext.Provider>
    )
  },
)

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatPrice(price: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

function getProgressColor(percentage: number): string {
  if (percentage >= 95) return 'bg-destructive'
  if (percentage >= 80) return 'bg-yellow-500'
  return 'bg-green-500'
}

// ---------------------------------------------------------------------------
// SubscriptionPlan — individual plan card
// ---------------------------------------------------------------------------

export type SubscriptionPlanProps = ComponentProps<'div'> & {
  plan: Plan
}

export const SubscriptionPlan = memo(({ className, plan, ...props }: SubscriptionPlanProps) => {
  const { currentPlan } = useSubscription()
  const isCurrent = currentPlan?.id === plan.id

  return (
    <div
      data-slot="subscription-plan"
      className={cn(
        planCardVariants({ highlighted: plan.highlighted }),
        'relative flex flex-col rounded-xl border bg-card p-6 shadow-sm',
        className,
      )}
      {...props}
    >
      {plan.highlighted && (
        <div className="absolute -top-3 inset-x-0 flex justify-center">
          <Badge variant="default">Popular</Badge>
        </div>
      )}
      <CardHeader className="p-0">
        <CardTitle>{plan.name}</CardTitle>
        <CardDescription>
          {formatPrice(plan.price, plan.currency)}/{plan.interval}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0 mt-4">
        <ul className="flex flex-col gap-2 text-sm">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-green-500" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="p-0 mt-6">
        <Button className="w-full" variant={isCurrent ? 'outline' : 'default'} disabled={isCurrent}>
          {isCurrent ? 'Current Plan' : plan.highlighted ? 'Upgrade' : 'Switch'}
        </Button>
      </CardFooter>
    </div>
  )
})

// ---------------------------------------------------------------------------
// SubscriptionCurrent — current plan detail
// ---------------------------------------------------------------------------

export type SubscriptionCurrentProps = ComponentProps<'div'>

export const SubscriptionCurrent = memo(({ className, ...props }: SubscriptionCurrentProps) => {
  const { currentPlan, usageMetrics } = useSubscription()

  if (!currentPlan) return null

  return (
    <div
      data-slot="subscription-current"
      className={cn('rounded-xl border bg-card p-6 shadow-sm', className)}
      {...props}
    >
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
          <ZapIcon className="size-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold">{currentPlan.name} Plan</h3>
          <p className="text-sm text-muted-foreground">
            {formatPrice(currentPlan.price, currentPlan.currency)}/{currentPlan.interval}
          </p>
        </div>
      </div>

      <Separator className="my-4" />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <p className="text-sm text-muted-foreground">Billing Cycle</p>
          <p className="font-medium capitalize">{currentPlan.interval}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Next Renewal</p>
          <p className="font-medium">
            {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Features</p>
          <p className="font-medium">{currentPlan.features.length} included</p>
        </div>
      </div>

      {usageMetrics.length > 0 && (
        <>
          <Separator className="my-4" />
          <div className="space-y-3">
            <h4 className="text-sm font-medium">Current Usage</h4>
            {usageMetrics.map((metric) => (
              <div key={metric.label} className="flex items-center gap-3">
                <span className="w-20 text-sm text-muted-foreground">{metric.label}</span>
                <Progress value={metric.percentage} className="flex-1" />
                <span className="w-20 text-right text-sm tabular-nums">
                  {metric.current}/{metric.limit} {metric.unit}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
})

// ---------------------------------------------------------------------------
// SubscriptionUpgrade — upgrade comparison dialog
// ---------------------------------------------------------------------------

export type SubscriptionUpgradeProps = ComponentProps<typeof Dialog> & {
  targetPlan: Plan
  children: ReactNode
}

export const SubscriptionUpgrade = ({
  targetPlan,
  children,
  ...props
}: SubscriptionUpgradeProps) => {
  const { currentPlan } = useSubscription()
  const [open, setOpen] = useState(false)

  const handleConfirm = useCallback(() => {
    setOpen(false)
  }, [])

  return (
    <Dialog open={open} onOpenChange={setOpen} {...props}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent data-slot="subscription-upgrade" className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Upgrade to {targetPlan.name}</DialogTitle>
          <DialogDescription>Review the changes before confirming your upgrade.</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4">
          {/* Current Plan */}
          {currentPlan && (
            <div className="rounded-lg border p-4">
              <p className="text-xs font-medium text-muted-foreground uppercase">Current</p>
              <p className="mt-1 font-semibold">{currentPlan.name}</p>
              <p className="text-sm text-muted-foreground">
                {formatPrice(currentPlan.price, currentPlan.currency)}/{currentPlan.interval}
              </p>
              <ul className="mt-3 flex flex-col gap-1 text-sm">
                {currentPlan.features.map((f) => (
                  <li key={f} className="flex items-center gap-1.5 text-muted-foreground">
                    <CheckIcon className="size-3 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Target Plan */}
          <div className="rounded-lg border border-primary bg-primary/5 p-4">
            <p className="text-xs font-medium text-primary uppercase">New</p>
            <p className="mt-1 font-semibold">{targetPlan.name}</p>
            <p className="text-sm text-muted-foreground">
              {formatPrice(targetPlan.price, targetPlan.currency)}/{targetPlan.interval}
            </p>
            <ul className="mt-3 flex flex-col gap-1 text-sm">
              {targetPlan.features.map((f: string) => (
                <li key={f} className="flex items-center gap-1.5">
                  <CheckIcon className="size-3 shrink-0 text-green-500" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleConfirm}>
            <ArrowUpIcon className="mr-1.5 size-4" />
            Confirm Upgrade
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// SubscriptionCancel — multi-step cancellation dialog
// ---------------------------------------------------------------------------

export type SubscriptionCancelProps = ComponentProps<typeof Dialog> & {
  children: ReactNode
}

const CANCEL_REASONS = [
  'Too expensive',
  'Not using it enough',
  'Missing features',
  'Found a better alternative',
  'Poor customer support',
  'Other',
] as const

export const SubscriptionCancel = ({ children, ...props }: SubscriptionCancelProps) => {
  const { currentPlan } = useSubscription()
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<'reason' | 'confirm' | 'feedback'>('reason')
  const [reason, setReason] = useState<string>('')
  const [feedback, setFeedback] = useState('')

  const handleOpenChange = useCallback((next: boolean) => {
    setOpen(next)
    if (!next) {
      setStep('reason')
      setReason('')
      setFeedback('')
    }
  }, [])

  return (
    <Dialog open={open} onOpenChange={handleOpenChange} {...props}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent data-slot="subscription-cancel" className="sm:max-w-md">
        {/* Step 1: Reason */}
        {step === 'reason' && (
          <>
            <DialogHeader>
              <DialogTitle>Cancel Subscription</DialogTitle>
              <DialogDescription>
                We are sorry to see you go. Please tell us why you are canceling.
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-col gap-2">
              {CANCEL_REASONS.map((r) => (
                <label
                  key={r}
                  className={cn(
                    'flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm transition-colors',
                    reason === r ? 'border-primary bg-primary/5' : 'hover:bg-muted',
                  )}
                >
                  <input
                    type="radio"
                    name="cancel-reason"
                    value={r}
                    checked={reason === r}
                    onChange={(e) => setReason(e.target.value)}
                    className="sr-only"
                  />
                  {reason === r ? (
                    <div className="flex size-4 items-center justify-center rounded-full border border-primary bg-primary">
                      <div className="size-2 rounded-full bg-primary-foreground" />
                    </div>
                  ) : (
                    <div className="size-4 rounded-full border" />
                  )}
                  {r}
                </label>
              ))}
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Keep Subscription
              </Button>
              <Button variant="destructive" onClick={() => setStep('confirm')} disabled={!reason}>
                Continue
              </Button>
            </DialogFooter>
          </>
        )}

        {/* Step 2: Confirmation */}
        {step === 'confirm' && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <AlertTriangleIcon className="size-5 text-destructive" />
                Confirm Cancellation
              </DialogTitle>
              <DialogDescription>
                This action cannot be undone. Your {currentPlan?.name} plan will be canceled
                immediately and you will lose access to all premium features.
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
              <p className="text-sm">
                Plan: <span className="font-medium">{currentPlan?.name}</span>
                {' · '}
                {currentPlan && formatPrice(currentPlan.price, currentPlan.currency)}/
                {currentPlan?.interval}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Reason: {reason}</p>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setStep('reason')}>
                Go Back
              </Button>
              <Button variant="destructive" onClick={() => setStep('feedback')}>
                Continue Cancellation
              </Button>
            </DialogFooter>
          </>
        )}

        {/* Step 3: Feedback */}
        {step === 'feedback' && (
          <>
            <DialogHeader>
              <DialogTitle>Final Step</DialogTitle>
              <DialogDescription>
                Any additional feedback? We would love to improve.
              </DialogDescription>
            </DialogHeader>

            <textarea
              className="min-h-[100px] w-full rounded-lg border bg-transparent p-3 text-sm placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20 focus:outline-none"
              placeholder="Tell us more about your experience..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />

            <DialogFooter>
              <Button variant="outline" onClick={() => setStep('confirm')}>
                Go Back
              </Button>
              <Button variant="destructive" onClick={() => setOpen(false)}>
                Cancel Subscription
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// SubscriptionUsage — usage meters with progress bars
// ---------------------------------------------------------------------------

export type SubscriptionUsageProps = ComponentProps<'div'>

export const SubscriptionUsage = ({ className, ...props }: SubscriptionUsageProps) => {
  const { usageMetrics } = useSubscription()

  return (
    <div data-slot="subscription-usage" className={cn('flex flex-col gap-4', className)} {...props}>
      {usageMetrics.map((metric) => (
        <div key={metric.label} className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{metric.label}</span>
              {metric.percentage >= 95 && <AlertTriangleIcon className="size-4 text-destructive" />}
            </div>
            <span className="text-sm tabular-nums text-muted-foreground">
              {metric.current.toLocaleString()}/{metric.limit.toLocaleString()} {metric.unit}
            </span>
          </div>
          <Progress
            value={metric.percentage}
            className={cn('h-2', getProgressColor(metric.percentage))}
          />
        </div>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export { planCardVariants }
