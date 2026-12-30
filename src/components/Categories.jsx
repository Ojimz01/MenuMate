import './Categories.css'

const categories = [
  'All',
  'Nigerian',
  'Rice',
  'Swallow',
  'Grills',
  'Fast Food',
  'Drinks',
  'Desserts',
  'Main Meals',
]

function Categories({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}) {
  return (
    <section className="categories-section" id="menu">
      <div className="container">
        <div className="categories-heading">
          <div>
            <span className="section-label">EXPLORE OUR MENU</span>
            <h2>Find your favourite</h2>
          </div>
          <p>Browse by category or search for a meal.</p>
        </div>

        <div className="menu-search">
          <label htmlFor="menu-search">Search the menu</label>
          <div className="menu-search-control">
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Try chicken, pasta or pancakes"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear menu search"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="categories-list" aria-label="Menu categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category
                  ? 'category-button active'
                  : 'category-button'
              }
              aria-pressed={activeCategory === category}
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
