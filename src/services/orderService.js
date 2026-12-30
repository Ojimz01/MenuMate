const STORAGE_KEY = 'menumate_pending_orders'

function createOrderId() {
  return `MM-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export function createOrderRequest({ customer, items, subtotal }) {
  return {
    id: createOrderId(),
    createdAt: new Date().toISOString(),
    status: 'pending_integration',
    paymentStatus: 'not_started',
    deliveryStatus: 'pending_configuration',
    paymentProvider: null,
    customer,
    items: items.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      lineTotal: item.price * item.quantity,
    })),
    subtotal,
    deliveryFee: null,
    finalTotal: null,
  }
}

export function savePendingOrder(orderRequest) {
  let storedOrders

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY)
    storedOrders = storedValue ? JSON.parse(storedValue) : []
  } catch (error) {
    throw new Error(
      `Could not read saved order requests: ${error.message}`,
      { cause: error }
    )
  }

  if (!Array.isArray(storedOrders)) {
    throw new Error('Saved order requests are invalid.')
  }

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...storedOrders, orderRequest])
    )
  } catch (error) {
    throw new Error(
      `Could not save this order request: ${error.message}`,
      { cause: error }
    )
  }

  return orderRequest
}
