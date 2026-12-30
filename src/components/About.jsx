import SmartImage from './SmartImage'
import './About.css'

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container about-content">
        <div className="about-image">
          <SmartImage
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1100&q=82"
            alt="A chef preparing fresh food in a kitchen"
            width="1100"
            height="820"
            loading="lazy"
          />
        </div>

        <div className="about-text">
          <span className="section-label">ABOUT MENUMATE</span>
          <h2>A simpler way to choose a meal.</h2>
          <p>
            MenuMate brings the restaurant menu, cart and delivery details into
            one clear ordering experience. Browse, compare and build your order
            without losing your place.
          </p>
          <p>
            The checkout is designed to prepare delivery information for future
            restaurant submission and verified payment integration.
          </p>
          <a href="#menu" className="about-button">
            Explore the menu
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
