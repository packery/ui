'use client'

import { Badge } from '#/components/badge'
import { Card, CardContent } from '#/components/card'
import { Skeleton } from '#/components/skeleton'
import { formatCurrency, formatDiscountPercentage } from '#/lib/format'
import { cn } from '#/lib/utils'
import type { ComponentProps } from 'react'
import { memo, useState } from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface Product {
  id: string
  name: string
  description?: string
  image: string
  price: number
  compareAtPrice?: number
  currency?: string
  variants?: ProductVariant[]
  badges?: string[]
}

export interface ProductVariant {
  id: string
  name: string
  options: string[]
}

// ---------------------------------------------------------------------------
// ProductCards — responsive grid container
// ---------------------------------------------------------------------------

export type ProductCardsProps = ComponentProps<'div'> & {
  columns?: 2 | 3 | 4
}

export const ProductCards = ({ className, columns = 3, ...props }: ProductCardsProps) => {
  const columnsClass = {
    2: 'sm:grid-cols-2 lg:grid-cols-2',
    3: 'sm:grid-cols-2 lg:grid-cols-3',
    4: 'sm:grid-cols-2 lg:grid-cols-4',
  }[columns]

  return (
    <div
      data-slot="product-cards"
      className={cn('grid grid-cols-1 gap-6', columnsClass, className)}
      {...props}
    />
  )
}

// ---------------------------------------------------------------------------
// ProductCard — individual card with variant support
// ---------------------------------------------------------------------------

export type ProductCardProps = ComponentProps<typeof Card> & {
  variant?: 'default' | 'compact' | 'horizontal'
  asLink?: boolean
  href?: string
}

export const ProductCard = memo(
  ({
    className,
    variant = 'default',
    asLink = false,
    href,
    children,
    ...props
  }: ProductCardProps) => {
    const card = (
      <Card
        data-slot="product-card"
        size={variant === 'compact' ? 'sm' : 'default'}
        className={cn(
          variant === 'horizontal' && 'sm:flex-row',
          'transition-shadow hover:shadow-md',
          className,
        )}
        {...props}
      >
        {children}
      </Card>
    )

    if (asLink && href) {
      return <a href={href}>{card}</a>
    }

    return card
  },
)

// ---------------------------------------------------------------------------
// ProductCardImage — image with shimmer placeholder
// ---------------------------------------------------------------------------

export type ProductCardImageProps = ComponentProps<'img'> & {
  aspectRatio?: '1/1' | '4/3' | '16/9'
}

export const ProductCardImage = ({
  className,
  aspectRatio = '1/1',
  alt,
  ...props
}: ProductCardImageProps) => {
  const [loading, setLoading] = useState(true)

  const aspectClass = {
    '1/1': 'aspect-square',
    '4/3': 'aspect-4/3',
    '16/9': 'aspect-video',
  }[aspectRatio]

  return (
    <div className="relative w-full">
      {loading && <Skeleton className={cn('absolute inset-0 rounded-t-lg', aspectClass)} />}
      <img
        data-slot="product-card-image"
        alt={alt}
        className={cn(
          'w-full rounded-t-lg object-cover',
          aspectClass,
          loading && 'invisible',
          className,
        )}
        onLoad={() => setLoading(false)}
        onError={() => setLoading(false)}
        {...props}
      />
    </div>
  )
}

// ---------------------------------------------------------------------------
// ProductCardContent — text content wrapper
// ---------------------------------------------------------------------------

export type ProductCardContentProps = ComponentProps<'div'>

export const ProductCardContent = ({ className, ...props }: ProductCardContentProps) => (
  <CardContent
    data-slot="product-card-content"
    className={cn('p-4 space-y-2', className)}
    {...props}
  />
)

// ---------------------------------------------------------------------------
// ProductCardTitle — product name
// ---------------------------------------------------------------------------

export type ProductCardTitleProps = ComponentProps<'h3'>

export const ProductCardTitle = ({ className, ...props }: ProductCardTitleProps) => (
  <h3
    data-slot="product-card-title"
    className={cn('font-medium text-sm line-clamp-2', className)}
    {...props}
  />
)

// ---------------------------------------------------------------------------
// ProductCardPrice — price display with optional strikethrough
// ---------------------------------------------------------------------------

export type ProductCardPriceProps = ComponentProps<'div'> & {
  price: number
  compareAtPrice?: number
  currency?: string
}

export const ProductCardPrice = memo(
  ({ className, price, compareAtPrice, currency = 'BRL', ...props }: ProductCardPriceProps) => {
    if (compareAtPrice && compareAtPrice > price) {
      const discount = formatDiscountPercentage(compareAtPrice, price)

      return (
        <div
          data-slot="product-card-price"
          className={cn('flex flex-wrap items-center gap-2', className)}
          {...props}
        >
          <span className="text-muted-foreground text-xs line-through">
            {formatCurrency(compareAtPrice, currency)}
          </span>
          <span className="text-sm font-semibold">{formatCurrency(price, currency)}</span>
          <span className="text-green-600 text-xs font-medium">{discount}% OFF</span>
        </div>
      )
    }

    return (
      <div data-slot="product-card-price" className={cn(className)} {...props}>
        <span className="text-sm font-semibold">{formatCurrency(price, currency)}</span>
      </div>
    )
  },
)

// ---------------------------------------------------------------------------
// ProductCardBadge — discount / promo badge
// ---------------------------------------------------------------------------

export type ProductCardBadgeProps = ComponentProps<typeof Badge> & {
  label: string
}

export const ProductCardBadge = ({ className, label, ...props }: ProductCardBadgeProps) => (
  <Badge
    data-slot="product-card-badge"
    className={cn('absolute top-2 left-2 z-10', className)}
    variant="destructive"
    {...props}
  >
    {label}
  </Badge>
)
