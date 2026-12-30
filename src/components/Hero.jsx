import SmartImage from './SmartImage'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <span className="hero-label">MEALS MADE FOR YOUR DAY</span>
          <h1>
            Fresh meals.
            <br />
            Easy ordering.
          </h1>
          <p>
            Browse the MenuMate menu, add a favourite to your cart and prepare
            your delivery details in one clear checkout.
          </p>
          <div className="hero-actions">
            <a href="#menu" className="hero-button">
              Browse the menu
            </a>
            <a href="#about" className="hero-text-link">
              How MenuMate works
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <SmartImage
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=84"
              alt="A colourful freshly prepared meal"
              className="hero-image"
              loading="eager"
              width="1200"
              height="900"
              fetchPriority="high"
            />
          </div>
          <div className="hero-order-note">
            <span>01</span>
            <p>Choose a meal, add it to your cart and review your order.</p>
          </div>
        </div>
      </div>

      <div className="container hero-values" aria-label="MenuMate ordering benefits">
        <div>
          <span>Clear menu</span>
          <p>See meal names, descriptions and prices before ordering.</p>
        </div>
        <div>
          <span>Simple cart</span>
          <p>Adjust quantities and review your subtotal anytime.</p>
        </div>
        <div>
          <span>Delivery details</span>
          <p>Prepare your address and instructions for future delivery.</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
