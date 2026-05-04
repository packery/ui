'use client'

import { Badge } from '#/components/badge'
import { Button } from '#/components/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '#/components/dialog'
import { Separator } from '#/components/separator'
import {
  Stepper,
  StepperConnector,
  StepperIndicator,
  StepperItem,
  StepperLabel,
} from '#/components/stepper'
import { formatCurrency } from '#/lib/format'
import { cn } from '#/lib/utils'
import {
  CheckCircleIcon,
  ClockIcon,
  ExternalLinkIcon,
  PackageIcon,
  TruckIcon,
  XCircleIcon,
} from 'lucide-react'
import type { ComponentProps } from 'react'
import { createContext, memo, useContext, useMemo, useState } from 'react'

import type { Product } from './product-cards'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'canceled'
  | 'returned'

export interface OrderTracking {
  code: string
  carrier: string
  url?: string
}

export interface OrderItem {
  product: Product
  quantity: number
  price: number
}

export interface Order {
  id: string
  number: string
  date: Date
  status: OrderStatus
  items: OrderItem[]
  total: number
  currency?: string
  shipping?: {
    method: string
    address: string
    tracking?: OrderTracking
  }
  payment?: {
    method: string
    installments?: number
  }
}

// ---------------------------------------------------------------------------
// Status helpers
// ---------------------------------------------------------------------------

const statusConfig: Record<
  OrderStatus,
  {
    label: string
    variant: 'default' | 'secondary' | 'destructive' | 'outline'
    icon: typeof PackageIcon
  }
> = {
  pending: { label: 'Pendente', variant: 'secondary', icon: ClockIcon },
  confirmed: { label: 'Confirmado', variant: 'default', icon: CheckCircleIcon },
  processing: {
    label: 'Em separação',
    variant: 'default',
    icon: PackageIcon,
  },
  shipped: { label: 'Enviado', variant: 'default', icon: TruckIcon },
  delivered: {
    label: 'Entregue',
    variant: 'default',
    icon: CheckCircleIcon,
  },
  canceled: { label: 'Cancelado', variant: 'destructive', icon: XCircleIcon },
  returned: { label: 'Devolvido', variant: 'outline', icon: XCircleIcon },
}

const statusTimelineSteps = ['Pedido confirmado', 'Em separação', 'Enviado', 'Entregue'] as const

function statusToStep(status: OrderStatus): number {
  switch (status) {
    case 'pending':
    case 'confirmed':
      return 0
    case 'processing':
      return 1
    case 'shipped':
      return 2
    case 'delivered':
      return 3
    default:
      return -1
  }
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface OrderHistoryContextValue {
  orders: Order[]
  selectedOrder: Order | null
  setSelectedOrder: (order: Order | null) => void
}

const OrderHistoryContext = createContext<OrderHistoryContextValue | null>(null)

export const useOrderHistory = () => {
  const ctx = useContext(OrderHistoryContext)
  if (!ctx) {
    throw new Error('OrderHistory components must be used within <OrderHistory>')
  }
  return ctx
}

// ---------------------------------------------------------------------------
// OrderHistory — provider container
// ---------------------------------------------------------------------------

export type OrderHistoryProps = ComponentProps<'div'> & {
  orders: Order[]
}

export const OrderHistory = memo(({ className, orders, children, ...props }: OrderHistoryProps) => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const contextValue = useMemo<OrderHistoryContextValue>(
    () => ({ orders, selectedOrder, setSelectedOrder }),
    [orders, selectedOrder],
  )

  return (
    <OrderHistoryContext.Provider value={contextValue}>
      <div data-slot="order-history" className={cn(className)} {...props}>
        {children}
      </div>
    </OrderHistoryContext.Provider>
  )
})

// ---------------------------------------------------------------------------
// OrderHistoryList
// ---------------------------------------------------------------------------

export type OrderHistoryListProps = ComponentProps<'div'>

export const OrderHistoryList = memo(({ className, children, ...props }: OrderHistoryListProps) => (
  <div data-slot="order-history-list" className={cn('space-y-4', className)} {...props}>
    {children}
  </div>
))

// ---------------------------------------------------------------------------
// OrderHistoryItem
// ---------------------------------------------------------------------------

export type OrderHistoryItemProps = ComponentProps<'div'> & {
  order: Order
}

export const OrderHistoryItem = memo(
  ({ className, order, children, ...props }: OrderHistoryItemProps) => {
    const { setSelectedOrder } = useOrderHistory()

    return (
      <div
        data-slot="order-history-item"
        className={cn('rounded-lg border p-4 transition-colors', className)}
        onClick={() => setSelectedOrder(order)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setSelectedOrder(order)
          }
        }}
        role="button"
        tabIndex={0}
        {...props}
      >
        {children}
      </div>
    )
  },
)

