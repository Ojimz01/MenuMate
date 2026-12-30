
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
              Good food, thoughtfully prepared.
              Made for moments worth sharing.
            </p>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <a href="/">Home</a>
            <a href="#menu">Our Menu</a>
            <a href="#about">About Us</a>
          </div>

          <div className="footer-links">
            <h3>Get in touch</h3>
            <a href="mailto:hello@menumate.com">
              hello@menumate.com
            </a>
            <a href="tel:+2348000000000">
              +234 800 000 0000
            </a>
          </div>

          <div className="footer-links">
            <h3>Opening hours</h3>
            <p>Monday – Saturday</p>
            <p>9:00 AM – 9:00 PM</p>
            <p>Sunday: 12:00 PM – 8:00 PM</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MenuMate. All rights reserved.</p>
          <span>Made with care.</span>
        </div>

      </div>
    </footer>
  )
}

export default Footer
