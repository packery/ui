/**
 * BILLING — Billing history, invoices, receipts, payment methods
 *
 * @domain saas
 * @element billing
 *
 * API (5 sub-components):
 *   BillingHistory          'use client' — container with context provider + summary cards
 *   BillingInvoice          'use client' — individual invoice row (status badge, amount, date, actions)
 *   BillingReceipt          'use client' — receipt detail (invoice metadata, line items, download button)
 *   BillingPaymentMethod    'use client' — saved payment method card (brand icon, last4, expiry, default badge)
 *   BillingSummary          'use client' — summary cards: total billed, outstanding, next invoice date
 *
 * Types exported:
 *   BillingInvoiceProps     extends React.ComponentProps<'div'>
 *   BillingReceiptProps     extends React.ComponentProps<'div'>
 *   BillingPaymentMethodProps extends React.ComponentProps<'div'>
 *
 *   Invoice { id, number, amount, currency, status: 'paid'|'pending'|'overdue'|'canceled', dueDate, paidAt?, items: InvoiceItem[] }
 *   InvoiceItem { description, quantity, unitPrice, total }
 *   PaymentMethod { id, brand: 'visa'|'mastercard'|'amex'|'elo', last4, expiryMonth, expiryYear, isDefault }
 *
 * Context: BillingContext { invoices, paymentMethods, loading }
 *   - Provided by BillingHistory
 *   - useBilling() guard hook throws if used outside BillingHistory
 *
 * Dependencies:
 *   #/components/table, #/components/badge, #/components/button, #/components/dialog, #/components/separator
 *   lucide-react (FileText, Download, CreditCard, Plus, ChevronRight)
 *   #/lib/utils (cn)
 *
 * data-slot:
 *   billing-history, billing-invoice, billing-receipt, billing-payment-method, billing-summary
 *
 * Notes:
 *   - BillingHistory is the root — wraps children in BillingContext.Provider
 *   - BillingInvoice has onClick → opens BillingReceipt in a Dialog
 *   - BillingPaymentMethod shows brand icon (Visa/MC/etc) + masked number
 *   - BillingSummary uses Card from #/components/card for the stat cards
 *   - All amounts formatted with Intl.NumberFormat (BRL default, configurable locale)
 */

'use client'

import type { ReactNode } from 'react'
import { createContext, memo, useContext, useMemo, useState } from 'react'

import { Badge } from '#/components/badge'
import { Button } from '#/components/button'
import { Card, CardContent, CardHeader, CardTitle } from '#/components/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#/components/dialog'
import { Separator } from '#/components/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '#/components/table'

import { cn } from '#/lib/utils'

import { ChevronRight, CreditCard, Download, FileText, Plus } from 'lucide-react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface InvoiceItem {
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export interface Invoice {
  id: string
  number: string
  amount: number
  currency: string
  status: 'paid' | 'pending' | 'overdue' | 'canceled'
  dueDate: string
  paidAt?: string
  items: InvoiceItem[]
}

