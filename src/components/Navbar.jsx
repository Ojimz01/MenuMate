import { useState } from 'react'
import './Navbar.css'

function Navbar({ cartCount, onCartClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="container navbar-content">
        <a href="/" className="navbar-logo" onClick={closeMenu}>
          MenuMate<span>.</span>
        </a>

        <button
          type="button"
          className="navbar-mobile-toggle"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="navbar-links"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="navbar-links"
          className={`navbar-links ${isMenuOpen ? 'open' : ''}`}
          aria-label="Primary navigation"
        >
          <a href="/" className="active" onClick={closeMenu}>Home</a>
          <a href="#menu" onClick={closeMenu}>Our Menu</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <button
          className="cart-button"
          type="button"
          onClick={onCartClick}
          aria-label={`Open cart with ${cartCount} items`}
        >
          <span>Cart</span>
          <span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  )
}

export default Navbar
