import { useEffect } from 'react'
import './Cart.css'

function formatPrice(price) {
  return `₦${price.toLocaleString('en-NG')}`
}

function Cart({
  items,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) {
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="cart-backdrop" onClick={onClose}>
      <aside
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
            type="button"
            className="cart-close"
            onClick={onClose}
            aria-label="Close cart"
          >
            ×
          </button>
        </header>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty-icon">0</span>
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
                  <img src={item.image} alt="" />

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
                          −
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
              <p>Delivery fee is pending configuration.</p>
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
