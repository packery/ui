'use client'

import { Avatar, AvatarFallback } from '#/components/avatar'
import { Button } from '#/components/button'
import { Input } from '#/components/input'
import { Progress } from '#/components/progress'
import { Rating } from '#/components/rating'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#/components/select'
import { Separator } from '#/components/separator'
import { Textarea } from '#/components/textarea'
import { cn } from '#/lib/utils'
import { StarIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { createContext, memo, useContext, useMemo, useState } from 'react'

import type { Product } from './product-cards'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface Review {
  id: string
  productId: string
  userName: string
  userAvatar?: string
  rating: number
  title?: string
  text: string
  photos?: string[]
  date: Date
  helpful?: number
}

export interface ReviewsSummaryData {
  average: number
  total: number
  distribution: Record<number, number>
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

type SortOption = 'recent' | 'highest' | 'lowest' | 'helpful'

interface ReviewsContextValue {
  product: Product
  reviews: Review[]
  sortedReviews: Review[]
  summary: ReviewsSummaryData
  sortBy: SortOption
  setSortBy: (s: SortOption) => void
}

const ReviewsContext = createContext<ReviewsContextValue | null>(null)

export const useReviews = () => {
  const context = useContext(ReviewsContext)
  if (!context) {
    throw new Error('Reviews components must be used within Reviews')
  }
  return context
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function computeSummary(reviews: Review[]): ReviewsSummaryData {
  if (reviews.length === 0)
    return { average: 0, total: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } }

  const total = reviews.length
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / total
  const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  for (const r of reviews) {
    distribution[r.rating] = (distribution[r.rating] || 0) + 1
  }

  return { average: Math.round(avg * 10) / 10, total, distribution }
}

function sortReviews(reviews: Review[], sortBy: SortOption): Review[] {
  const sorted = [...reviews]
  switch (sortBy) {
    case 'recent':
      return sorted.sort((a, b) => b.date.getTime() - a.date.getTime())
    case 'highest':
      return sorted.sort((a, b) => b.rating - a.rating)
    case 'lowest':
      return sorted.sort((a, b) => a.rating - b.rating)
    case 'helpful':
      return sorted.sort((a, b) => (b.helpful || 0) - (a.helpful || 0))
  }
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// ---------------------------------------------------------------------------
// Reviews — Provider
// ---------------------------------------------------------------------------

export type ReviewsProps = ComponentProps<'div'> & {
  product: Product
  reviews: Review[]
}

export const Reviews = memo(({ className, product, reviews, children, ...props }: ReviewsProps) => {
  const summary = useMemo(() => computeSummary(reviews), [reviews])
  const [sortBy, setSortBy] = useState<SortOption>('recent')

  const sortedReviews = useMemo(() => sortReviews(reviews, sortBy), [reviews, sortBy])

  const contextValue = useMemo<ReviewsContextValue>(
    () => ({ product, reviews, sortedReviews, summary, sortBy, setSortBy }),
    [product, reviews, sortedReviews, summary, sortBy],
  )

  return (
    <ReviewsContext.Provider value={contextValue}>
      <div data-slot="reviews" className={cn('space-y-6', className)} {...props}>
        {children}
      </div>
    </ReviewsContext.Provider>
  )
})

// ---------------------------------------------------------------------------
// ReviewsHeader
// ---------------------------------------------------------------------------

export type ReviewsHeaderProps = ComponentProps<'div'>

export const ReviewsHeader = ({ className, ...props }: ReviewsHeaderProps) => (
  <div
    data-slot="reviews-header"
    className={cn('flex flex-col gap-6 sm:flex-row', className)}
    {...props}
  />
)

// ---------------------------------------------------------------------------
// ReviewsSummary
// ---------------------------------------------------------------------------

export type ReviewsSummaryProps = ComponentProps<'div'>

export const ReviewsSummary = ({ className, ...props }: ReviewsSummaryProps) => {
  const { summary } = useReviews()

  return (
    <div
      data-slot="reviews-summary"
      className={cn('flex flex-col items-center gap-2', className)}
      {...props}
    >
      <span className="text-4xl font-bold">{summary.average.toFixed(1)}</span>
      <Rating value={Math.round(summary.average)} max={5} readOnly size="sm" />
      <span className="text-sm text-muted-foreground">
        {summary.total} {summary.total === 1 ? 'avaliação' : 'avaliações'}
      </span>
    </div>
  )
}

// ---------------------------------------------------------------------------
// ReviewsBreakdown
// ---------------------------------------------------------------------------

export type ReviewsBreakdownProps = ComponentProps<'div'>

export const ReviewsBreakdown = ({ className, ...props }: ReviewsBreakdownProps) => {
  const { summary } = useReviews()

  const levels = [5, 4, 3, 2, 1] as const

  return (
    <div data-slot="reviews-breakdown" className={cn('flex-1 space-y-2', className)} {...props}>
      {levels.map((level) => {
        const count = summary.distribution[level] || 0
        const percentage = summary.total > 0 ? (count / summary.total) * 100 : 0

        return (
          <div key={level} className="flex items-center gap-2 text-sm">
            <span className="w-8 text-right text-muted-foreground">{level}★</span>
            <Progress value={percentage} className="h-2 flex-1" />
            <span className="w-8 text-right text-muted-foreground">{count}</span>
          </div>
        )
      })}
    </div>
  )
}

// ---------------------------------------------------------------------------
// ReviewsSort
// ---------------------------------------------------------------------------

export type ReviewsSortProps = ComponentProps<'div'>

export const ReviewsSort = ({ className, ...props }: ReviewsSortProps) => {
  const { sortBy, setSortBy } = useReviews()

  const options: Array<{ value: SortOption; label: string }> = [
    { value: 'recent', label: 'Mais recentes' },
    { value: 'highest', label: 'Maior nota' },
    { value: 'lowest', label: 'Menor nota' },
    { value: 'helpful', label: 'Mais úteis' },
  ]

  return (
    <div data-slot="reviews-sort" className={cn(className)} {...props}>
      <Select value={sortBy} onValueChange={(value: string) => setSortBy(value as SortOption)}>
        <SelectTrigger className="w-45">
          <SelectValue placeholder="Ordenar por" />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

// ---------------------------------------------------------------------------
// ReviewsList
// ---------------------------------------------------------------------------

export type ReviewsListProps = ComponentProps<'div'>

export const ReviewsList = ({ className, ...props }: ReviewsListProps) => (
  <div data-slot="reviews-list" className={cn('space-y-6', className)} {...props} />
)

// ---------------------------------------------------------------------------
// ReviewsItem
// ---------------------------------------------------------------------------

export type ReviewsItemProps = ComponentProps<'div'> & {
  review: Review
}

export const ReviewsItem = ({
  className,
  review: _review,
  children,
  ...props
}: ReviewsItemProps) => (
  <div data-slot="reviews-item" className={cn(className)} {...props}>
    <Separator className="mb-3" />
    <div className="space-y-3">{children}</div>
  </div>
)

// ---------------------------------------------------------------------------
// ReviewsItemHeader
// ---------------------------------------------------------------------------

export type ReviewsItemHeaderProps = ComponentProps<'div'> & {
  review: Review
}

export const ReviewsItemHeader = ({ className, review, ...props }: ReviewsItemHeaderProps) => (
  <div
    data-slot="reviews-item-header"
    className={cn('flex items-center gap-3', className)}
    {...props}
  >
    <Avatar size="sm">
      <AvatarFallback>{getInitials(review.userName)}</AvatarFallback>
    </Avatar>
    <div>
      <p className="text-sm font-medium">{review.userName}</p>
      <p className="text-xs text-muted-foreground">{formatDate(review.date)}</p>
    </div>
  </div>
)

// ---------------------------------------------------------------------------
// ReviewsItemRating
// ---------------------------------------------------------------------------

export type ReviewsItemRatingProps = ComponentProps<typeof Rating> & {
  rating: number
}

export const ReviewsItemRating = ({ className, rating, ...props }: ReviewsItemRatingProps) => (
  <Rating
    data-slot="reviews-item-rating"
    value={rating}
    max={5}
    readOnly
    size="sm"
    className={cn(className)}
    {...props}
  />
)

// ---------------------------------------------------------------------------
// ReviewsItemContent
// ---------------------------------------------------------------------------

export type ReviewsItemContentProps = ComponentProps<'div'> & {
  review: Review
}

export const ReviewsItemContent = ({ className, review, ...props }: ReviewsItemContentProps) => (
  <div data-slot="reviews-item-content" className={cn('space-y-1', className)} {...props}>
    {review.title && <p className="text-sm font-semibold">{review.title}</p>}
    <p className="text-sm text-muted-foreground">{review.text}</p>
  </div>
)

// ---------------------------------------------------------------------------
// ReviewsItemPhotos
// ---------------------------------------------------------------------------

export type ReviewsItemPhotosProps = ComponentProps<'div'> & {
  photos: string[]
}

export const ReviewsItemPhotos = ({ className, photos, ...props }: ReviewsItemPhotosProps) => (
  <div
    data-slot="reviews-item-photos"
    className={cn('flex gap-2 overflow-x-auto', className)}
    {...props}
  >
    {photos.map((photo, index) => (
      <img
        key={index}
        src={photo}
        alt={`Foto ${index + 1}`}
        className="size-16 rounded-md border object-cover"
      />
    ))}
  </div>
)

// ---------------------------------------------------------------------------
// ReviewsForm
// ---------------------------------------------------------------------------

export type ReviewsFormProps = ComponentProps<'form'>

export const ReviewsForm = memo(({ className, onSubmit, ...props }: ReviewsFormProps) => {
  const [rating, setRating] = useState(0)
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (rating === 0 || !text.trim())
      return // React 19 types: cast to align FormEvent with intrinsic onSubmit
    ;(onSubmit as React.FormEventHandler<HTMLFormElement> | undefined)?.(event)
  }

  return (
    <form
      data-slot="reviews-form"
      className={cn('space-y-4', className)}
      onSubmit={handleSubmit}
      {...props}
    >
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Sua avaliação</label>
        <Rating value={rating} onValueChange={setRating} size="md" />
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Título (opcional)</label>
        <Input
          value={title}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => setTitle(event.target.value)}
          placeholder="Resumo da sua experiência"
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Comentário</label>
        <Textarea
          value={text}
          onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => setText(event.target.value)}
          placeholder="Conte sua experiência com o produto"
          rows={4}
        />
      </div>
      <Button type="submit" disabled={rating === 0 || !text.trim()}>
        Enviar avaliação
      </Button>
    </form>
  )
})

// ---------------------------------------------------------------------------
// ReviewsEmpty
// ---------------------------------------------------------------------------

export type ReviewsEmptyProps = ComponentProps<'div'>

export const ReviewsEmpty = ({ className, ...props }: ReviewsEmptyProps) => (
  <div
    data-slot="reviews-empty"
    className={cn('flex flex-col items-center justify-center gap-4 py-12', className)}
    {...props}
  >
    <StarIcon className="size-12 text-muted-foreground/30" />
    <p className="text-sm text-muted-foreground">Seja o primeiro a avaliar</p>
  </div>
)

// ---------------------------------------------------------------------------
// displayNames
// ---------------------------------------------------------------------------

Reviews.displayName = 'Reviews'
ReviewsHeader.displayName = 'ReviewsHeader'
ReviewsSummary.displayName = 'ReviewsSummary'
ReviewsBreakdown.displayName = 'ReviewsBreakdown'
ReviewsSort.displayName = 'ReviewsSort'
ReviewsList.displayName = 'ReviewsList'
ReviewsItem.displayName = 'ReviewsItem'
ReviewsItemHeader.displayName = 'ReviewsItemHeader'
ReviewsItemRating.displayName = 'ReviewsItemRating'
ReviewsItemContent.displayName = 'ReviewsItemContent'
ReviewsItemPhotos.displayName = 'ReviewsItemPhotos'
ReviewsForm.displayName = 'ReviewsForm'
ReviewsEmpty.displayName = 'ReviewsEmpty'
