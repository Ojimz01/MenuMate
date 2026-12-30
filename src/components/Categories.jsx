
import './Categories.css'

const categories = [
  'All',
  'Breakfast',
  'Starters',
  'Main Meals',
  'Sides',
  'Desserts',
  'Drinks'
]

function Categories({ activeCategory, onCategoryChange }) {
  return (
    <section className="categories-section" id="menu">
      <div className="container">

        <div className="categories-heading">
          <div>
            <span className="section-label">
              EXPLORE OUR MENU
            </span>
            <h2>Find your favourite</h2>
          </div>

          <p>Something delicious for every craving.</p>
        </div>

        <div className="categories-list">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category
                  ? 'category-button active'
                  : 'category-button'
              }
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Categories
