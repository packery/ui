import { useEffect } from 'react'
import type { Meta, StoryObj } from '@storybook/react'

import { Cart, CartProvider, MiniCart, useCart } from '#/elements/commerce/cart'
import type { Product } from '#/elements/commerce/product-cards'

const meta: Meta<typeof Cart> = {
  title: 'Elements/Commerce/Cart',
  component: Cart,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof Cart>

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

const sampleProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Tênis Runner Pro',
    image: 'https://placehold.co/600x600',
    price: 29990,
    compareAtPrice: 39990,
  },
  {
    id: 'prod-2',
    name: 'Camiseta DryFit Esportiva',
    image: 'https://placehold.co/600x600',
    price: 8990,
  },
  {
    id: 'prod-3',
    name: 'Jaqueta Corta-Vento Impermeável',
    image: 'https://placehold.co/600x600',
    price: 24990,
    compareAtPrice: 29990,
  },
  {
    id: 'prod-4',
    name: 'Boné Snapback Classic',
    image: 'https://placehold.co/600x600',
    price: 7990,
  },
]

// ---------------------------------------------------------------------------
// Helper — popula o carrinho com itens
// ---------------------------------------------------------------------------

function CartPopulator({ items }: { items: { product: Product; quantity: number }[] }) {
  const { addItem } = useCart()

  // biome-ignore lint/correctness/useExhaustiveDependencies: populate on mount only
  useEffect(() => {
    for (const { product, quantity } of items) {
      addItem(product, quantity)
    }
  }, [])

  return null
}

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const EmptyCart: Story = {
  render: () => (
    <CartProvider>
      <Cart />
    </CartProvider>
  ),
}

export const WithItems: Story = {
  render: () => (
    <CartProvider>
      <CartPopulator
        items={[
          { product: sampleProducts[0]!, quantity: 1 },
          { product: sampleProducts[1]!, quantity: 2 },
        ]}
      />
      <Cart />
    </CartProvider>
  ),
}

export const MiniCartStory: Story = {
  name: 'MiniCart',
  render: () => (
    <CartProvider>
      <CartPopulator
        items={[
          { product: sampleProducts[0]!, quantity: 1 },
          { product: sampleProducts[1]!, quantity: 2 },
          { product: sampleProducts[2]!, quantity: 1 },
        ]}
      />
      <div className="flex justify-end">
        <MiniCart />
      </div>
    </CartProvider>
  ),
}

export const FullCartWithSummary: Story = {
  render: () => (
    <CartProvider>
      <CartPopulator
        items={[
          { product: sampleProducts[0]!, quantity: 1 },
          { product: sampleProducts[1]!, quantity: 2 },
          { product: sampleProducts[2]!, quantity: 1 },
          { product: sampleProducts[3]!, quantity: 3 },
        ]}
      />
      <Cart />
    </CartProvider>
  ),
}
