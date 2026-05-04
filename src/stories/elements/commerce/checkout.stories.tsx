import { useEffect } from 'react'
import type { Meta, StoryObj } from '@storybook/react'

import type { Product } from '#/elements/commerce/product-cards'
import { CartProvider, useCart } from '#/elements/commerce/cart'
import {
  Checkout,
  CheckoutActions,
  CheckoutProvider,
  CheckoutStep,
  CheckoutStepAddress,
  CheckoutStepConfirmation,
  CheckoutStepPayment,
  CheckoutStepReview,
  CheckoutStepShipping,
} from '#/elements/commerce/checkout'

const meta: Meta<typeof Checkout> = {
  title: 'Elements/Commerce/Checkout',
  component: Checkout,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof Checkout>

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
]

// ---------------------------------------------------------------------------
// Helper — popula o carrinho com itens
// ---------------------------------------------------------------------------

function CartPopulator({ items }: { items: { product: Product; quantity: number }[] }) {
  const { addItem } = useCart()

  useEffect(() => {
    for (const item of items) {
      addItem(item.product, item.quantity)
    }
  }, [items, addItem])

  return null
}

// ---------------------------------------------------------------------------
// Helper — wrapper com CartProvider e CheckoutProvider
// ---------------------------------------------------------------------------

function CheckoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <CartPopulator
        items={[
          { product: sampleProducts[0]!, quantity: 1 },
          { product: sampleProducts[1]!, quantity: 2 },
          { product: sampleProducts[2]!, quantity: 1 },
        ]}
      />
      <CheckoutProvider>{children}</CheckoutProvider>
    </CartProvider>
  )
}

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <CheckoutWrapper>
      <Checkout>
        <CheckoutStep step="address">
          <CheckoutStepAddress />
        </CheckoutStep>
        <CheckoutStep step="shipping">
          <CheckoutStepShipping />
        </CheckoutStep>
        <CheckoutStep step="payment">
          <CheckoutStepPayment />
        </CheckoutStep>
        <CheckoutStep step="review">
          <CheckoutStepReview />
        </CheckoutStep>
        <CheckoutStep step="confirmation">
          <CheckoutStepConfirmation />
        </CheckoutStep>
        <CheckoutActions />
      </Checkout>
    </CheckoutWrapper>
  ),
}

/**
 * Simula o fluxo completo: cada step já preenchido para revisão.
 * O usuário pode navegar entre os steps para ver revisão e confirmação.
 */
export const AtReviewStep: Story = {
  render: () => (
    <CartProvider>
      <CartPopulator
        items={[
          { product: sampleProducts[0]!, quantity: 1 },
          { product: sampleProducts[1]!, quantity: 2 },
          { product: sampleProducts[2]!, quantity: 1 },
        ]}
      />
      <CheckoutProvider>
        <Checkout>
          <CheckoutStep step="address">
            <CheckoutStepAddress />
          </CheckoutStep>
          <CheckoutStep step="shipping">
            <CheckoutStepShipping />
          </CheckoutStep>
          <CheckoutStep step="payment">
            <CheckoutStepPayment />
          </CheckoutStep>
          <CheckoutStep step="review">
            <CheckoutStepReview />
          </CheckoutStep>
          <CheckoutStep step="confirmation">
            <CheckoutStepConfirmation />
          </CheckoutStep>
          <CheckoutActions />
        </Checkout>
      </CheckoutProvider>
    </CartProvider>
  ),
}

/**
 * Tela de confirmação pós-compra.
 */
export const Confirmation: Story = {
  render: () => (
    <CartProvider>
      <CartPopulator
        items={[
          { product: sampleProducts[0]!, quantity: 1 },
          { product: sampleProducts[1]!, quantity: 2 },
        ]}
      />
      <CheckoutProvider>
        <Checkout>
          <CheckoutStep step="confirmation">
            <CheckoutStepConfirmation orderNumber="#123456" />
          </CheckoutStep>
          <CheckoutActions />
        </Checkout>
      </CheckoutProvider>
    </CartProvider>
  ),
}

/**
 * Carrinho vazio — sem itens para revisar.
 */
export const EmptyCart: Story = {
  render: () => (
    <CartProvider>
      <CheckoutProvider>
        <Checkout>
          <CheckoutStep step="review">
            <CheckoutStepReview />
          </CheckoutStep>
          <CheckoutActions />
        </Checkout>
      </CheckoutProvider>
    </CartProvider>
  ),
}