// ---------------------------------------------------------------------------
// OrderHistoryItemHeader
// ---------------------------------------------------------------------------

export type OrderHistoryItemHeaderProps = ComponentProps<'div'> & {
  order: Order
}

export const OrderHistoryItemHeader = memo(
  ({ className, order, ...props }: OrderHistoryItemHeaderProps) => {
    const config = statusConfig[order.status]
    const Icon = config.icon

    return (
      <div
        data-slot="order-history-item-header"
        className={cn('flex items-center justify-between', className)}
        {...props}
      >
        <div>
          <div className="text-sm font-medium">Pedido #{order.number}</div>
          <div className="text-xs text-muted-foreground">{formatDate(order.date)}</div>
        </div>
        <Badge variant={config.variant}>
          <Icon className="mr-1 size-3" />
          {config.label}
        </Badge>
      </div>
    )
  },
)

// ---------------------------------------------------------------------------
// OrderHistoryItemProducts
// ---------------------------------------------------------------------------

export type OrderHistoryItemProductsProps = ComponentProps<'div'> & {
  items: OrderItem[]
}

export const OrderHistoryItemProducts = memo(
  ({ className, items, ...props }: OrderHistoryItemProductsProps) => {
    const maxVisible = 3
    const visible = items.slice(0, maxVisible)
    const remaining = items.length - maxVisible

    return (
      <div
        data-slot="order-history-item-products"
        className={cn('flex items-center gap-1', className)}
        {...props}
      >
        {visible.map((item) => (
          <img
            key={item.product.id}
            src={item.product.image}
            alt={item.product.name}
            className="size-10 rounded border object-cover"
          />
        ))}
        {remaining > 0 && (
          <span className="flex size-10 items-center justify-center rounded border bg-muted text-xs text-muted-foreground">
            +{remaining}
          </span>
        )}
      </div>
    )
  },
)

// ---------------------------------------------------------------------------
// OrderHistoryItemTotal
// ---------------------------------------------------------------------------

export type OrderHistoryItemTotalProps = ComponentProps<'div'> & {
  order: Order
}

export const OrderHistoryItemTotal = memo(
  ({ className, order, ...props }: OrderHistoryItemTotalProps) => (
    <div
      data-slot="order-history-item-total"
      className={cn('text-sm font-semibold', className)}
      {...props}
    >
      {formatCurrency(order.total, order.currency)}
    </div>
  ),
)

// ---------------------------------------------------------------------------
// OrderHistoryItemActions
// ---------------------------------------------------------------------------

export type OrderHistoryItemActionsProps = ComponentProps<'div'>

export const OrderHistoryItemActions = memo(
  ({ className, children, ...props }: OrderHistoryItemActionsProps) => (
    <div
      data-slot="order-history-item-actions"
      className={cn('flex items-center gap-2 pt-2', className)}
      {...props}
    >
      {children}
    </div>
  ),
)

// ---------------------------------------------------------------------------
// OrderHistoryEmpty
// ---------------------------------------------------------------------------

export type OrderHistoryEmptyProps = ComponentProps<'div'>

export const OrderHistoryEmpty = memo(({ className, ...props }: OrderHistoryEmptyProps) => (
  <div
    data-slot="order-history-empty"
    className={cn('flex flex-col items-center justify-center py-12 text-center', className)}
    {...props}
  >
    <PackageIcon className="mb-3 size-10 text-muted-foreground" />
    <p className="text-sm text-muted-foreground">Nenhum pedido ainda</p>
  </div>
))

// ---------------------------------------------------------------------------
// OrderDetail
// ---------------------------------------------------------------------------

export type OrderDetailProps = ComponentProps<typeof Dialog> & {
  /** Whether to show the close button inside the dialog content */
  showCloseButton?: boolean
}

export const OrderDetail = memo(
  ({ children, showCloseButton = true, ...props }: OrderDetailProps) => {
    const { selectedOrder, setSelectedOrder } = useOrderHistory()

    if (!selectedOrder) return null

    return (
      <Dialog
        data-slot="order-detail"
        open={!!selectedOrder}
        onOpenChange={(open: boolean) => {
          if (!open) setSelectedOrder(null)
        }}
        {...props}
      >
        <DialogContent showCloseButton={showCloseButton} className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Pedido #{selectedOrder.number}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">{children}</div>
        </DialogContent>
      </Dialog>
    )
  },
)

