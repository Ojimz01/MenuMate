import { useState } from 'react'
import { createOrderRequest, submitOrder, isOrderSubmissionEnabled, saveOrderDraft } from '../services/orderService'
import { getDeliveryFee, siteConfig } from '../config/site'
import './Checkout.css'

function formatPrice(price) {
  return `NGN ${price.toLocaleString('en-NG')}`
}

const initialForm = {
  fullName: '',
  phone: '',
  address: '',
  city: '',
  instructions: '',
}

function Checkout({ items, onBack, onOrderSuccess }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submittedOrder, setSubmittedOrder] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )
  const delivery = getDeliveryFee(subtotal)
  const canSubmit = isOrderSubmissionEnabled()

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
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      nextErrors.phone = 'Enter a valid phone number (10 to 15 digits).'
    }
    if (form.address.trim().length < 8) {
      nextErrors.address = 'Enter your delivery address, including street details.'
    }
    if (form.city.trim().length < 2) {
      nextErrors.city = 'Enter your city or area.'
    }
    if (form.instructions.trim().length > 300) {
      nextErrors.instructions = 'Delivery instructions should be under 300 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitError('')

    if (items.length === 0) {
      setSubmitError('Your cart is empty. Add a meal before checkout.')
      return
    }
    if (!validate()) return

    if (!canSubmit) {
      // Save a local draft so the customer doesn't lose their details, but be honest.
      const draft = createOrderRequest({
        customer: {
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          instructions: form.instructions.trim(),
        },
        items,
        subtotal,
        deliveryFee: delivery.amount,
      })
      try {
        saveOrderDraft({ ...draft, status: 'draft_not_submitted' })
      } catch {
        // ignore storage errors; we still show the honest message below
      }
      setSubmitError(
        'Online ordering is not connected yet, so this order was not sent to the restaurant. Please call or message the restaurant to place your order.'
      )
      return
    }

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
      deliveryFee: delivery.amount,
    })

    setIsSubmitting(true)
    try {
      const savedOrder = await submitOrder(orderRequest)
      setSubmittedOrder(savedOrder)
      onOrderSuccess()
    } catch (error) {
      // Save draft locally so details aren't lost, but report the failure honestly.
      try {
        saveOrderDraft({ ...orderRequest, status: 'submit_failed' })
      } catch {
        /* ignore */
      }
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Could not submit this order. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submittedOrder) {
    return (
      <main id="main-content" className="checkout-page">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="checkout-confirmation container">
          <span className="section-label">ORDER RECEIVED</span>
          <h1>Thank you, {submittedOrder.customer.fullName}.</h1>
          <p>
            Your order was sent to the restaurant. Your reference is{' '}
            <strong>{submittedOrder.id}</strong>.
          </p>
          <div className="checkout-confirmation-details">
            <p><strong>Phone:</strong> {submittedOrder.customer.phone}</p>
            <p><strong>Deliver to:</strong> {submittedOrder.customer.address}, {submittedOrder.customer.city}</p>
            <p><strong>Total:</strong> {submittedOrder.finalTotal !== null ? formatPrice(submittedOrder.finalTotal) : formatPrice(submittedOrder.subtotal)}</p>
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
            ? Back to MenuMate
          </button>
          <a href="/" className="checkout-logo" onClick={(e) => { e.preventDefault(); onBack(); }}>
            MenuMate<span>.</span>
          </a>
          <span>Delivery details</span>
        </div>
      </header>

      <div className="container checkout-layout">
        <section className="checkout-form-section">
          <span className="section-label">DELIVERY DETAILS</span>
          <h1>Where should we bring your meal?</h1>
          <p className="checkout-intro">
            Enter your delivery details below. We&apos;ll confirm the order total including delivery before it goes out.
          </p>

          {!canSubmit && (
            <div className="checkout-notice checkout-notice-warning" role="status">
              <strong>Online ordering is not connected yet.</strong>
              <p>
                You can review your order here, but it cannot be sent to the restaurant from this website yet.
                {siteConfig.phone ? ` To order now, please call ${siteConfig.phone}.` : ' Please contact the restaurant directly to place your order.'}
              </p>
            </div>
          )}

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
                  required
                />
                {errors.fullName && (
                  <span id="fullName-error" className="field-error" role="alert">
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
                  inputMode="tel"
                  placeholder="e.g. 0801 234 5678"
                  value={form.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  required
                />
                {errors.phone && (
                  <span id="phone-error" className="field-error" role="alert">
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
                  placeholder="House number, street name"
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'address-error' : undefined}
                  required
                />
                {errors.address && (
                  <span id="address-error" className="field-error" role="alert">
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
                  required
                />
                {errors.city && (
                  <span id="city-error" className="field-error" role="alert">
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
                  placeholder="Gate code, landmark, or a note for the rider"
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.instructions)}
                  aria-describedby={errors.instructions ? 'instructions-error' : undefined}
                />
                {errors.instructions && (
                  <span id="instructions-error" className="field-error" role="alert">
                    {errors.instructions}
                  </span>
                )}
              </div>

              {submitError && (
                <div className="checkout-submit-error" role="alert">
                  {submitError}
                </div>
              )}

              <button type="submit" className="submit-order-button" disabled={isSubmitting}>
                {isSubmitting ? 'Placing order...' : canSubmit ? 'Place order' : 'Check order details'}
              </button>
              <p className="checkout-payment-note">
                {canSubmit
                  ? 'Payment is collected by the restaurant on confirmation. You will not be charged on this page.'
                  : 'No payment is collected on this page. Online order submission is not connected yet.'}
              </p>
            </form>
          )}
        </section>

        <aside className="checkout-summary">
          <div className="checkout-summary-heading">
            <span className="section-label">ORDER SUMMARY</span>
            <h2>Your order</h2>
          </div>

          {items.length === 0 ? (
            <p className="checkout-summary-empty">No items in your cart yet.</p>
          ) : (
            items.map((item) => (
              <article className="checkout-summary-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>
                    {formatPrice(item.price)} ? {item.quantity}
                  </p>
                </div>
                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </article>
            ))
          )}

          <div className="checkout-totals">
            <div>
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <div>
              <span>Delivery fee</span>
              <strong>
                {delivery.status === 'configured'
                  ? delivery.amount === 0
                    ? 'Free'
                    : formatPrice(delivery.amount)
                  : 'To be confirmed'}
              </strong>
            </div>
            <div className="checkout-final-total">
              <span>Total</span>
              <strong>
                {delivery.status === 'configured'
                  ? formatPrice(subtotal + delivery.amount)
                  : `${formatPrice(subtotal)} + delivery`}
              </strong>
            </div>
          </div>

          <p className="checkout-total-note">
            {delivery.status === 'configured'
              ? 'Delivery fee is calculated based on the current delivery settings.'
              : 'The delivery fee will be confirmed by the restaurant before your order goes out.'}
          </p>
        </aside>
      </div>
    </main>
  )
}

export default Checkout
