'use client'

import { Badge } from '#/components/badge'
import { Button } from '#/components/button'
import { Card, CardContent } from '#/components/card'
import { cn } from '#/lib/utils'
import { CheckIcon, ChevronRightIcon, ClockIcon, CopyIcon, TagIcon, XIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { createContext, memo, useCallback, useContext, useEffect, useMemo, useState } from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface PromoBannerData {
  id: string
  title: string
  description?: string
  variant?: 'default' | 'subtle' | 'accent' | 'gradient'
  couponCode?: string
  expiresAt?: Date
  cta?: { label: string; href?: string; onAction?: () => void }
  dismissible?: boolean
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface PromoBannersContextValue {
  dismissedIds: Set<string>
  dismissBanner: (id: string) => void
}

const PromoBannersContext = createContext<PromoBannersContextValue | null>(null)

export const usePromoBanners = () => {
  const ctx = useContext(PromoBannersContext)
  if (!ctx) throw new Error('PromoBanners components must be used within PromoBanners')
  return ctx
}

// ---------------------------------------------------------------------------
// PromoBanners — container + dismiss provider
// ---------------------------------------------------------------------------

export type PromoBannersProps = ComponentProps<'div'>

export const PromoBanners = memo(({ className, children, ...props }: PromoBannersProps) => {
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set())

  const dismissBanner = useCallback((id: string) => {
    setDismissedIds((prev) => {
      const next = new Set(prev)
      next.add(id)
      return next
    })
  }, [])

  const contextValue = useMemo(
    () => ({ dismissedIds, dismissBanner }),
    [dismissedIds, dismissBanner],
  )

  return (
    <PromoBannersContext.Provider value={contextValue}>
      <div data-slot="promo-banners" className={cn('space-y-4', className)} {...props}>
        {children}
      </div>
    </PromoBannersContext.Provider>
  )
})

// ---------------------------------------------------------------------------
// PromoBanner — individual banner with 4 visual variants
// ---------------------------------------------------------------------------

const variantClasses: Record<string, string> = {
  default: 'bg-primary text-primary-foreground',
  subtle: 'bg-muted text-foreground',
  accent: 'bg-accent text-accent-foreground',
  gradient: 'bg-gradient-to-r from-primary to-accent text-primary-foreground',
}

export type PromoBannerProps = ComponentProps<'div'> & {
  variant?: 'default' | 'subtle' | 'accent' | 'gradient'
}

export const PromoBanner = memo(
  ({ className, variant = 'default', children, ...props }: PromoBannerProps) => {
    return (
      <div
        data-slot="promo-banner"
        className={cn('rounded-lg p-4 sm:p-6', variantClasses[variant], className)}
        {...props}
      >
        {children}
      </div>
    )
  },
)

// ---------------------------------------------------------------------------
// PromoBannerContent — text content wrapper
// ---------------------------------------------------------------------------

export type PromoBannerContentProps = ComponentProps<'div'>

export const PromoBannerContent = ({ className, ...props }: PromoBannerContentProps) => (
  <div data-slot="promo-banner-content" className={cn('space-y-2', className)} {...props} />
)

// ---------------------------------------------------------------------------
// PromoBannerTitle — promo headline
// ---------------------------------------------------------------------------

export type PromoBannerTitleProps = ComponentProps<'h2'>

export const PromoBannerTitle = ({ className, ...props }: PromoBannerTitleProps) => (
  <h2
    data-slot="promo-banner-title"
    className={cn('text-lg sm:text-xl font-bold', className)}
    {...props}
  />
)

// ---------------------------------------------------------------------------
// PromoBannerDescription — promo details
// ---------------------------------------------------------------------------

export type PromoBannerDescriptionProps = ComponentProps<'p'>

export const PromoBannerDescription = ({ className, ...props }: PromoBannerDescriptionProps) => (
  <p
    data-slot="promo-banner-description"
    className={cn('text-sm opacity-90', className)}
    {...props}
  />
)

// ---------------------------------------------------------------------------
// PromoBannerAction — CTA button
// ---------------------------------------------------------------------------

export type PromoBannerActionProps = ComponentProps<typeof Button>

export const PromoBannerAction = ({ className, children, ...props }: PromoBannerActionProps) => (
  <Button
    data-slot="promo-banner-action"
    variant="secondary"
    size="sm"
    className={cn('mt-2', className)}
    {...props}
  >
    {children}
    <ChevronRightIcon />
  </Button>
)

// ---------------------------------------------------------------------------
// PromoBannerTimer — countdown display
// ---------------------------------------------------------------------------

export type PromoBannerTimerProps = ComponentProps<'div'> & {
  expiresAt: Date
}

export const PromoBannerTimer = ({ className, expiresAt, ...props }: PromoBannerTimerProps) => {
  const calcRemaining = useCallback(() => {
    const diff = expiresAt.getTime() - Date.now()
    if (diff <= 0) return { expired: true, hours: '00', minutes: '00', seconds: '00' }
    const hours = Math.floor(diff / 3_600_000)
    const minutes = Math.floor((diff % 3_600_000) / 60_000)
    const seconds = Math.floor((diff % 60_000) / 1000)
    return {
      expired: false,
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    }
  }, [expiresAt])

  const [remaining, setRemaining] = useState(calcRemaining)

  useEffect(() => {
    const interval = setInterval(() => setRemaining(calcRemaining()), 1000)
    return () => clearInterval(interval)
  }, [calcRemaining])

  return (
    <div
      data-slot="promo-banner-timer"
      className={cn('flex items-center gap-2 text-sm font-mono', className)}
      {...props}
    >
      <ClockIcon className="size-4" />
      {remaining.expired ? (
        <span>Expirado</span>
      ) : (
        <span>
          {remaining.hours}:{remaining.minutes}:{remaining.seconds} restantes
        </span>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// PromoBannerClose — dismiss button (requires PromoBanners context)
// ---------------------------------------------------------------------------

export type PromoBannerCloseProps = ComponentProps<typeof Button> & {
  bannerId: string
}

export const PromoBannerClose = ({ className, bannerId, ...props }: PromoBannerCloseProps) => {
  const { dismissedIds, dismissBanner } = usePromoBanners()

  if (dismissedIds.has(bannerId)) return null

  return (
    <Button
      data-slot="promo-banner-close"
      variant="ghost"
      size="icon-xs"
      className={cn('absolute top-2 right-2', className)}
      onClick={() => dismissBanner(bannerId)}
      aria-label="Fechar banner"
      {...props}
    >
      <XIcon />
    </Button>
  )
}

// ---------------------------------------------------------------------------
// PromoCoupon — coupon card
// ---------------------------------------------------------------------------

export type PromoCouponProps = ComponentProps<typeof Card> & {
  code: string
  description?: string
}

export const PromoCoupon = ({
  className,
  code,
  description,
  children,
  ...props
}: PromoCouponProps) => (
  <Card data-slot="promo-coupon" size="sm" className={cn(className)} {...props}>
    <CardContent className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <TagIcon className="size-5 shrink-0 text-primary" />
        <div className="min-w-0">
          <PromoCouponCode code={code} />
          {description && (
            <p className="text-xs text-muted-foreground mt-1 truncate">{description}</p>
          )}
        </div>
      </div>
      <PromoCouponCopy code={code} />
    </CardContent>
    {children}
  </Card>
)

// ---------------------------------------------------------------------------
// PromoCouponCode — dashed-border coupon display
// ---------------------------------------------------------------------------

export type PromoCouponCodeProps = ComponentProps<'span'> & {
  code: string
}

export const PromoCouponCode = ({ className, code, ...props }: PromoCouponCodeProps) => (
  <span
    data-slot="promo-coupon-code"
    className={cn(
      'font-mono text-sm border border-dashed border-primary/50 px-2 py-1 rounded select-all',
      className,
    )}
    {...props}
  >
    {code}
  </span>
)

// ---------------------------------------------------------------------------
// PromoCouponCopy — copy button with "Copiado!" feedback
// ---------------------------------------------------------------------------

export type PromoCouponCopyProps = ComponentProps<typeof Button> & {
  code: string
}

export const PromoCouponCopy = ({ className, code, ...props }: PromoCouponCopyProps) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard API may not be available (e.g. in test envs)
    }
  }, [code])

  return (
    <Button
      data-slot="promo-coupon-copy"
      variant="outline"
      size="sm"
      className={cn('shrink-0 gap-1.5', className)}
      onClick={handleCopy}
      {...props}
    >
      {copied ? (
        <>
          <CheckIcon className="size-4 text-green-600" />
          Copiado!
        </>
      ) : (
        <>
          <CopyIcon className="size-4" />
          Copiar
        </>
      )}
    </Button>
  )
}
