
import './About.css'

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container about-content">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900"
            alt="A welcoming restaurant dining space"
          />
        </div>

        <div className="about-text">
          <span className="section-label">A LITTLE ABOUT US</span>

          <h2>Good food brings people together.</h2>

          <p>
            At MenuMate, we believe every meal should be
            something to look forward to. From carefully
            selected ingredients to thoughtfully prepared
            dishes, we make every dining experience count.
          </p>

          <p>
            Whether you're stopping by for a quick meal or
            sharing a moment with friends, there's always
            something delicious waiting for you.
          </p>

          <a href="#menu" className="about-button">
            Discover our menu
          </a>
        </div>

      </div>
    </section>
  )
}

export default About
