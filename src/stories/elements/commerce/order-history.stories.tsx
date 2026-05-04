import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '#/components/button'
import { Separator } from '#/components/separator'
import {
  OrderDetail,
  OrderDetailItems,
  OrderDetailPayment,
  OrderDetailShipping,
  OrderDetailTimeline,
  OrderHistory,
  OrderHistoryEmpty,
  OrderHistoryItem,
  OrderHistoryItemActions,
  OrderHistoryItemHeader,
  OrderHistoryItemProducts,
  OrderHistoryItemTotal,
  OrderHistoryList,
} from '#/elements/commerce/order-history'
import type { Order } from '#/elements/commerce/order-history'

const meta: Meta<typeof OrderHistory> = {
  title: 'Elements/Commerce/OrderHistory',
  component: OrderHistory,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof OrderHistory>

const sampleProduct = {
  id: 'p1',
  name: 'Tênis Runner Pro',
  image: 'https://placehold.co/100x100',
  price: 29990,
}

const sampleOrders: Order[] = [
  {
    id: 'o1',
    number: '12345',
    date: new Date('2025-04-28'),
    status: 'delivered',
    items: [
      { product: sampleProduct, quantity: 2, price: 29990 },
      {
        product: {
          id: 'p2',
          name: 'Camiseta DryFit',
          image: 'https://placehold.co/100x100',
          price: 8990,
        },
        quantity: 1,
        price: 8990,
      },
    ],
    total: 69970,
    shipping: {
      method: 'PAC — Correios',
      address: 'Rua das Flores, 123 — São Paulo, SP',
      tracking: {
        code: 'BR1234567890',
        carrier: 'Correios',
        url: 'https://rastreamento.correios.com.br',
      },
    },
    payment: {
      method: 'Cartão de crédito',
      installments: 3,
    },
  },
  {
    id: 'o2',
    number: '12344',
    date: new Date('2025-04-20'),
    status: 'shipped',
    items: [
      {
        product: {
          id: 'p3',
          name: 'Jaqueta Corta-Vento',
          image: 'https://placehold.co/100x100',
          price: 24990,
        },
        quantity: 1,
        price: 24990,
      },
    ],
    total: 24990,
    shipping: {
      method: 'SEDEX — Correios',
      address: 'Av. Paulista, 1000 — São Paulo, SP',
      tracking: {
        code: 'BR0987654321',
        carrier: 'Correios',
      },
    },
    payment: {
      method: 'Pix',
    },
  },
  {
    id: 'o3',
    number: '12343',
    date: new Date('2025-04-15'),
    status: 'processing',
    items: [
      {
        product: {
          id: 'p4',
          name: 'Boné Snapback',
          image: 'https://placehold.co/100x100',
          price: 5990,
        },
        quantity: 3,
        price: 5990,
      },
      {
        product: {
          id: 'p5',
          name: 'Meia Esportiva (Par)',
          image: 'https://placehold.co/100x100',
          price: 2990,
        },
        quantity: 5,
        price: 2990,
      },
      {
        product: {
          id: 'p6',
          name: 'Garrafa Térmica 500ml',
          image: 'https://placehold.co/100x100',
          price: 7990,
        },
        quantity: 1,
        price: 7990,
      },
      {
        product: {
          id: 'p7',
          name: 'Mochila 20L',
          image: 'https://placehold.co/100x100',
          price: 14990,
        },
        quantity: 1,
        price: 14990,
      },
    ],
    total: 55640,
    shipping: {
      method: 'PAC — Correios',
      address: 'Rua Augusta, 500 — São Paulo, SP',
    },
    payment: {
      method: 'Boleto bancário',
    },
  },
  {
    id: 'o4',
    number: '12342',
    date: new Date('2025-04-10'),
    status: 'canceled',
    items: [
      {
        product: {
          id: 'p8',
          name: 'Relógio Digital',
          image: 'https://placehold.co/100x100',
          price: 19990,
        },
        quantity: 1,
        price: 19990,
      },
    ],
    total: 19990,
    payment: {
      method: 'Cartão de crédito',
    },
  },
]

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <OrderHistory orders={sampleOrders}>
      <OrderHistoryList>
        {sampleOrders.map((order) => (
          <OrderHistoryItem key={order.id} order={order}>
            <OrderHistoryItemHeader order={order} />
            <OrderHistoryItemProducts items={order.items} />
            <OrderHistoryItemTotal order={order} />
            <OrderHistoryItemActions>
              <Button variant="outline" size="sm">
                Ver detalhes
              </Button>
            </OrderHistoryItemActions>
          </OrderHistoryItem>
        ))}
      </OrderHistoryList>
      <OrderDetail>
        <OrderDetailTimeline />
        <OrderDetailItems />
        <OrderDetailShipping />
        <OrderDetailPayment />
      </OrderDetail>
    </OrderHistory>
  ),
}

export const EmptyState: Story = {
  render: () => (
    <OrderHistory orders={[]}>
      <OrderHistoryEmpty />
      <OrderDetail />
    </OrderHistory>
  ),
}

export const WithOrderDetail: Story = {
  render: () => {
    function OrderHistoryWithDetail() {
      return (
        <OrderHistory orders={sampleOrders}>
          <OrderHistoryList>
            {sampleOrders.map((order) => (
              <OrderHistoryItem key={order.id} order={order}>
                <OrderHistoryItemHeader order={order} />
                <OrderHistoryItemProducts items={order.items} />
                <OrderHistoryItemTotal order={order} />
                <OrderHistoryItemActions>
                  <span className="text-xs text-muted-foreground">
                    Clique no pedido para ver detalhes
                  </span>
                </OrderHistoryItemActions>
              </OrderHistoryItem>
            ))}
          </OrderHistoryList>
          <OrderDetail>
            <OrderDetailTimeline />
            <Separator />
            <OrderDetailItems />
            <Separator />
            <OrderDetailShipping />
            <Separator />
            <OrderDetailPayment />
          </OrderDetail>
        </OrderHistory>
      )
    }

    return <OrderHistoryWithDetail />
  },
}
