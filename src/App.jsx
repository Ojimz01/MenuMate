
import { useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import MenuSection from './components/MenuSection'
import About from './components/About'
import Footer from './components/Footer'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import { savePendingOrder } from './services/orderService'
import './App.css'

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  function addToCart(item) {
    if (!item.available) return

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (cartItem) => cartItem.id === item.id
      )

      if (existingItem) {
        return currentItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      }

      return [...currentItems, { ...item, quantity: 1 }]
    })
  }

  function increaseQuantity(itemId) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  function decreaseQuantity(itemId) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    )
  }

  function removeFromCart(itemId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== itemId)
    )
  }

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  function openCheckout() {
    setIsCartOpen(false)
    setIsCheckoutOpen(true)
  }

  function submitOrderRequest(orderRequest) {
    return savePendingOrder(orderRequest)
  }

  if (isCheckoutOpen) {
    return (
      <Checkout
        items={cartItems}
        onBack={() => setIsCheckoutOpen(false)}
        onSubmitOrder={submitOrderRequest}
      />
    )
  }

  return (
    <div className="app">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />
      <Hero />

      <Categories
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <MenuSection
        activeCategory={activeCategory}
        onAddToCart={addToCart}
      />

      <About />
      <Footer />

      {isCartOpen && (
        <Cart
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeFromCart}
          onCheckout={openCheckout}
        />
      )}
    </div>
  )
}

export default App
