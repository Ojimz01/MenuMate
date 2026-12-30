
import './Navbar.css'

function Navbar() {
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

        <button className="cart-button" type="button">
          <span>Cart</span>
          <span className="cart-count">0</span>
        </button>

      </div>
    </header>
  )
}

export default Navbar
