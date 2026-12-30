import { useEffect, useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import MenuSection from './components/MenuSection'
import About from './components/About'
import Footer from './components/Footer'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import { savePendingOrder } from './services/orderService'
import { menuItems } from './data/menuItems'
import './App.css'

const CART_STORAGE_KEY = 'menumate_cart'

function loadCartState() {
  try {
    const storedValue = window.localStorage.getItem(CART_STORAGE_KEY)
    if (!storedValue) return { items: [], error: '' }

    const storedItems = JSON.parse(storedValue)
    if (!Array.isArray(storedItems)) {
      throw new Error('Saved cart data is invalid.')
    }

    const items = storedItems.flatMap((storedItem) => {
      const menuItem = menuItems.find(
        (item) => item.id === storedItem?.id
      )
      const quantity = Number(storedItem?.quantity)

      if (
        !menuItem ||
        !menuItem.available ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 99
      ) {
        return []
      }

      return [{ ...menuItem, quantity }]
    })

    return { items, error: '' }
  } catch (error) {
    console.error('Could not load the saved cart.', error)
    return {
      items: [],
      error: 'Your saved cart could not be restored. You can add meals again.',
    }
  }
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [cartState, setCartState] = useState(loadCartState)
  const [storageWarning, setStorageWarning] = useState(cartState.error)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(
    () => window.location.hash === '#checkout'
  )

  const cartItems = cartState.items

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cartItems)
      )
    } catch (error) {
      console.error('Could not save the cart.', error)
      queueMicrotask(() =>
        setStorageWarning(
          'Your cart changes could not be saved on this device.'
        )
      )
    }
  }, [cartItems])

  useEffect(() => {
    function handleHashChange() {
      setIsCheckoutOpen(window.location.hash === '#checkout')
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  function addToCart(item) {
    if (!item.available) return

    setCartState((currentState) => {
      const currentItems = currentState.items
      const existingItem = currentItems.find(
        (cartItem) => cartItem.id === item.id
      )

      if (existingItem) {
        const items = currentItems.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: Math.min(cartItem.quantity + 1, 99),
              }
            : cartItem
        )
        return { ...currentState, items }
      }

      return {
        ...currentState,
        items: [...currentItems, { ...item, quantity: 1 }],
      }
    })
  }

  function increaseQuantity(itemId) {
    setCartState((currentState) => ({
      ...currentState,
      items: currentState.items.map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.min(item.quantity + 1, 99) }
          : item
      ),
    }))
  }

  function decreaseQuantity(itemId) {
    setCartState((currentState) => ({
      ...currentState,
      items: currentState.items.map((item) =>
        item.id === itemId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ),
    }))
  }

  function removeFromCart(itemId) {
    setCartState((currentState) => ({
      ...currentState,
      items: currentState.items.filter((item) => item.id !== itemId),
    }))
  }

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  function openCheckout() {
    setIsCartOpen(false)
    window.location.hash = 'checkout'
    setIsCheckoutOpen(true)
  }

  function closeCheckout() {
    window.location.hash = ''
    setIsCheckoutOpen(false)
  }

  function submitOrderRequest(orderRequest) {
    return savePendingOrder(orderRequest)
  }

  if (isCheckoutOpen) {
    return (
      <Checkout
        items={cartItems}
        onBack={closeCheckout}
        onSubmitOrder={submitOrderRequest}
      />
    )
  }

  return (
    <div className="app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main id="main-content">
        <Hero />

        <Categories
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <MenuSection
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onAddToCart={addToCart}
        />

        <About />
      </main>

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

      {storageWarning && (
        <div className="storage-warning" role="alert">
          {storageWarning}
        </div>
      )}
    </div>
  )
}

export default App