// ---------------------------------------------------------------------------
// OrderDetailTimeline
// ---------------------------------------------------------------------------

export type OrderDetailTimelineProps = ComponentProps<'div'>

export const OrderDetailTimeline = memo(({ className, ...props }: OrderDetailTimelineProps) => {
  const { selectedOrder } = useOrderHistory()

  if (!selectedOrder) return null

  const step = statusToStep(selectedOrder.status)

  // Don't show timeline for canceled or returned orders
  if (step < 0) return null

  return (
    <div data-slot="order-detail-timeline" className={cn('py-2', className)} {...props}>
      <Stepper activeStep={step} size="sm">
        {statusTimelineSteps.map((label, i) => (
          <StepperItem key={label}>
            <StepperIndicator>{i + 1}</StepperIndicator>
            <StepperLabel>{label}</StepperLabel>
            {i < statusTimelineSteps.length - 1 && <StepperConnector />}
          </StepperItem>
        ))}
      </Stepper>
    </div>
  )
})

// ---------------------------------------------------------------------------
// OrderDetailItems
// ---------------------------------------------------------------------------

export type OrderDetailItemsProps = ComponentProps<'div'>

export const OrderDetailItems = memo(({ className, ...props }: OrderDetailItemsProps) => {
  const { selectedOrder } = useOrderHistory()

  if (!selectedOrder) return null

  return (
    <div data-slot="order-detail-items" className={cn('space-y-3', className)} {...props}>
      <h4 className="text-sm font-semibold">Itens do pedido</h4>
      {selectedOrder.items.map((item) => (
        <div key={item.product.id} className="flex items-center gap-3">
          <img
            src={item.product.image}
            alt={item.product.name}
            className="size-12 rounded border object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm">{item.product.name}</p>
            <p className="text-xs text-muted-foreground">Qtd: {item.quantity}</p>
          </div>
          <span className="text-sm font-medium">
            {formatCurrency(item.price * item.quantity, selectedOrder.currency)}
          </span>
        </div>
      ))}
    </div>
  )
})

// ---------------------------------------------------------------------------
// OrderDetailShipping
// ---------------------------------------------------------------------------

export type OrderDetailShippingProps = ComponentProps<'div'>

export const OrderDetailShipping = memo(({ className, ...props }: OrderDetailShippingProps) => {
  const { selectedOrder } = useOrderHistory()

  if (!selectedOrder?.shipping) return null

  const { shipping } = selectedOrder

  return (
    <div data-slot="order-detail-shipping" className={cn('space-y-2', className)} {...props}>
      <h4 className="text-sm font-semibold">Entrega</h4>
      <div className="text-sm text-muted-foreground">
        <p>{shipping.address}</p>
        <p className="mt-1">{shipping.method}</p>
      </div>
      {shipping.tracking && <OrderTracking tracking={shipping.tracking} />}
    </div>
  )
})

// ---------------------------------------------------------------------------
// OrderDetailPayment
// ---------------------------------------------------------------------------

export type OrderDetailPaymentProps = ComponentProps<'div'>

export const OrderDetailPayment = memo(({ className, ...props }: OrderDetailPaymentProps) => {
  const { selectedOrder } = useOrderHistory()

  if (!selectedOrder?.payment) return null

  const { payment } = selectedOrder

  return (
    <div data-slot="order-detail-payment" className={cn('space-y-2', className)} {...props}>
      <h4 className="text-sm font-semibold">Pagamento</h4>
      <p className="text-sm text-muted-foreground">
        {payment.method}
        {payment.installments != null && payment.installments > 1 && (
          <span> em {payment.installments}x</span>
        )}
      </p>
      <p className="text-sm font-semibold">
        {formatCurrency(selectedOrder.total, selectedOrder.currency)}
      </p>
    </div>
  )
})

// ---------------------------------------------------------------------------
// OrderTracking
// ---------------------------------------------------------------------------

export type OrderTrackingProps = ComponentProps<'div'> & {
  tracking: OrderTracking
}

export const OrderTracking = memo(({ className, tracking, ...props }: OrderTrackingProps) => (
  <div
    data-slot="order-tracking"
    className={cn('rounded-md border p-3 text-sm', className)}
    {...props}
  >
    <div className="flex items-center gap-2">
      <TruckIcon className="size-4 text-muted-foreground" />
      <span className="font-medium">{tracking.carrier}</span>
    </div>
    <p className="mt-1 font-mono text-xs">{tracking.code}</p>
    {tracking.url && (
      <a
        href={tracking.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
      >
        Rastrear encomenda
        <ExternalLinkIcon className="size-3" />
      </a>
    )}
  </div>
))
