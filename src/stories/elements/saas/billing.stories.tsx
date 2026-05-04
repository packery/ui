import type { Meta, StoryObj } from '@storybook/react'

import {
  BillingHistory,
  BillingInvoice,
  BillingPaymentMethod,
  BillingReceipt,
  BillingSummary,
} from '#/elements/saas/billing'
import type { Invoice, PaymentMethod } from '#/elements/saas/billing'

const meta: Meta<typeof BillingHistory> = {
  title: 'Elements/SaaS/Billing',
  component: BillingHistory,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof BillingHistory>

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

const lineItemsBasic = [
  { description: 'Pro Plan (Jan 1 – Jan 31)', quantity: 1, unitPrice: 99, total: 99 },
  { description: 'Additional Storage (100 GB)', quantity: 2, unitPrice: 10, total: 20 },
]

const lineItemsPro = [
  { description: 'Pro Plan (Feb 1 – Feb 28)', quantity: 1, unitPrice: 99, total: 99 },
  { description: 'API Overage (10k calls)', quantity: 5, unitPrice: 5, total: 25 },
  { description: 'Premium Support', quantity: 1, unitPrice: 49, total: 49 },
]

const lineItemsEnterprise = [
  { description: 'Enterprise Plan (Mar 1 – Mar 31)', quantity: 1, unitPrice: 299, total: 299 },
  { description: 'Dedicated Support', quantity: 1, unitPrice: 199, total: 199 },
  { description: 'SSO Setup (one-time)', quantity: 1, unitPrice: 499, total: 499 },
]

const sampleInvoices: Invoice[] = [
  {
    id: 'inv-1',
    number: 'INV-2024-001',
    amount: 119,
    currency: 'USD',
    status: 'paid',
    dueDate: '2024-01-15',
    paidAt: '2024-01-14',
    items: lineItemsBasic,
  },
  {
    id: 'inv-2',
    number: 'INV-2024-002',
    amount: 173,
    currency: 'USD',
    status: 'paid',
    dueDate: '2024-02-15',
    paidAt: '2024-02-14',
    items: lineItemsPro,
  },
  {
    id: 'inv-3',
    number: 'INV-2024-003',
    amount: 997,
    currency: 'USD',
    status: 'pending',
    dueDate: '2024-05-15',
    items: lineItemsEnterprise,
  },
  {
    id: 'inv-4',
    number: 'INV-2024-004',
    amount: 49.99,
    currency: 'USD',
    status: 'overdue',
    dueDate: '2024-03-15',
    items: [
      { description: 'Starter Plan (Mar 1 – Mar 31)', quantity: 1, unitPrice: 49.99, total: 49.99 },
    ],
  },
  {
    id: 'inv-5',
    number: 'INV-2024-005',
    amount: 29,
    currency: 'USD',
    status: 'canceled',
    dueDate: '2024-04-15',
    items: [
      { description: 'Starter Plan (Apr 1 – Apr 30)', quantity: 1, unitPrice: 29, total: 29 },
    ],
  },
]

const samplePaymentMethods: PaymentMethod[] = [
  { id: 'pm-1', brand: 'visa', last4: '4242', expiryMonth: 12, expiryYear: 2026, isDefault: true },
  {
    id: 'pm-2',
    brand: 'mastercard',
    last4: '8888',
    expiryMonth: 8,
    expiryYear: 2025,
    isDefault: false,
  },
  { id: 'pm-3', brand: 'amex', last4: '0005', expiryMonth: 3, expiryYear: 2027, isDefault: false },
]

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <BillingHistory
      invoices={sampleInvoices}
      paymentMethods={samplePaymentMethods}
      className="max-w-4xl mx-auto py-12"
    >
      <BillingSummary />
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Invoice History</h3>
        </div>
        <table className="w-full caption-bottom text-sm" data-slot="table">
          <thead data-slot="table-header" className="[&_tr]:border-b">
            <tr data-slot="table-row" className="border-b transition-colors hover:bg-muted/50">
              <th
                data-slot="table-head"
                className="h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground"
              >
                Invoice
              </th>
              <th
                data-slot="table-head"
                className="h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground"
              >
                Status
              </th>
              <th
                data-slot="table-head"
                className="h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground"
              >
                Amount
              </th>
              <th
                data-slot="table-head"
                className="h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground"
              >
                Due Date
              </th>
              <th
                data-slot="table-head"
                className="h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground w-10"
              />
            </tr>
          </thead>
          <tbody data-slot="table-body" className="[&_tr:last-child]:border-0">
            {sampleInvoices.map((invoice) => (
              <BillingInvoice key={invoice.id} invoice={invoice} />
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Payment Methods</h3>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {samplePaymentMethods.map((pm) => (
            <BillingPaymentMethod key={pm.id} method={pm} />
          ))}
        </div>
      </div>
    </BillingHistory>
  ),
}

export const Empty: Story = {
  render: () => (
    <BillingHistory invoices={[]} paymentMethods={[]} className="max-w-4xl mx-auto py-12" />
  ),
}

export const Loading: Story = {
  render: () => (
    <BillingHistory
      invoices={sampleInvoices}
      paymentMethods={samplePaymentMethods}
      loading={true}
      className="max-w-4xl mx-auto py-12"
    />
  ),
}

export const SingleInvoice: Story = {
  render: () => (
    <BillingHistory
      invoices={[sampleInvoices[0]!]}
      paymentMethods={[samplePaymentMethods[0]!]}
      className="max-w-4xl mx-auto py-12"
    >
      <BillingSummary />
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Invoice History</h3>
        </div>
        <table className="w-full caption-bottom text-sm" data-slot="table">
          <thead data-slot="table-header" className="[&_tr]:border-b">
            <tr data-slot="table-row" className="border-b transition-colors hover:bg-muted/50">
              <th
                data-slot="table-head"
                className="h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground"
              >
                Invoice
              </th>
              <th
                data-slot="table-head"
                className="h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground"
              >
                Status
              </th>
              <th
                data-slot="table-head"
                className="h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground"
              >
                Amount
              </th>
              <th
                data-slot="table-head"
                className="h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground"
              >
                Due Date
              </th>
              <th
                data-slot="table-head"
                className="h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground w-10"
              />
            </tr>
          </thead>
          <tbody data-slot="table-body" className="[&_tr:last-child]:border-0">
            <BillingInvoice invoice={sampleInvoices[0]!} />
          </tbody>
        </table>
      </div>
    </BillingHistory>
  ),
}
