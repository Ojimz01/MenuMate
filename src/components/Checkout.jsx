import { useState } from 'react'
import { createOrderRequest } from '../services/orderService'
import './Checkout.css'

function formatPrice(price) {
  return `₦${price.toLocaleString('en-NG')}`
}

const initialForm = {
  fullName: '',
  phone: '',
  address: '',
  city: '',
  instructions: '',
}

function Checkout({ items, onBack, onSubmitOrder }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submittedOrder, setSubmittedOrder] = useState(null)

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
    setSubmitError('')
  }

  function validate() {
    const nextErrors = {}
    const phoneDigits = form.phone.replace(/\D/g, '')

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter your full name.'
    }
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Enter a valid phone number.'
    }
    if (form.address.trim().length < 5) {
      nextErrors.address = 'Enter your delivery address.'
    }
    if (form.city.trim().length < 2) {
      nextErrors.city = 'Enter your city or area.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitError('')

    if (items.length === 0) {
      setSubmitError('Your cart is empty. Add a meal before checkout.')
      return
    }
    if (!validate()) return

    const orderRequest = createOrderRequest({
      customer: {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        instructions: form.instructions.trim(),
      },
      items,
      subtotal,
    })

    try {
      const savedOrder = onSubmitOrder(orderRequest)
      setSubmittedOrder(savedOrder)
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Could not save this order request.'
      )
    }
  }

  if (submittedOrder) {
    return (
      <main id="main-content" className="checkout-page">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="checkout-confirmation container">
          <span className="section-label">ORDER REQUEST PREPARED</span>
          <h1>Thank you, {submittedOrder.customer.fullName}.</h1>
          <p>
            Your order request has been saved on this device with reference{' '}
            <strong>{submittedOrder.id}</strong>.
          </p>
          <div className="checkout-notice">
            <strong>Restaurant submission and payment are not connected yet.</strong>
            <p>
              This request has not been sent to the restaurant and has not been
              paid. Delivery fee, payment, delivery confirmation and tracking
              will be added when their integrations are configured.
            </p>
          </div>
          <button type="button" onClick={onBack}>
            Return to MenuMate
          </button>
        </div>
      </main>
    )
  }

  return (
    <main id="main-content" className="checkout-page">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className="checkout-topbar">
        <div className="container checkout-topbar-content">
          <button type="button" onClick={onBack}>
            ← Back to MenuMate
          </button>
          <a href="/" className="checkout-logo">
            MenuMate<span>.</span>
          </a>
          <span>Secure checkout preparation</span>
        </div>
      </header>

      <div className="container checkout-layout">
        <section className="checkout-form-section">
          <span className="section-label">DELIVERY DETAILS</span>
          <h1>Where should we bring your meal?</h1>
          <p className="checkout-intro">
            Add your delivery information so your order request is ready for
            future restaurant and payment integration.
          </p>

          {items.length === 0 ? (
            <div className="checkout-empty">
              <h2>Your cart is empty</h2>
              <p>Add a meal from the menu before starting checkout.</p>
              <button type="button" onClick={onBack}>
                Return to the menu
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="checkout-field">
                <label htmlFor="fullName">Full name *</label>
                <input
                  id="fullName"
                  name="fullName"
                  value={form.fullName}
                  autoComplete="name"
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                />
                {errors.fullName && (
                  <span id="fullName-error" className="field-error">
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className="checkout-field">
                <label htmlFor="phone">Phone number *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                />
                {errors.phone && (
                  <span id="phone-error" className="field-error">
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="checkout-field">
                <label htmlFor="address">Delivery address *</label>
                <input
                  id="address"
                  name="address"
                  value={form.address}
                  autoComplete="street-address"
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'address-error' : undefined}
                />
                {errors.address && (
                  <span id="address-error" className="field-error">
                    {errors.address}
                  </span>
                )}
              </div>

              <div className="checkout-field">
                <label htmlFor="city">City or area *</label>
                <input
                  id="city"
                  name="city"
                  value={form.city}
                  autoComplete="address-level2"
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'city-error' : undefined}
                />
                {errors.city && (
                  <span id="city-error" className="field-error">
                    {errors.city}
                  </span>
                )}
              </div>

              <div className="checkout-field">
                <label htmlFor="instructions">
                  Delivery instructions <span>(optional)</span>
                </label>
                <textarea
                  id="instructions"
                  name="instructions"
                  rows="4"
                  value={form.instructions}
                  autoComplete="off"
                  onChange={handleChange}
                />
              </div>

              {submitError && (
                <div className="checkout-submit-error" role="alert">
                  {submitError}
                </div>
              )}

              <button type="submit" className="submit-order-button">
                Submit order request
              </button>
              <p className="checkout-payment-note">
                No payment is collected. Payment and restaurant submission
                integrations are pending.
              </p>
            </form>
          )}
        </section>

        <aside className="checkout-summary">
          <div className="checkout-summary-heading">
            <span className="section-label">ORDER SUMMARY</span>
            <h2>Your order</h2>
          </div>

          {items.map((item) => (
            <article className="checkout-summary-item" key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <p>
                  {formatPrice(item.price)} × {item.quantity}
                </p>
              </div>
              <strong>{formatPrice(item.price * item.quantity)}</strong>
            </article>
          ))}

          <div className="checkout-totals">
            <div>
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <div>
              <span>Delivery fee</span>
              <strong>Pending configuration</strong>
            </div>
            <div className="checkout-final-total">
              <span>Final order total</span>
              <strong>Pending delivery fee</strong>
            </div>
          </div>

          <p className="checkout-total-note">
            The numeric final total will be confirmed when a delivery fee
            pricing rule is configured. No payment is collected at this stage.
          </p>
        </aside>
      </div>
    </main>
  )
}

export default Checkout
