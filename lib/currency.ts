export const CURRENCIES = {
  RUB: { label: 'Российские рубли', symbol: '₽' },
  THB: { label: 'Тайские баты', symbol: '฿' },
  USD: { label: 'Доллары США', symbol: '$' },
  EUR: { label: 'Евро', symbol: '€' },
  KZT: { label: 'Казахстанские тенге', symbol: '₸' },
} as const

export type Currency = keyof typeof CURRENCIES

export function normalizeCurrency(value: unknown): Currency {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(CURRENCIES, value)
    ? value as Currency
    : 'RUB'
}
