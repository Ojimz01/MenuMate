import { useEffect, useRef } from 'react'
import SmartImage from './SmartImage'
import './Cart.css'

function formatPrice(price) {
  return `NGN ${price.toLocaleString('en-NG')}`
}

function Cart({
  items,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) {
  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const previousActiveElement = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') onCloseRef.current()

      if (event.key === 'Tab' && panelRef.current) {
        const focusableElements = panelRef.current.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (!firstElement || !lastElement) return

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault()
          lastElement.focus()
        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault()
          firstElement.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previousActiveElement instanceof HTMLElement) {
        previousActiveElement.focus()
      }
    }
  }, [])

  return (
    <div className="cart-backdrop" onClick={onClose}>
      <aside
        ref={panelRef}
        className="cart-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="cart-header">
          <div>
            <span className="section-label">YOUR ORDER</span>
            <h2 id="cart-title">Your cart</h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="cart-close"
            onClick={onClose}
            aria-label="Close cart"
          >
            &times;
          </button>
        </header>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 7h16l-1.2 12H5.2L4 7Zm4 0a4 4 0 0 1 8 0" />
              </svg>
            </span>
            <h3>Your cart is empty</h3>
            <p>Add a meal from our menu to start your order.</p>
            <button type="button" onClick={onClose}>
              Explore the menu
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    width="92"
                    height="92"
                    loading="lazy"
                  />

                  <div className="cart-item-details">
                    <div className="cart-item-heading">
                      <div>
                        <span>{item.category}</span>
                        <h3>{item.name}</h3>
                      </div>
                      <strong>
                        {formatPrice(item.price * item.quantity)}
                      </strong>
                    </div>

                    <p>{formatPrice(item.price)} each</p>

                    <div className="cart-item-actions">
                      <div className="quantity-controls">
                        <button
                          type="button"
                          onClick={() => onDecrease(item.id)}
                          disabled={item.quantity === 1}
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          &minus;
                        </button>
                        <span aria-label={`${item.quantity} in cart`}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onIncrease(item.id)}
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="remove-button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <footer className="cart-footer">
              <div className="cart-subtotal">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p>Delivery fee will be confirmed by the restaurant before dispatch.</p>
              <button
                type="button"
                className="checkout-button"
                onClick={onCheckout}
              >
                Proceed to checkout
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}

export default Cart
