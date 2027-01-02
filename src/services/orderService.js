const DRAFTS_KEY = 'menumate_order_drafts'

function getApiUrl() {
  const url = import.meta.env.VITE_ORDER_API_URL
  return typeof url === 'string' ? url.trim() : ''
}

export function isOrderSubmissionEnabled() {
  return Boolean(getApiUrl())
}

function createOrderId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `MM-${crypto.randomUUID().slice(0, 8).toUpperCase()}`
  }
  return `MM-${Date.now().toString(36).toUpperCase()}`
}

function normalizePhone(phone) {
  return String(phone || '').trim()
}

export function createOrderRequest({ customer, items, subtotal, deliveryFee }) {
  const safeItems = items.map((item) => ({
    id: item.id,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
    lineTotal: item.price * item.quantity,
  }))

  const computedSubtotal = safeItems.reduce((sum, item) => sum + item.lineTotal, 0)
  const safeDeliveryFee =
    typeof deliveryFee === 'number' && Number.isFinite(deliveryFee) && deliveryFee >= 0
      ? deliveryFee
      : null
  const finalTotal = safeDeliveryFee === null ? null : computedSubtotal + safeDeliveryFee

  return {
    id: createOrderId(),
    createdAt: new Date().toISOString(),
    status: 'pending_submission',
    paymentStatus: 'not_collected',
    customer: {
      fullName: String(customer.fullName || '').trim(),
      phone: normalizePhone(customer.phone),
      address: String(customer.address || '').trim(),
      city: String(customer.city || '').trim(),
      instructions: String(customer.instructions || '').trim(),
    },
    items: safeItems,
    subtotal: typeof subtotal === 'number' ? subtotal : computedSubtotal,
    deliveryFee: safeDeliveryFee,
    finalTotal,
    currency: 'NGN',
    source: 'menumate-web',
  }
}

function readDrafts() {
  try {
    const raw = window.localStorage.getItem(DRAFTS_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveOrderDraft(orderRequest) {
  const drafts = readDrafts()
  const next = [...drafts, { ...orderRequest, savedLocallyAt: new Date().toISOString() }]
  window.localStorage.setItem(DRAFTS_KEY, JSON.stringify(next))
  return orderRequest
}

export async function submitOrder(orderRequest) {
  const apiUrl = getApiUrl()
  if (!apiUrl) {
    throw new Error(
      'Online ordering is not connected yet. Please contact the restaurant directly to place this order.'
    )
  }

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderRequest),
  })

  let payload = null
  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    try {
      payload = await response.json()
    } catch {
      payload = null
    }
  }

  if (!response.ok) {
    const message =
      (payload && (payload.message || payload.error)) ||
      'The restaurant could not accept this order right now. Please try again.'
    throw new Error(message)
  }

  return {
    ...orderRequest,
    ...(payload && typeof payload === 'object' ? payload : {}),
    status: (payload && payload.status) || 'received',
    submittedAt: new Date().toISOString(),
  }
}
