'use client'

import { Button } from '#/components/button'
import { Input } from '#/components/input'
import { Label } from '#/components/label'
import { RadioGroup, RadioGroupItem } from '#/components/radio-group'
import { Separator } from '#/components/separator'
import {
  Stepper,
  StepperConnector,
  StepperIndicator,
  StepperItem,
  StepperLabel,
} from '#/components/stepper'
import { useCart } from '#/elements/commerce/cart'
import {
  PaymentMethodForm,
  PaymentMethodOption,
  PaymentMethodOptionDescription,
  PaymentMethodOptionIcon,
  PaymentMethodOptionLabel,
  PaymentMethods,
  type PaymentMethodInfo,
} from '#/elements/commerce/payment-methods'
import { formatCurrency } from '#/lib/format'
import { cn } from '#/lib/utils'
import { CheckCircleIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { createContext, memo, useCallback, useContext, useMemo, useState } from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type CheckoutStepName = 'address' | 'shipping' | 'payment' | 'review' | 'confirmation'

export interface Address {
  name: string
  zipCode: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
}

export interface ShippingMethod {
  id: string
  name: string
  price: number
  estimatedDays: number
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface CheckoutContextValue {
  step: CheckoutStepName
  currentStepIndex: number
  goToStep: (step: CheckoutStepName) => void
  nextStep: () => void
  prevStep: () => void
  address: Partial<Address>
  updateAddress: (data: Partial<Address>) => void
  shippingMethod: ShippingMethod | null
  setShippingMethod: (method: ShippingMethod) => void
}

const CheckoutContext = createContext<CheckoutContextValue | null>(null)

export function useCheckout() {
  const ctx = useContext(CheckoutContext)
  if (!ctx) {
    throw new Error('Checkout components must be used within CheckoutProvider')
  }
  return ctx
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const STEPS: CheckoutStepName[] = ['address', 'shipping', 'payment', 'review', 'confirmation']

const DEFAULT_SHIPPING_METHODS: ShippingMethod[] = [
  { id: 'standard', name: 'Standard', price: 1500, estimatedDays: 7 },
  { id: 'express', name: 'Express', price: 3500, estimatedDays: 3 },
  { id: 'same-day', name: 'Same Day', price: 5500, estimatedDays: 1 },
]

const DEFAULT_PAYMENT_METHODS: PaymentMethodInfo[] = [
  {
    id: 'cc',
    type: 'credit_card',
    name: 'Cartão de Crédito',
    description: 'Até 12x sem juros',
    enabled: true,
  },
  { id: 'pix', type: 'pix', name: 'PIX', description: 'Aprovação imediata', enabled: true },
  {
    id: 'boleto',
    type: 'boleto',
    name: 'Boleto',
    description: 'Vencimento em 3 dias úteis',
    enabled: true,
  },
]

// ---------------------------------------------------------------------------
// CheckoutProvider
// ---------------------------------------------------------------------------

export const CheckoutProvider = memo(function CheckoutProvider({
  children,
}: {
  children: ReactNode
}) {
  const [step, setStep] = useState<CheckoutStepName>('address')
  const [address, setAddress] = useState<Partial<Address>>({})
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod | null>(null)

  const currentStepIndex = STEPS.indexOf(step)

  const goToStep = useCallback((s: CheckoutStepName) => setStep(s), [])
  const nextStep = useCallback(() => {
    const idx = STEPS.indexOf(step)
    if (idx >= 0 && idx < STEPS.length - 1) setStep(STEPS[idx + 1]!)
  }, [step])
  const prevStep = useCallback(() => {
    const idx = STEPS.indexOf(step)
    if (idx > 0) setStep(STEPS[idx - 1]!)
  }, [step])
  const updateAddress = useCallback(
    (data: Partial<Address>) => setAddress((prev) => ({ ...prev, ...data })),
    [],
  )

  const value = useMemo<CheckoutContextValue>(
    () => ({
      step,
      currentStepIndex,
      goToStep,
      nextStep,
      prevStep,
      address,
      updateAddress,
      shippingMethod,
      setShippingMethod,
    }),
    [step, currentStepIndex, goToStep, nextStep, prevStep, address, updateAddress, shippingMethod],
  )

  return <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>
})

// ---------------------------------------------------------------------------
// Checkout
// ---------------------------------------------------------------------------

export type CheckoutProps = ComponentProps<'div'>

export const Checkout = memo(function Checkout({ className, children, ...props }: CheckoutProps) {
  const { currentStepIndex } = useCheckout()

  return (
    <div
      data-slot="checkout"
      className={cn('grid gap-8 lg:grid-cols-[1fr_320px]', className)}
      {...props}
    >
      <div className="flex flex-col gap-6">
        <CheckoutStepper currentStepIndex={currentStepIndex} />
        {children}
      </div>
      <CheckoutSummary />
    </div>
  )
})

// ---------------------------------------------------------------------------
// CheckoutStepper
// ---------------------------------------------------------------------------

export type CheckoutStepperProps = ComponentProps<typeof Stepper> & {
  currentStepIndex: number
}

export const CheckoutStepper = memo(function CheckoutStepper({
  className,
  currentStepIndex,
  ...props
}: CheckoutStepperProps) {
  const labels = ['Endereço', 'Entrega', 'Pagamento', 'Revisão', 'Confirmação']

  return (
    <Stepper
      data-slot="checkout-stepper"
      activeStep={currentStepIndex}
      className={cn('w-full', className)}
      {...props}
    >
      {labels.map((label, i) => (
        <StepperItem key={i}>
          <StepperIndicator>{i + 1}</StepperIndicator>
          <StepperLabel>{label}</StepperLabel>
          {i < labels.length - 1 && <StepperConnector />}
        </StepperItem>
      ))}
    </Stepper>
  )
})

// ---------------------------------------------------------------------------
// CheckoutStep
// ---------------------------------------------------------------------------

export type CheckoutStepProps = ComponentProps<'div'> & {
  step: CheckoutStepName
}

export const CheckoutStep = memo(function CheckoutStep({
  step,
  className,
  children,
  ...props
}: CheckoutStepProps) {
  const { step: currentStep } = useCheckout()

  if (step !== currentStep) return null

  return (
    <div data-slot="checkout-step" className={cn('flex flex-col gap-6', className)} {...props}>
      {children}
    </div>
  )
})

// ---------------------------------------------------------------------------
// CheckoutStepAddress
// ---------------------------------------------------------------------------

export type CheckoutStepAddressProps = ComponentProps<'div'>

export const CheckoutStepAddress = memo(function CheckoutStepAddress({
  className,
  ...props
}: CheckoutStepAddressProps) {
  const { address, updateAddress } = useCheckout()

  const handleChange = (field: keyof Address) => (e: React.ChangeEvent<HTMLInputElement>) => {
    updateAddress({ [field]: e.target.value })
  }

  return (
    <div
      data-slot="checkout-step-address"
      className={cn('flex flex-col gap-4', className)}
      {...props}
    >
      <h2 className="text-lg font-semibold">Endereço de entrega</h2>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="addr-name">Nome completo</Label>
        <Input
          id="addr-name"
          value={address.name ?? ''}
          onChange={handleChange('name')}
          placeholder="Seu nome"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="addr-zip">CEP</Label>
        <Input
          id="addr-zip"
          value={address.zipCode ?? ''}
          onChange={handleChange('zipCode')}
          placeholder="00000-000"
        />
      </div>

      <div className="grid grid-cols-[1fr_120px] gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="addr-street">Rua</Label>
          <Input
            id="addr-street"
            value={address.street ?? ''}
            onChange={handleChange('street')}
            placeholder="Rua Exemplo"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="addr-number">Número</Label>
          <Input
            id="addr-number"
            value={address.number ?? ''}
            onChange={handleChange('number')}
            placeholder="123"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="addr-complement">Complemento</Label>
        <Input
          id="addr-complement"
          value={address.complement ?? ''}
          onChange={handleChange('complement')}
          placeholder="Apto, bloco, etc."
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="addr-neighborhood">Bairro</Label>
        <Input
          id="addr-neighborhood"
          value={address.neighborhood ?? ''}
          onChange={handleChange('neighborhood')}
          placeholder="Centro"
        />
      </div>

      <div className="grid grid-cols-[1fr_80px] gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="addr-city">Cidade</Label>
          <Input
            id="addr-city"
            value={address.city ?? ''}
            onChange={handleChange('city')}
            placeholder="São Paulo"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="addr-state">Estado</Label>
          <Input
            id="addr-state"
            value={address.state ?? ''}
            onChange={handleChange('state')}
            placeholder="SP"
          />
        </div>
      </div>
    </div>
  )
})

// ---------------------------------------------------------------------------
// CheckoutStepShipping
// ---------------------------------------------------------------------------

export type CheckoutStepShippingProps = ComponentProps<'div'> & {
  methods?: ShippingMethod[]
}

export const CheckoutStepShipping = memo(function CheckoutStepShipping({
  className,
  methods,
  ...props
}: CheckoutStepShippingProps) {
  const { shippingMethod, setShippingMethod } = useCheckout()
  const shippingMethods = methods ?? DEFAULT_SHIPPING_METHODS
  const selectedValue = shippingMethod?.id ?? ''

  return (
    <div
      data-slot="checkout-step-shipping"
      className={cn('flex flex-col gap-4', className)}
      {...props}
    >
      <h2 className="text-lg font-semibold">Forma de envio</h2>

      <RadioGroup
        value={selectedValue}
        onValueChange={(value: string) => {
          const selected = shippingMethods.find((m) => m.id === value)
          if (selected) setShippingMethod(selected)
        }}
      >
        {shippingMethods.map((method) => (
          <label
            key={method.id}
            className={cn(
              'flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-colors',
              selectedValue === method.id && 'border-primary bg-primary/5',
            )}
          >
            <RadioGroupItem value={method.id} />
            <div className="flex flex-1 items-center justify-between">
              <div>
                <p className="text-sm font-medium">{method.name}</p>
                <p className="text-xs text-muted-foreground">
                  Até {method.estimatedDays} dias úteis
                </p>
              </div>
              <span className="text-sm font-medium">{formatCurrency(method.price)}</span>
            </div>
          </label>
        ))}
      </RadioGroup>
    </div>
  )
})

// ---------------------------------------------------------------------------
// CheckoutStepPayment
// ---------------------------------------------------------------------------

export type CheckoutStepPaymentProps = ComponentProps<'div'> & {
  methods?: PaymentMethodInfo[]
}

export const CheckoutStepPayment = memo(function CheckoutStepPayment({
  className,
  methods,
  ...props
}: CheckoutStepPaymentProps) {
  const paymentMethods = methods ?? DEFAULT_PAYMENT_METHODS

  return (
    <div
      data-slot="checkout-step-payment"
      className={cn('flex flex-col gap-4', className)}
      {...props}
    >
      <h2 className="text-lg font-semibold">Forma de pagamento</h2>

      <PaymentMethods methods={paymentMethods}>
        {paymentMethods
          .filter((m) => m.enabled !== false)
          .map((method) => (
            <PaymentMethodOption key={method.id} method={method}>
              <PaymentMethodOptionIcon type={method.type} />
              <div>
                <PaymentMethodOptionLabel>{method.name}</PaymentMethodOptionLabel>
                {method.description && (
                  <PaymentMethodOptionDescription>
                    {method.description}
                  </PaymentMethodOptionDescription>
                )}
              </div>
            </PaymentMethodOption>
          ))}
        <PaymentMethodForm />
      </PaymentMethods>
    </div>
  )
})

// ---------------------------------------------------------------------------
// CheckoutStepReview
// ---------------------------------------------------------------------------

export type CheckoutStepReviewProps = ComponentProps<'div'>

export const CheckoutStepReview = memo(function CheckoutStepReview({
  className,
  ...props
}: CheckoutStepReviewProps) {
  const { address, shippingMethod } = useCheckout()
  const { items, subtotal } = useCart()

  return (
    <div
      data-slot="checkout-step-review"
      className={cn('flex flex-col gap-6', className)}
      {...props}
    >
      <h2 className="text-lg font-semibold">Revisão do pedido</h2>

      {/* Address summary */}
      <section>
        <h3 className="mb-2 text-sm font-medium text-muted-foreground">Endereço de entrega</h3>
        <p className="text-sm">
          {address.street}, {address.number}
          {address.complement ? ` - ${address.complement}` : ''}
        </p>
        <p className="text-sm">
          {address.neighborhood} — {address.city}/{address.state}
        </p>
        <p className="text-sm">CEP: {address.zipCode}</p>
      </section>

      <Separator />

      {/* Shipping summary */}
      <section>
        <h3 className="mb-2 text-sm font-medium text-muted-foreground">Forma de envio</h3>
        <p className="text-sm">
          {shippingMethod
            ? `${shippingMethod.name} — ${formatCurrency(shippingMethod.price)}`
            : 'Nenhum método selecionado'}
        </p>
      </section>

      <Separator />

      {/* Items summary */}
      <section>
        <h3 className="mb-2 text-sm font-medium text-muted-foreground">Itens do pedido</h3>
        <div className="flex flex-col gap-3">
          {items.map((item) => (
            <div key={item.product.id} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                <span className="size-8 rounded bg-muted flex items-center justify-center text-xs font-medium">
                  {item.quantity}x
                </span>
                <span>{item.product.name}</span>
              </div>
              <span className="text-muted-foreground">
                {formatCurrency(item.product.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* Total */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Subtotal</span>
        <span className="text-lg font-semibold">{formatCurrency(subtotal)}</span>
      </div>
    </div>
  )
})

// ---------------------------------------------------------------------------
// CheckoutStepConfirmation
// ---------------------------------------------------------------------------

export type CheckoutStepConfirmationProps = ComponentProps<'div'> & {
  orderNumber?: string
}

export const CheckoutStepConfirmation = memo(function CheckoutStepConfirmation({
  className,
  orderNumber = `#${Math.floor(Math.random() * 1000000)
    .toString()
    .padStart(6, '0')}`,
  ...props
}: CheckoutStepConfirmationProps) {
  return (
    <div
      data-slot="checkout-step-confirmation"
      className={cn('flex flex-col items-center gap-4 py-12 text-center', className)}
      {...props}
    >
      <CheckCircleIcon className="size-16 text-primary" />
      <h2 className="text-xl font-semibold">Pedido confirmado!</h2>
      <p className="text-muted-foreground">
        Seu pedido <span className="font-medium text-foreground">{orderNumber}</span> foi confirmado
        e está sendo processado.
      </p>
    </div>
  )
})

// ---------------------------------------------------------------------------
// CheckoutSummary
// ---------------------------------------------------------------------------

export type CheckoutSummaryProps = ComponentProps<'div'>

export const CheckoutSummary = memo(function CheckoutSummary({
  className,
  ...props
}: CheckoutSummaryProps) {
  const { items, itemCount, subtotal } = useCart()

  if (itemCount === 0) {
    return (
      <div
        data-slot="checkout-summary"
        className={cn('rounded-lg border p-6', className)}
        {...props}
      >
        <p className="text-sm text-muted-foreground text-center">Seu carrinho está vazio.</p>
      </div>
    )
  }

  return (
    <div data-slot="checkout-summary" className={cn('rounded-lg border p-6', className)} {...props}>
      <h3 className="text-sm font-semibold">Resumo do pedido</h3>

      <Separator className="my-4" />

      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <div key={item.product.id} className="flex items-center justify-between text-sm">
            <span className="max-w-45 truncate text-muted-foreground">
              {item.product.name}
              <span className="ml-1 text-xs">x{item.quantity}</span>
            </span>
            <span className="shrink-0 tabular-nums">
              {formatCurrency(item.product.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <Separator className="my-4" />

      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">
          Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
        </span>
        <span className="text-lg font-semibold tabular-nums">{formatCurrency(subtotal)}</span>
      </div>
    </div>
  )
})

// ---------------------------------------------------------------------------
// CheckoutActions
// ---------------------------------------------------------------------------

export type CheckoutActionsProps = ComponentProps<'div'>

export const CheckoutActions = memo(function CheckoutActions({
  className,
  ...props
}: CheckoutActionsProps) {
  const { currentStepIndex, prevStep, nextStep } = useCheckout()
  const isFirst = currentStepIndex === 0
  const isLast = currentStepIndex === STEPS.length - 1

  if (isLast) {
    return (
      <div data-slot="checkout-actions" className={cn('flex justify-center', className)} {...props}>
        <Button variant="outline">Voltar à loja</Button>
      </div>
    )
  }

  return (
    <div
      data-slot="checkout-actions"
      className={cn('flex items-center justify-between', className)}
      {...props}
    >
      <Button variant="outline" onClick={prevStep} disabled={isFirst}>
        Voltar
      </Button>
      <Button onClick={nextStep}>
        {currentStepIndex === STEPS.length - 2 ? 'Confirmar pedido' : 'Próximo'}
      </Button>
    </div>
  )
})
