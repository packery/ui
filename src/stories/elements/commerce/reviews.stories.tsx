import type { Meta, StoryObj } from '@storybook/react'

import {
  Reviews,
  ReviewsBreakdown,
  ReviewsEmpty,
  ReviewsForm,
  ReviewsHeader,
  ReviewsItem,
  ReviewsItemContent,
  ReviewsItemHeader,
  ReviewsItemPhotos,
  ReviewsItemRating,
  ReviewsList,
  ReviewsSort,
  ReviewsSummary,
} from '#/elements/commerce/reviews'
import type { Product } from '#/elements/commerce/product-cards'
import type { Review } from '#/elements/commerce/reviews'

const meta: Meta<typeof Reviews> = {
  title: 'Elements/Commerce/Reviews',
  component: Reviews,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof Reviews>

const sampleProduct: Product = {
  id: '1',
  name: 'Tênis Runner Pro',
  image: 'https://placehold.co/600x600',
  price: 29990,
  compareAtPrice: 39990,
}

const sampleReviews: Review[] = [
  {
    id: 'r1',
    productId: '1',
    userName: 'João Silva',
    userAvatar: undefined,
    rating: 5,
    title: 'Excelente tênis!',
    text: 'Comprei para corrida e superou minhas expectativas. Muito confortável e leve.',
    photos: ['https://placehold.co/200x200'],
    date: new Date('2026-04-15'),
    helpful: 12,
  },
  {
    id: 'r2',
    productId: '1',
    userName: 'Maria Souza',
    userAvatar: undefined,
    rating: 4,
    title: 'Bom custo-benefício',
    text: 'Gostei bastante, mas achei que a numeração é um pouco pequena.',
    date: new Date('2026-04-10'),
    helpful: 5,
  },
  {
    id: 'r3',
    productId: '1',
    userName: 'Pedro Costa',
    userAvatar: undefined,
    rating: 3,
    text: 'Produto razoável. Esperava mais pelo preço.',
    date: new Date('2026-03-28'),
    helpful: 2,
  },
  {
    id: 'r4',
    productId: '1',
    userName: 'Ana Oliveira',
    userAvatar: undefined,
    rating: 5,
    title: 'Perfeito!',
    text: 'Já é o segundo que compro. Recomendo demais!',
    photos: ['https://placehold.co/200x200', 'https://placehold.co/200x200'],
    date: new Date('2026-03-15'),
    helpful: 8,
  },
  {
    id: 'r5',
    productId: '1',
    userName: 'Carlos Lima',
    userAvatar: undefined,
    rating: 2,
    title: 'Decepcionado',
    text: 'O solado descolou com menos de um mês de uso.',
    date: new Date('2026-02-20'),
    helpful: 15,
  },
]

export const Default: Story = {
  render: () => (
    <Reviews product={sampleProduct} reviews={sampleReviews}>
      <ReviewsHeader>
        <ReviewsSummary />
        <ReviewsBreakdown />
      </ReviewsHeader>
      <ReviewsSort />
      <ReviewsList>
        {sampleReviews.map((review) => (
          <ReviewsItem key={review.id} review={review}>
            <ReviewsItemHeader review={review} />
            <ReviewsItemRating rating={review.rating} />
            <ReviewsItemContent review={review} />
            {review.photos && review.photos.length > 0 && (
              <ReviewsItemPhotos photos={review.photos} />
            )}
          </ReviewsItem>
        ))}
      </ReviewsList>
    </Reviews>
  ),
}

export const EmptyState: Story = {
  render: () => (
    <Reviews product={sampleProduct} reviews={[]}>
      <ReviewsHeader>
        <ReviewsSummary />
        <ReviewsBreakdown />
      </ReviewsHeader>
      <ReviewsEmpty />
    </Reviews>
  ),
}

export const WithForm: Story = {
  render: () => (
    <div className="space-y-8">
      <Reviews product={sampleProduct} reviews={sampleReviews.slice(0, 2)}>
        <ReviewsHeader>
          <ReviewsSummary />
          <ReviewsBreakdown />
        </ReviewsHeader>
        <ReviewsList>
          {sampleReviews.slice(0, 2).map((review) => (
            <ReviewsItem key={review.id} review={review}>
              <ReviewsItemHeader review={review} />
              <ReviewsItemRating rating={review.rating} />
              <ReviewsItemContent review={review} />
            </ReviewsItem>
          ))}
        </ReviewsList>
      </Reviews>
      <Reviews product={sampleProduct} reviews={sampleReviews.slice(0, 2)}>
        <ReviewsForm />
      </Reviews>
    </div>
  ),
}
