import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="/" className="footer-logo">
              MenuMate<span>.</span>
            </a>
            <p>
              A clear restaurant menu and ordering experience for everyday meals.
            </p>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <a href="/">Home</a>
            <a href="#menu">Our Menu</a>
            <a href="#about">About MenuMate</a>
          </div>

          <div className="footer-links">
            <h3>Contact</h3>
            <p>Contact details are being updated.</p>
            <a href="#menu">Browse the menu</a>
          </div>

          <div className="footer-links">
            <h3>Delivery</h3>
            <p>Delivery fees are pending configuration.</p>
            <p>Restaurant submission and delivery tracking are not connected yet.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MenuMate. All rights reserved.</p>
          <span>Made for better meal choices.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