export interface PaymentMethod {
  id: string
  brand: 'visa' | 'mastercard' | 'amex' | 'elo'
  last4: string
  expiryMonth: number
  expiryYear: number
  isDefault: boolean
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface BillingContextValue {
  invoices: Invoice[]
  paymentMethods: PaymentMethod[]
  loading: boolean
  locale: string
}

const BillingContext = createContext<BillingContextValue | null>(null)

export const useBilling = () => {
  const ctx = useContext(BillingContext)
  if (!ctx) throw new Error('Billing components must be used within BillingHistory')
  return ctx
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatAmount(amount: number, currency: string, locale: string): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

function getStatusBadgeVariant(
  status: Invoice['status'],
): 'default' | 'secondary' | 'destructive' | 'outline' {
  switch (status) {
    case 'paid':
      return 'default'
    case 'pending':
      return 'secondary'
    case 'overdue':
      return 'destructive'
    case 'canceled':
      return 'outline'
  }
}

function getStatusLabel(status: Invoice['status']): string {
  switch (status) {
    case 'paid':
      return 'Paid'
    case 'pending':
      return 'Pending'
    case 'overdue':
      return 'Overdue'
    case 'canceled':
      return 'Canceled'
  }
}

function getBrandColor(brand: PaymentMethod['brand']): string {
  switch (brand) {
    case 'visa':
      return 'text-blue-600'
    case 'mastercard':
      return 'text-red-500'
    case 'amex':
      return 'text-blue-400'
    case 'elo':
      return 'text-yellow-500'
  }
}

function formatExpiry(month: number, year: number): string {
  return `${String(month).padStart(2, '0')}/${String(year).slice(-2)}`
}

// ---------------------------------------------------------------------------
// BillingHistory — root container + context provider
// ---------------------------------------------------------------------------

export type BillingHistoryProps = React.ComponentProps<'div'> & {
  invoices: Invoice[]
  paymentMethods: PaymentMethod[]
  loading?: boolean
  locale?: string
}

export const BillingHistory = memo(
  ({
    className,
    invoices,
    paymentMethods,
    loading = false,
    locale = 'en-US',
    children,
    ...props
  }: BillingHistoryProps) => {
    const contextValue = useMemo<BillingContextValue>(
      () => ({ invoices, paymentMethods, loading, locale }),
      [invoices, paymentMethods, loading, locale],
    )

    return (
      <BillingContext.Provider value={contextValue}>
        <div
          data-slot="billing-history"
          className={cn('flex flex-col gap-8', className)}
          {...props}
        >
          {children ?? (
            <>
              <BillingSummary />
              <Separator />
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Invoice History</h3>
                  <Button variant="outline" size="sm">
                    <Download className="size-4" />
                    Export
                  </Button>
                </div>
                {invoices.length === 0 ? (
                  <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
                    <FileText className="size-10 text-muted-foreground" />
                    <p className="text-sm font-medium">No invoices yet</p>
                    <p className="text-xs text-muted-foreground">
                      Invoices will appear here once generated.
                    </p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Invoice</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead className="w-10" />
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {invoices.map((invoice) => (
                        <BillingInvoice key={invoice.id} invoice={invoice} />
                      ))}
                    </TableBody>
                  </Table>
                )}
              </div>
              {paymentMethods.length > 0 && (
                <>
                  <Separator />
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">Payment Methods</h3>
                      <Button variant="outline" size="sm">
                        <Plus className="size-4" />
                        Add
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {paymentMethods.map((pm) => (
                        <BillingPaymentMethod key={pm.id} method={pm} />
                      ))}
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </BillingContext.Provider>
    )
  },
)

// ---------------------------------------------------------------------------
// BillingSummary — summary cards
// ---------------------------------------------------------------------------

export type BillingSummaryProps = React.ComponentProps<'div'>

export const BillingSummary = ({ className, children, ...props }: BillingSummaryProps) => {
  const { invoices, loading, locale } = useBilling()

  const totalBilled = useMemo(
    () => invoices.filter((i) => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0),
    [invoices],
  )

  const outstanding = useMemo(
    () =>
      invoices
        .filter((i) => i.status === 'pending' || i.status === 'overdue')
        .reduce((sum, i) => sum + i.amount, 0),
    [invoices],
  )

  const nextInvoice = useMemo(() => {
    const pending = invoices
      .filter((i) => i.status === 'pending')
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    return pending[0] ?? null
  }, [invoices])

  const currency = invoices[0]?.currency ?? 'USD'

  return (
    <div
      data-slot="billing-summary"
      className={cn('grid grid-cols-1 gap-4 sm:grid-cols-3', className)}
      {...props}
    >
      {children ?? (
        <>
          <Card size="sm">
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">Total Billed</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="h-8 w-28 animate-pulse rounded bg-muted" />
              ) : (
                <p className="text-2xl font-bold tracking-tight">
                  {formatAmount(totalBilled, currency, locale)}
                </p>
              )}
            </CardContent>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">Outstanding</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="h-8 w-28 animate-pulse rounded bg-muted" />
              ) : (
                <p className="text-2xl font-bold tracking-tight">
                  {formatAmount(outstanding, currency, locale)}
                </p>
              )}
            </CardContent>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">Next Invoice</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="h-16 w-32 animate-pulse rounded bg-muted" />
              ) : nextInvoice ? (
                <div>
                  <p className="text-2xl font-bold tracking-tight">
                    {formatAmount(nextInvoice.amount, nextInvoice.currency, locale)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Due{' '}
                    {new Date(nextInvoice.dueDate).toLocaleDateString(locale, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              ) : (
                <p className="text-2xl font-bold tracking-tight text-muted-foreground">&mdash;</p>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// BillingInvoice — invoice row with click-to-open dialog
// ---------------------------------------------------------------------------

export type BillingInvoiceProps = Omit<React.ComponentProps<'div'>, 'ref'> & {
  invoice: Invoice
}

export const BillingInvoice = ({ className, invoice, children, ...props }: BillingInvoiceProps) => {
  const { locale } = useBilling()
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <TableRow
          data-slot="billing-invoice"
          className={cn('cursor-pointer', className)}
          {...props}
        >
          {children ?? (
            <>
              <TableCell>
                <div className="flex items-center gap-2">
                  <FileText className="size-4 text-muted-foreground" />
                  <span className="font-medium">{invoice.number}</span>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={getStatusBadgeVariant(invoice.status)}>
                  {getStatusLabel(invoice.status)}
                </Badge>
              </TableCell>
              <TableCell>{formatAmount(invoice.amount, invoice.currency, locale)}</TableCell>
              <TableCell>
                {new Date(invoice.dueDate).toLocaleDateString(locale, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </TableCell>
              <TableCell>
                <ChevronRight className="size-4 text-muted-foreground" />
              </TableCell>
            </>
          )}
        </TableRow>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <BillingReceipt invoice={invoice} />
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// BillingReceipt — receipt detail inside dialog
// ---------------------------------------------------------------------------

export type BillingReceiptProps = React.ComponentProps<'div'> & {
  invoice: Invoice
}

export const BillingReceipt = ({ className, invoice, children, ...props }: BillingReceiptProps) => {
  const { locale } = useBilling()

  return (
    <div data-slot="billing-receipt" className={cn('flex flex-col gap-6', className)} {...props}>
      {children ?? (
        <>
          <DialogHeader>
            <DialogTitle>Invoice {invoice.number}</DialogTitle>
            <DialogDescription>
              Issued on{' '}
              {new Date(invoice.dueDate).toLocaleDateString(locale, {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-3 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Status</span>
              <Badge variant={getStatusBadgeVariant(invoice.status)}>
                {getStatusLabel(invoice.status)}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Amount</span>
              <span className="text-sm font-medium">
                {formatAmount(invoice.amount, invoice.currency, locale)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Due Date</span>
              <span className="text-sm">
                {new Date(invoice.dueDate).toLocaleDateString(locale, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>
            {invoice.paidAt && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Paid At</span>
                <span className="text-sm">
                  {new Date(invoice.paidAt).toLocaleDateString(locale, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
            )}
          </div>

          <Separator />

          <div>
            <h4 className="text-sm font-medium mb-3">Line Items</h4>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Qty</TableHead>
                  <TableHead className="text-right">Unit Price</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoice.items.map((item, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{item.description}</TableCell>
                    <TableCell className="text-right">{item.quantity}</TableCell>
                    <TableCell className="text-right">
                      {formatAmount(item.unitPrice, invoice.currency, locale)}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatAmount(item.total, invoice.currency, locale)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <DialogFooter>
            <Button variant="outline">
              <Download className="size-4" />
              Download PDF
            </Button>
          </DialogFooter>
        </>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// BillingPaymentMethod — saved payment method card
// ---------------------------------------------------------------------------

export type BillingPaymentMethodProps = React.ComponentProps<'div'> & {
  method: PaymentMethod
}

export const BillingPaymentMethod = ({
  className,
  method,
  children,
  ...props
}: BillingPaymentMethodProps) => {
  return (
    <div
      data-slot="billing-payment-method"
      className={cn('flex items-center gap-4 rounded-lg border p-4', className)}
      {...props}
    >
      {children ?? (
        <>
          <CreditCard className={cn('size-8 shrink-0', getBrandColor(method.brand))} />
          <div className="flex flex-1 flex-col gap-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-medium capitalize">{method.brand}</span>
              {method.isDefault && (
                <Badge variant="secondary" className="text-[10px]">
                  Default
                </Badge>
              )}
            </div>
            <span className="text-sm text-muted-foreground">
              &bull;&bull;&bull;&bull; {method.last4}
            </span>
            <span className="text-xs text-muted-foreground">
              Expires {formatExpiry(method.expiryMonth, method.expiryYear)}
            </span>
          </div>
        </>
      )}
    </div>
  )
}
