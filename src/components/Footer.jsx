import { siteConfig } from '../config/site'
import './Footer.css'

function Footer() {
  const hasContact = siteConfig.phone || siteConfig.email || siteConfig.address

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="/" className="footer-logo">
              MenuMate<span>.</span>
            </a>
            <p>
              A neighbourhood kitchen menu you can browse with ease. Pick your favourites, build your cart, and get ready for delivery.
            </p>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <a href="#menu">Our Menu</a>
            <a href="#about">About MenuMate</a>
            <a href="#menu">Place an order</a>
          </div>

          <div className="footer-links">
            <h3>Contact</h3>
            {hasContact ? (
              <>
                {siteConfig.address && <p>{siteConfig.address}{siteConfig.city ? `, ${siteConfig.city}` : ''}</p>}
                {siteConfig.phone && <a href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}>{siteConfig.phone}</a>}
                {siteConfig.email && <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
                {siteConfig.openingHours && <p>{siteConfig.openingHours}</p>}
              </>
            ) : (
              <>
                <p>Contact details will appear here once the restaurant adds them.</p>
                <a href="#menu">Browse the menu</a>
              </>
            )}
          </div>

          <div className="footer-links">
            <h3>Delivery</h3>
            <p>{siteConfig.delivery.note}</p>
            <p className="footer-note">
              {siteConfig.orderSubmission.enabled
                ? 'Orders placed on this website are sent directly to the restaurant.'
                : 'Online order submission is not connected yet. Please confirm your order with the restaurant.'}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>? {new Date().getFullYear()} MenuMate. All rights reserved.</p>
          <span>Made for good meals.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
