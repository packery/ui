import type { Meta, StoryObj } from '@storybook/react'

import {
  PaymentMethodBoleto,
  PaymentMethodCreditCard,
  PaymentMethodForm,
  PaymentMethodOption,
  PaymentMethodOptionDescription,
  PaymentMethodOptionIcon,
  PaymentMethodOptionLabel,
  PaymentMethodPix,
  PaymentMethods,
} from '#/elements/commerce/payment-methods'
import type { PaymentMethodInfo } from '#/elements/commerce/payment-methods'

const meta: Meta<typeof PaymentMethods> = {
  title: 'Elements/Commerce/PaymentMethods',
  component: PaymentMethods,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof PaymentMethods>

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const methods: PaymentMethodInfo[] = [
  {
    id: 'cc',
    type: 'credit_card',
    name: 'Cartão de Crédito',
    description: 'Até 12x sem juros',
  },
  {
    id: 'pix',
    type: 'pix',
    name: 'PIX',
    description: 'Aprovação imediata',
  },
  {
    id: 'boleto',
    type: 'boleto',
    name: 'Boleto',
    description: 'Vencimento em 3 dias úteis',
  },
  {
    id: 'debit',
    type: 'debit',
    name: 'Cartão de Débito',
    description: 'Débito na hora',
  },
  {
    id: 'wallet',
    type: 'wallet',
    name: 'Carteira Digital',
    description: 'Google Pay, Apple Pay e mais',
  },
]

function renderOptions() {
  return methods.map((method) => (
    <PaymentMethodOption key={method.id} method={method}>
      <div className="flex items-center gap-2">
        <PaymentMethodOptionIcon type={method.type} />
        <PaymentMethodOptionLabel>{method.name}</PaymentMethodOptionLabel>
      </div>
      {method.description && (
        <PaymentMethodOptionDescription>{method.description}</PaymentMethodOptionDescription>
      )}
    </PaymentMethodOption>
  ))
}

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: {
    methods,
  },
  render: (args) => (
    <div className="mx-auto max-w-md py-8">
      <PaymentMethods {...args}>{renderOptions()}</PaymentMethods>
      <PaymentMethodForm />
    </div>
  ),
}

export const CreditCardSelected: Story = {
  args: {
    methods,
  },
  render: (args) => (
    <div className="mx-auto max-w-md py-8">
      <PaymentMethods {...args}>{renderOptions()}</PaymentMethods>
      <PaymentMethodForm />
    </div>
  ),
}

export const PixSelected: Story = {
  args: {
    methods,
  },
  render: (args) => (
    <div className="mx-auto max-w-md py-8">
      <PaymentMethods {...args} onMethodChange={(method) => console.log('Selected:', method)}>
        {renderOptions()}
      </PaymentMethods>
      <PaymentMethodForm />
    </div>
  ),
}

export const OnlyCreditCard: Story = {
  args: {
    methods: [methods[0]!],
  },
  render: (args) => (
    <div className="mx-auto max-w-md py-8">
      <PaymentMethods {...args}>
        {args.methods?.map((method) => (
          <PaymentMethodOption key={method.id} method={method}>
            <div className="flex items-center gap-2">
              <PaymentMethodOptionIcon type={method.type} />
              <PaymentMethodOptionLabel>{method.name}</PaymentMethodOptionLabel>
            </div>
            {method.description && (
              <PaymentMethodOptionDescription>{method.description}</PaymentMethodOptionDescription>
            )}
          </PaymentMethodOption>
        ))}
      </PaymentMethods>
      <PaymentMethodForm />
    </div>
  ),
}

export const StandalonePix: Story = {
  render: () => (
    <div className="mx-auto max-w-md py-8">
      <PaymentMethodPix />
    </div>
  ),
}

export const StandaloneBoleto: Story = {
  render: () => (
    <div className="mx-auto max-w-md py-8">
      <PaymentMethodBoleto />
    </div>
  ),
}

export const StandaloneCreditCard: Story = {
  render: () => (
    <div className="mx-auto max-w-md py-8">
      <PaymentMethodCreditCard />
    </div>
  ),
}
