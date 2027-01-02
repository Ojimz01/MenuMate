export const siteConfig = {
  name: 'MenuMate',
  tagline: 'Fresh meals, made easy to order.',
  phone: '',
  email: '',
  address: '',
  city: '',
  openingHours: '',
  // Delivery fee rule (Naira). Set enabled to true and configure values when ready.
  delivery: {
    enabled: false,
    flatFee: 0,
    freeDeliveryThreshold: null,
    note: 'Delivery fee will be confirmed by the restaurant before dispatch.',
  },
  // No backend is connected in this version. Orders cannot be submitted to a server.
  orderSubmission: {
    enabled: false,
  },
}

export function getDeliveryFee(subtotal) {
  const { delivery } = siteConfig
  if (!delivery.enabled) return { status: 'unconfigured', amount: null }
  if (
    typeof delivery.freeDeliveryThreshold === 'number' &&
    subtotal >= delivery.freeDeliveryThreshold
  ) {
    return { status: 'configured', amount: 0 }
  }
  const amount = Number(delivery.flatFee)
  if (!Number.isFinite(amount) || amount < 0) {
    return { status: 'unconfigured', amount: null }
  }
  return { status: 'configured', amount }
}
