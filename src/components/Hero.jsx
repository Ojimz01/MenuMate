import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">

        <div className="hero-text">
          <span className="hero-label">
            WELCOME TO MENUMATE
          </span>

          <h1>
            Good food.
            <br />
            Good mood.
          </h1>

          <p>
            Discover delicious meals made with care.
            Fresh flavours, great food, and a dining
            experience worth coming back for.
          </p>

          <a href="#menu" className="hero-button">
            Explore Menu
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="A freshly prepared meal"
          />
        </div>

      </div>
    </section>
  )
}

export default Hero

