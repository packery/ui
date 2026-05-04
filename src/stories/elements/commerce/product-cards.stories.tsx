import type { Meta, StoryObj } from '@storybook/react'

import {
  ProductCard,
  ProductCardBadge,
  ProductCardContent,
  ProductCardImage,
  ProductCardPrice,
  ProductCardTitle,
  ProductCards,
} from '#/elements/commerce/product-cards'
import type { Product } from '#/elements/commerce/product-cards'

const meta: Meta<typeof ProductCards> = {
  title: 'Elements/Commerce/ProductCards',
  component: ProductCards,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof ProductCards>

const sampleProduct: Product = {
  id: '1',
  name: 'Tênis Runner Pro',
  image: 'https://placehold.co/600x600',
  price: 29990,
  compareAtPrice: 39990,
  badges: ['30% OFF'],
}

const products: Product[] = [
  sampleProduct,
  {
    id: '2',
    name: 'Camiseta DryFit Esportiva com Tecnologia de Secagem Rápida',
    image: 'https://placehold.co/600x600',
    price: 8990,
    badges: ['Novo'],
  },
  {
    id: '3',
    name: 'Jaqueta Corta-Vento Impermeável',
    image: 'https://placehold.co/600x600',
    price: 24990,
    compareAtPrice: 29990,
  },
]

function renderCard(product: Product, variant?: 'default' | 'compact' | 'horizontal') {
  return (
    <ProductCard key={product.id} variant={variant}>
      <ProductCardImage src={product.image} alt={product.name} />
      {product.badges?.map((badge: string) => (
        <ProductCardBadge key={badge} label={badge} />
      ))}
      <ProductCardContent>
        <ProductCardTitle>{product.name}</ProductCardTitle>
        <ProductCardPrice price={product.price} compareAtPrice={product.compareAtPrice} />
      </ProductCardContent>
    </ProductCard>
  )
}

export const Default: Story = {
  render: () => <ProductCards>{products.map((p) => renderCard(p))}</ProductCards>,
}

export const Compact: Story = {
  render: () => <ProductCards>{products.map((p) => renderCard(p, 'compact'))}</ProductCards>,
}

export const Horizontal: Story = {
  render: () => <ProductCards>{products.map((p) => renderCard(p, 'horizontal'))}</ProductCards>,
}

export const SingleProductAllVariants: Story = {
  render: () => (
    <ProductCards columns={3}>
      {renderCard(sampleProduct)}
      {renderCard(sampleProduct, 'compact')}
      {renderCard(sampleProduct, 'horizontal')}
    </ProductCards>
  ),
}

export const TwoColumns: Story = {
  render: () => (
    <ProductCards columns={2}>{products.slice(0, 2).map((p) => renderCard(p))}</ProductCards>
  ),
}
