'use client'

import { Badge } from '#/components/badge'
import { Button } from '#/components/button'
import { Popover, PopoverContent, PopoverTrigger } from '#/components/popover'
import { Separator } from '#/components/separator'
import { formatCurrency } from '#/lib/format'
import { cn } from '#/lib/utils'
import { Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react'
import type { ComponentProps, MouseEvent, ReactNode } from 'react'
import { createContext, memo, useCallback, useContext, useMemo, useState } from 'react'

import type { Product } from './product-cards'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface CartItem {
  id: string
  product: Product
  quantity: number
}

export interface CartState {
  items: CartItem[]
  subtotal: number
  itemCount: number
}

// ---------------------------------------------------------------------------
// CartContext — estado + ações do carrinho
// ---------------------------------------------------------------------------

interface CartContextValue {
  items: CartItem[]
  subtotal: number
  itemCount: number
  addItem: (product: Product, quantity?: number) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('Cart components must be used within CartProvider')
  return ctx
}

export const useCartItem = (itemId: string) => {
  const cart = useCart()
  const item = useMemo(() => cart.items.find((i) => i.id === itemId), [cart.items, itemId])
  const update = useCallback((qty: number) => cart.updateQuantity(itemId, qty), [cart, itemId])
  const remove = useCallback(() => cart.removeItem(itemId), [cart, itemId])
  return { item, update, remove }
}

// ---------------------------------------------------------------------------
// CartOpenContext — controla aberto/fechado do MiniCart
// ---------------------------------------------------------------------------

interface CartOpenContextValue {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  toggle: () => void
}

const CartOpenContext = createContext<CartOpenContextValue | null>(null)

export const useCartOpen = () => {
  const ctx = useContext(CartOpenContext)
  if (!ctx) throw new Error('MiniCart components must be used within CartProvider')
  return ctx
}

// ---------------------------------------------------------------------------
// CartProvider
// ---------------------------------------------------------------------------

interface CartProviderProps {
  children: ReactNode
}

export const CartProvider = memo(({ children }: CartProviderProps) => {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const addItem = useCallback((product: Product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i,
        )
      }
      return [...prev, { id: crypto.randomUUID(), product, quantity }]
    })
  }, [])

  const removeItem = useCallback(
    (itemId: string) => setItems((prev) => prev.filter((i) => i.id !== itemId)),
    [],
  )

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== itemId))
      return
    }
    setItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity } : i)))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [items],
  )
  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items])

  const cartValue = useMemo<CartContextValue>(
    () => ({
      items,
      subtotal,
      itemCount,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [items, subtotal, itemCount, addItem, removeItem, updateQuantity, clearCart],
  )

  const openValue = useMemo<CartOpenContextValue>(
    () => ({ isOpen, setIsOpen, toggle: () => setIsOpen((p) => !p) }),
    [isOpen],
  )

  return (
    <CartContext.Provider value={cartValue}>
      <CartOpenContext.Provider value={openValue}>{children}</CartOpenContext.Provider>
    </CartContext.Provider>
  )
})

// ---------------------------------------------------------------------------
// Cart — container principal
// ---------------------------------------------------------------------------

export type CartProps = ComponentProps<'div'>

export const Cart = memo(({ className, children, ...props }: CartProps) => {
  const { items } = useCart()

  if (items.length === 0) return <CartEmpty className={className} {...props} />

  return (
    <div data-slot="cart" className={cn('flex flex-col gap-6', className)} {...props}>
      {children ?? (
        <>
          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <Separator />
          <CartSummary />
        </>
      )}
    </div>
  )
})

// ---------------------------------------------------------------------------
// CartItem — linha de item
// ---------------------------------------------------------------------------

export type CartItemProps = ComponentProps<'div'> & { item: CartItem }

