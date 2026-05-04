/**
 * Format utilities for currency, price, and numbers.
 * Used by commerce elements (and potentially any domain that displays money).
 */

/**
 * Formats a number as currency.
 * Amount is in CENTS (e.g., 1990 = R$ 19,90).
 * Supports BRL, USD, EUR, GBP via Intl.NumberFormat.
 */
export function formatCurrency(
  amount: number,
  currency: string = 'BRL',
  locale: string = 'pt-BR',
): string {
  const value = Number((amount / 100).toFixed(2))

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

/**
 * Calculates discount as an integer percentage.
 * Returns 0 if originalPrice is 0.
 */
export function formatDiscountPercentage(originalPrice: number, salePrice: number): number {
  if (originalPrice === 0) return 0

  return Math.floor((1 - salePrice / originalPrice) * 100)
}

/**
 * Formats installment price.
 * Returns empty string if months is less than 2.
 */
export function formatInstallments(
  total: number,
  months: number,
  currency: string = 'BRL',
): string {
  if (months < 2) return ''

  return `${months}x ${formatCurrency(total / months, currency)}`
}
