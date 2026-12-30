
import './Navbar.css'

function Navbar({ cartCount, onCartClick }) {
  return (
    <header className="navbar">
      <div className="container navbar-content">

        <a href="/" className="navbar-logo">
          MenuMate<span>.</span>
        </a>

        <nav className="navbar-links">
          <a href="/" className="active">Home</a>
          <a href="#menu">Our Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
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