export const CartItem = ({ className, item, children, ...props }: CartItemProps) => {
  return (
    <div data-slot="cart-item" className={cn('flex items-center gap-4 py-3', className)} {...props}>
      {children ?? (
        <>
          <CartItemImage item={item} />
          <div className="flex flex-1 flex-col gap-1 min-w-0">
            <CartItemInfo item={item} />
            <div className="flex items-center justify-between gap-2">
              <CartItemPrice item={item} />
              <CartItemQuantity itemId={item.id} quantity={item.quantity} />
            </div>
          </div>
          <CartItemRemove itemId={item.id} />
        </>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// CartItemImage — thumbnail
// ---------------------------------------------------------------------------

export type CartItemImageProps = ComponentProps<'img'> & { item: CartItem }

export const CartItemImage = ({ className, item, ...props }: CartItemImageProps) => {
  return (
    <img
      data-slot="cart-item-image"
      src={item.product.image}
      alt={item.product.name}
      className={cn('size-16 shrink-0 rounded-md border object-cover', className)}
      {...props}
    />
  )
}

// ---------------------------------------------------------------------------
// CartItemInfo — nome + variante
// ---------------------------------------------------------------------------

export type CartItemInfoProps = ComponentProps<'div'> & { item: CartItem }

export const CartItemInfo = ({ className, item, ...props }: CartItemInfoProps) => {
  return (
    <div data-slot="cart-item-info" className={cn('text-sm', className)} {...props}>
      <p className="font-medium truncate">{item.product.name}</p>
      {item.product.variants && item.product.variants.length > 0 && (
        <p className="text-muted-foreground text-xs mt-0.5">
          {item.product.variants.map((v) => v.name).join(' / ')}
        </p>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// CartItemPrice — preço unitário + total da linha
// ---------------------------------------------------------------------------

export type CartItemPriceProps = ComponentProps<'div'> & { item: CartItem }

export const CartItemPrice = ({ className, item, ...props }: CartItemPriceProps) => {
  const currency = item.product.currency ?? 'BRL'
  const lineTotal = item.product.price * item.quantity

  return (
    <div
      data-slot="cart-item-price"
      className={cn('flex items-center gap-1.5 text-sm', className)}
      {...props}
    >
      {item.quantity > 1 && (
        <span className="text-muted-foreground text-xs">
          {formatCurrency(item.product.price, currency)} x{item.quantity}
        </span>
      )}
      <span className="font-medium">{formatCurrency(lineTotal, currency)}</span>
    </div>
  )
}

// ---------------------------------------------------------------------------
// CartItemQuantity — controle de quantidade (+/-)
// ---------------------------------------------------------------------------

export type CartItemQuantityProps = ComponentProps<'div'> & {
  itemId: string
  quantity: number
}

export const CartItemQuantity = ({
  className,
  itemId,
  quantity,
  ...props
}: CartItemQuantityProps) => {
  const { update } = useCartItem(itemId)

  return (
    <div
      data-slot="cart-item-quantity"
      className={cn('flex items-center gap-0.5', className)}
      {...props}
    >
      <Button
        variant="outline"
        size="icon-xs"
        onClick={() => update(quantity - 1)}
        aria-label="Diminuir quantidade"
      >
        <Minus />
      </Button>
      <span className="w-8 text-center text-sm tabular-nums">{quantity}</span>
      <Button
        variant="outline"
        size="icon-xs"
        onClick={() => update(quantity + 1)}
        aria-label="Aumentar quantidade"
      >
        <Plus />
      </Button>
    </div>
  )
}

// ---------------------------------------------------------------------------
// CartItemRemove — botão de remover
// ---------------------------------------------------------------------------

export type CartItemRemoveProps = ComponentProps<typeof Button> & {
  itemId: string
}

export const CartItemRemove = ({ className, itemId, ...props }: CartItemRemoveProps) => {
  const { remove } = useCartItem(itemId)

  return (
    <Button
      data-slot="cart-item-remove"
      variant="ghost"
      size="icon-xs"
      className={cn('shrink-0', className)}
      onClick={remove}
      aria-label="Remover item"
      {...props}
    >
      <Trash2 />
    </Button>
  )
}

// ---------------------------------------------------------------------------
// CartSummary — resumo do pedido
// ---------------------------------------------------------------------------

export type CartSummaryProps = ComponentProps<'div'>

export const CartSummary = ({ className, children, ...props }: CartSummaryProps) => {
  const { subtotal, itemCount } = useCart()

  return (
    <div
      data-slot="cart-summary"
      className={cn('flex flex-col gap-2 text-sm', className)}
      {...props}
    >
      {children ?? (
        <>
          <CartSummaryRow label="Itens" value={String(itemCount)} />
          <CartSummaryRow label="Subtotal" value={formatCurrency(subtotal)} />
          <Separator />
          <CartSummaryTotal />
        </>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// CartSummaryRow — linha única do resumo
// ---------------------------------------------------------------------------

export type CartSummaryRowProps = ComponentProps<'div'> & {
  label: string
  value: string
  highlight?: boolean
}

export const CartSummaryRow = ({
  className,
  label,
  value,
  highlight,
  ...props
}: CartSummaryRowProps) => {
  return (
    <div
      data-slot="cart-summary-row"
      className={cn('flex items-center justify-between', highlight && 'font-semibold', className)}
      {...props}
    >
      <span className="text-muted-foreground">{label}</span>
      <span>{value}</span>
    </div>
  )
}

// ---------------------------------------------------------------------------
// CartSummaryTotal — total final destacado
// ---------------------------------------------------------------------------

export type CartSummaryTotalProps = ComponentProps<'div'>

export const CartSummaryTotal = ({ className, ...props }: CartSummaryTotalProps) => {
  const { subtotal } = useCart()

  return (
    <div
      data-slot="cart-summary-total"
      className={cn('flex items-center justify-between text-base font-semibold', className)}
      {...props}
    >
      <span>Total</span>
      <span>{formatCurrency(subtotal)}</span>
    </div>
  )
}

// ---------------------------------------------------------------------------
// CartEmpty — estado vazio
// ---------------------------------------------------------------------------

export type CartEmptyProps = ComponentProps<'div'>

export const CartEmpty = ({ className, ...props }: CartEmptyProps) => {
  return (
    <div
      data-slot="cart-empty"
      className={cn('flex flex-col items-center justify-center gap-4 py-16 text-center', className)}
      {...props}
    >
      <ShoppingCart className="size-12 text-muted-foreground" />
      <div className="space-y-1">
        <p className="text-sm font-medium">Seu carrinho está vazio</p>
        <p className="text-xs text-muted-foreground">Adicione produtos para começar a comprar.</p>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// MiniCart — versão compacta para header
// ---------------------------------------------------------------------------

export type MiniCartProps = ComponentProps<typeof Popover>

export const MiniCart = ({ children, ...props }: MiniCartProps) => {
  const { isOpen, setIsOpen } = useCartOpen()

  return (
    <Popover data-slot="mini-cart" open={isOpen} onOpenChange={setIsOpen} {...props}>
      {children ?? (
        <>
          <MiniCartTrigger />
          <MiniCartContent />
        </>
      )}
    </Popover>
  )
}

// ---------------------------------------------------------------------------
// MiniCartTrigger — botão que abre o mini-cart
// ---------------------------------------------------------------------------

export type MiniCartTriggerProps = ComponentProps<typeof Button>

export const MiniCartTrigger = ({ className, ...props }: MiniCartTriggerProps) => {
  const { itemCount } = useCart()
  const { toggle } = useCartOpen()

  return (
    <PopoverTrigger asChild>
      <Button
        data-slot="mini-cart-trigger"
        variant="outline"
        size="icon"
        className={cn('relative', className)}
        onClick={(e: MouseEvent<HTMLButtonElement>) => {
          e.stopPropagation()
          toggle()
        }}
        aria-label="Abrir carrinho"
        {...props}
      >
        <ShoppingCart />
        {itemCount > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full p-0 text-[10px]"
          >
            {itemCount > 99 ? '99+' : itemCount}
          </Badge>
        )}
      </Button>
    </PopoverTrigger>
  )
}

// ---------------------------------------------------------------------------
// MiniCartContent — conteúdo do popover do mini-cart
// ---------------------------------------------------------------------------

export type MiniCartContentProps = ComponentProps<typeof PopoverContent>

export const MiniCartContent = ({ className, children, ...props }: MiniCartContentProps) => {
  const { items, subtotal, itemCount } = useCart()

  const visibleItems = items.slice(0, 3)
  const remaining = items.length - 3

  return (
    <PopoverContent
      data-slot="mini-cart-content"
      className={cn('w-80 p-0', className)}
      align="end"
      sideOffset={8}
      {...props}
    >
      {children ?? (
        <div className="flex flex-col">
          {visibleItems.length === 0 ? (
            <div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
              <ShoppingCart className="size-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Carrinho vazio</p>
            </div>
          ) : (
            <>
              <div className="p-4 pb-2">
                <p className="text-sm font-medium">
                  Carrinho ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
                </p>
              </div>
              <div className="flex flex-col divide-y px-4">
                {visibleItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 py-2.5">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="size-10 shrink-0 rounded border object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate">{item.product.name}</p>
                      <p className="text-muted-foreground text-xs">
                        {item.quantity} x{' '}
                        {formatCurrency(item.product.price, item.product.currency ?? 'BRL')}
                      </p>
                    </div>
                    <span className="text-xs font-medium">
                      {formatCurrency(
                        item.product.price * item.quantity,
                        item.product.currency ?? 'BRL',
                      )}
                    </span>
                  </div>
                ))}
              </div>
              {remaining > 0 && (
                <p className="px-4 py-2 text-center text-xs text-muted-foreground">
                  + {remaining} {remaining === 1 ? 'item' : 'itens'} adicionais
                </p>
              )}
              <Separator />
              <div className="flex items-center justify-between px-4 py-3 text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">{formatCurrency(subtotal)}</span>
              </div>
              <div className="p-4 pt-0">
                <Button className="w-full" size="sm">
                  Ver carrinho completo
                </Button>
              </div>
            </>
          )}
        </div>
      )}
    </PopoverContent>
  )
}
