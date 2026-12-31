// Placeholder business details.
export const site = {
  name: 'Travel Services',
  phone: '+91 00000 00000',
  phoneHref: 'tel:+910000000000',
  email: 'hello@example.com',
}

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatPrice(amount: number | null) {
  return amount === null ? 'Custom quote' : inr.format(amount)
}

export function formatDuration(nights: number) {
  return `${nights} ${nights === 1 ? 'Night' : 'Nights'} / ${nights + 1} Days`
}
