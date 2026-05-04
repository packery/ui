'use client'

import { Badge } from '#/components/badge'
import { Input } from '#/components/input'
import { Label } from '#/components/label'
import { RadioGroup, RadioGroupItem } from '#/components/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#/components/select'
import { cn } from '#/lib/utils'
import { BarcodeIcon, CreditCardIcon, QrCodeIcon, WalletIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { createContext, memo, useCallback, useContext, useMemo, useState } from 'react'
import type { RadioGroup as RadioGroupPrimitive } from 'radix-ui'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type PaymentMethodType = 'credit_card' | 'pix' | 'boleto' | 'debit' | 'wallet'

export interface PaymentMethodInfo {
  id: string
  type: PaymentMethodType
  name: string
  description?: string
  enabled?: boolean
}

export interface CreditCardData {
  number: string
  expiry: string
  cvv: string
  name: string
  installments: number
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface PaymentMethodsContextValue {
  selectedMethod: PaymentMethodInfo | null
  setSelectedMethod: (method: PaymentMethodInfo) => void
  creditCardData: Partial<CreditCardData>
  updateCreditCardData: (data: Partial<CreditCardData>) => void
}

const PaymentMethodsContext = createContext<PaymentMethodsContextValue | null>(null)

export function usePaymentMethods() {
  const ctx = useContext(PaymentMethodsContext)
  if (!ctx) {
    throw new Error('PaymentMethods components must be used within PaymentMethods')
  }
  return ctx
}

// ---------------------------------------------------------------------------
// Default methods
// ---------------------------------------------------------------------------

const DEFAULT_METHODS: PaymentMethodInfo[] = [
  {
    id: 'cc',
    type: 'credit_card',
    name: 'Cartão de Crédito',
    description: 'Até 12x sem juros',
    enabled: true,
  },
  {
    id: 'pix',
    type: 'pix',
    name: 'PIX',
    description: 'Aprovação imediata',
    enabled: true,
  },
  {
    id: 'boleto',
    type: 'boleto',
    name: 'Boleto',
    description: 'Vencimento em 3 dias úteis',
    enabled: true,
  },
]

// ---------------------------------------------------------------------------
// Icon mapping
// ---------------------------------------------------------------------------

const methodIcons: Record<PaymentMethodType, typeof CreditCardIcon> = {
  credit_card: CreditCardIcon,
  debit: CreditCardIcon,
  pix: QrCodeIcon,
  boleto: BarcodeIcon,
  wallet: WalletIcon,
}

// ---------------------------------------------------------------------------
// PaymentMethods
// ---------------------------------------------------------------------------

export type PaymentMethodsProps = ComponentProps<typeof RadioGroupPrimitive.Root> & {
  methods?: PaymentMethodInfo[]
  onMethodChange?: (method: PaymentMethodInfo) => void
}

export const PaymentMethods = memo(function PaymentMethods({
  className,
  children,
  methods,
  onMethodChange,
  ...props
}: PaymentMethodsProps) {
  const methodList = methods ?? DEFAULT_METHODS
  const [selectedId, setSelectedId] = useState<string>(() => {
    const firstEnabled = methodList.find((m) => m.enabled !== false)
    return (firstEnabled ?? methodList[0] ?? DEFAULT_METHODS[0]!).id
  })
  const [creditCardData, setCreditCardData] = useState<Partial<CreditCardData>>({})

  const selectedMethod = useMemo(
    () => methodList.find((m) => m.id === selectedId) ?? null,
    [methodList, selectedId],
  )

  const setSelectedMethod = useCallback(
    (method: PaymentMethodInfo) => {
      setSelectedId(method.id)
      onMethodChange?.(method)
    },
    [onMethodChange],
  )

  const handleValueChange = useCallback(
    (value: string) => {
      setSelectedId(value)
      const method = methodList.find((m) => m.id === value)
      if (method) onMethodChange?.(method)
    },
    [methodList, onMethodChange],
  )

  const updateCreditCardData = useCallback((data: Partial<CreditCardData>) => {
    setCreditCardData((prev) => ({ ...prev, ...data }))
  }, [])

  const value = useMemo<PaymentMethodsContextValue>(
    () => ({
      selectedMethod,
      setSelectedMethod,
      creditCardData,
      updateCreditCardData,
    }),
    [selectedMethod, setSelectedMethod, creditCardData, updateCreditCardData],
  )

  return (
    <PaymentMethodsContext.Provider value={value}>
      <RadioGroup
        data-slot="payment-methods"
        className={cn('w-full', className)}
        value={selectedId}
        onValueChange={handleValueChange}
        {...props}
      >
        {children}
      </RadioGroup>
    </PaymentMethodsContext.Provider>
  )
})

// ---------------------------------------------------------------------------
// PaymentMethodOption
// ---------------------------------------------------------------------------

export type PaymentMethodOptionProps = ComponentProps<'label'> & {
  method: PaymentMethodInfo
}

export const PaymentMethodOption = memo(function PaymentMethodOption({
  className,
  method,
  children,
  ...props
}: PaymentMethodOptionProps) {
  const { selectedMethod } = usePaymentMethods()
  const isSelected = selectedMethod?.id === method.id

  return (
    <label
      htmlFor={method.id}
      data-slot="payment-method-option"
      className={cn(
        'flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors',
        isSelected && 'border-primary bg-primary/5',
        className,
      )}
      {...props}
    >
      <RadioGroupItem value={method.id} id={method.id} />
      <div className="flex flex-1 flex-col gap-1">{children}</div>
    </label>
  )
})

// ---------------------------------------------------------------------------
// PaymentMethodOptionIcon
// ---------------------------------------------------------------------------

export type PaymentMethodOptionIconProps = ComponentProps<'span'> & {
  type: PaymentMethodType
}

export const PaymentMethodOptionIcon = memo(function PaymentMethodOptionIcon({
  className,
  type,
  ...props
}: PaymentMethodOptionIconProps) {
  const Icon = methodIcons[type] ?? CreditCardIcon

  return (
    <span
      data-slot="payment-method-option-icon"
      className={cn('text-muted-foreground', className)}
      {...props}
    >
      <Icon className="size-5" />
    </span>
  )
})

// ---------------------------------------------------------------------------
// PaymentMethodOptionLabel
// ---------------------------------------------------------------------------

export type PaymentMethodOptionLabelProps = ComponentProps<'span'>

export const PaymentMethodOptionLabel = memo(function PaymentMethodOptionLabel({
  className,
  children,
  ...props
}: PaymentMethodOptionLabelProps) {
  return (
    <span
      data-slot="payment-method-option-label"
      className={cn('text-sm font-medium', className)}
      {...props}
    >
      {children}
    </span>
  )
})

// ---------------------------------------------------------------------------
// PaymentMethodOptionDescription
// ---------------------------------------------------------------------------

export type PaymentMethodOptionDescriptionProps = ComponentProps<'span'>

export const PaymentMethodOptionDescription = memo(function PaymentMethodOptionDescription({
  className,
  children,
  ...props
}: PaymentMethodOptionDescriptionProps) {
  return (
    <span
      data-slot="payment-method-option-description"
      className={cn('text-xs text-muted-foreground', className)}
      {...props}
    >
      {children}
    </span>
  )
})

// ---------------------------------------------------------------------------
// PaymentMethodForm
// ---------------------------------------------------------------------------

export type PaymentMethodFormProps = ComponentProps<'div'>

export const PaymentMethodForm = memo(function PaymentMethodForm({
  className,
  ...props
}: PaymentMethodFormProps) {
  const { selectedMethod } = usePaymentMethods()

  if (!selectedMethod) return null

  return (
    <div data-slot="payment-method-form" className={cn('mt-4', className)} {...props}>
      {selectedMethod.type === 'credit_card' && <PaymentMethodCreditCard />}
      {selectedMethod.type === 'pix' && <PaymentMethodPix />}
      {selectedMethod.type === 'boleto' && <PaymentMethodBoleto />}
    </div>
  )
})

// ---------------------------------------------------------------------------
// PaymentMethodCreditCard
// ---------------------------------------------------------------------------

export type PaymentMethodCreditCardProps = ComponentProps<'div'>

export const PaymentMethodCreditCard = memo(function PaymentMethodCreditCard({
  className,
  ...props
}: PaymentMethodCreditCardProps) {
  const { creditCardData, updateCreditCardData } = usePaymentMethods()
  const [installments, setInstallments] = useState<string>(
    String(creditCardData.installments ?? '1'),
  )

  const handleInputChange =
    (field: keyof CreditCardData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      updateCreditCardData({ [field]: e.target.value })
    }

  const handleInstallmentsChange = useCallback(
    (value: string) => {
      setInstallments(value)
      updateCreditCardData({ installments: Number(value) })
    },
    [updateCreditCardData],
  )

  return (
    <div data-slot="payment-method-credit-card" className={cn('space-y-4', className)} {...props}>
      <div className="space-y-1.5">
        <Label htmlFor="cc-number">Número do Cartão</Label>
        <Input
          id="cc-number"
          type="text"
          placeholder="1234 5678 9012 3456"
          maxLength={19}
          value={creditCardData.number ?? ''}
          onChange={handleInputChange('number')}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="cc-expiry">Validade</Label>
          <Input
            id="cc-expiry"
            type="text"
            placeholder="MM/AA"
            maxLength={5}
            value={creditCardData.expiry ?? ''}
            onChange={handleInputChange('expiry')}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cc-cvv">CVV</Label>
          <Input
            id="cc-cvv"
            type="text"
            placeholder="123"
            maxLength={4}
            value={creditCardData.cvv ?? ''}
            onChange={handleInputChange('cvv')}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cc-name">Nome no Cartão</Label>
        <Input
          id="cc-name"
          type="text"
          placeholder="Nome impresso no cartão"
          value={creditCardData.name ?? ''}
          onChange={handleInputChange('name')}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cc-installments">Parcelas</Label>
        <Select value={installments} onValueChange={handleInstallmentsChange}>
          <SelectTrigger id="cc-installments" className="w-full">
            <SelectValue placeholder="Selecione as parcelas" />
          </SelectTrigger>
          <SelectContent>
            {Array.from({ length: 12 }, (_, i) => (
              <SelectItem key={i + 1} value={String(i + 1)}>
                {i + 1}x de R$ {(1000 / (i + 1)).toFixed(2).replace('.', ',')}
                {i === 0 ? ' sem juros' : ''}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
})

// ---------------------------------------------------------------------------
// PaymentMethodPix
// ---------------------------------------------------------------------------

export type PaymentMethodPixProps = ComponentProps<'div'>

export const PaymentMethodPix = memo(function PaymentMethodPix({
  className,
  ...props
}: PaymentMethodPixProps) {
  return (
    <div data-slot="payment-method-pix" className={cn('space-y-4', className)} {...props}>
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-6">
        <QrCodeIcon className="size-24 text-muted-foreground/40" />
        <p className="text-center text-sm text-muted-foreground">
          Abra o app do seu banco, escolha pagar via PIX e escaneie o QR code acima.
        </p>
      </div>

      <div className="space-y-2 rounded-lg border p-4">
        <p className="text-xs font-medium text-muted-foreground">Código PIX (copie e cole)</p>
        <p className="break-all font-mono text-xs leading-relaxed text-muted-foreground">
          00020126580014br.gov.bcb.pix0136123e4567-e89b-12d3-a456-426614174000520400005303986540510.005802BR5913Nome
          do Recebedor6008Brasilia62070503***63041D3D
        </p>
        <button type="button" className="text-xs font-medium text-primary hover:underline">
          Copiar código PIX
        </button>
      </div>
    </div>
  )
})

// ---------------------------------------------------------------------------
// PaymentMethodBoleto
// ---------------------------------------------------------------------------

export type PaymentMethodBoletoProps = ComponentProps<'div'>

export const PaymentMethodBoleto = memo(function PaymentMethodBoleto({
  className,
  ...props
}: PaymentMethodBoletoProps) {
  return (
    <div data-slot="payment-method-boleto" className={cn('space-y-4', className)} {...props}>
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-6">
        <BarcodeIcon className="size-24 text-muted-foreground/40" />
        <p className="text-center text-sm text-muted-foreground">
          O boleto será gerado após a confirmação do pedido.
        </p>
      </div>

      <div className="space-y-2 rounded-lg border p-4">
        <p className="text-xs font-medium text-muted-foreground">Código de barras</p>
        <p className="break-all font-mono text-xs leading-relaxed text-muted-foreground">
          34191.79001 01043.510047 91020.150008 8 92670026000
        </p>
        <button type="button" className="text-xs font-medium text-primary hover:underline">
          Copiar código de barras
        </button>
      </div>

      <div className="rounded-lg border p-4">
        <p className="text-sm text-muted-foreground">
          O boleto vence em 3 dias úteis. Após o pagamento, a compensação pode levar até 2 dias
          úteis.
        </p>
      </div>
    </div>
  )
})
