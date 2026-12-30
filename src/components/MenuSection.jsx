import { useEffect, useRef, useState } from 'react'
import { menuItems } from '../data/menuItems'
import SmartImage from './SmartImage'
import './MenuSection.css'

function MenuSection({
  activeCategory,
  searchQuery,
  onClearSearch,
  onAddToCart,
}) {
  const [addedItemId, setAddedItemId] = useState(null)
  const feedbackTimer = useRef(null)
  const normalizedQuery = searchQuery.trim().toLowerCase()

  useEffect(
    () => () => {
      if (feedbackTimer.current) {
        window.clearTimeout(feedbackTimer.current)
      }
    },
    []
  )

  const filteredItems = menuItems
    .filter((item) => {
      const categoryMatches =
        activeCategory === 'All' || item.category === activeCategory
      const searchMatches =
        !normalizedQuery ||
        `${item.name} ${item.description} ${item.category}`
          .toLowerCase()
          .includes(normalizedQuery)
      return categoryMatches && searchMatches
    })
    .sort((firstItem, secondItem) => {
      if (firstItem.featured === secondItem.featured) return 0
      return firstItem.featured ? -1 : 1
    })

  function handleAdd(item) {
    onAddToCart(item)
    setAddedItemId(item.id)
    if (feedbackTimer.current) {
      window.clearTimeout(feedbackTimer.current)
    }
    feedbackTimer.current = window.setTimeout(
      () => setAddedItemId(null),
      1400
    )
  }

  return (
    <section className="menu-section">
      <div className="container">
        <div className="menu-heading">
          <span className="section-label">MADE WITH CARE</span>

          <h2>
            {normalizedQuery
              ? 'Search results'
              : activeCategory === 'All'
                ? 'Our favourites'
                : activeCategory}
          </h2>

          <p>
            {normalizedQuery
              ? `Meals matching “${searchQuery.trim()}”`
              : 'Good ingredients. Beautiful flavours. Made fresh.'}
          </p>
        </div>

        <p className="menu-result-count" aria-live="polite">
          {filteredItems.length} meal
          {filteredItems.length === 1 ? '' : 's'} found
        </p>

        <div className="menu-grid">
          {filteredItems.map((item) => (
            <article className="menu-card" key={item.id}>
              <div className="menu-card-image">
                <SmartImage
                  src={item.image}
                  alt={item.name}
                  width="900"
                  height="680"
                  loading="lazy"
                />

                {!item.available && (
                  <span className="unavailable-label">
                    Currently unavailable
                  </span>
                )}
                {item.featured && (
                  <span className="featured-label">Featured</span>
                )}
              </div>

              <div className="menu-card-content">
                <span className="menu-category">
                  {item.category}
                </span>

                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div className="menu-card-bottom">
                  <strong>
                    ₦{item.price.toLocaleString('en-NG')}
                  </strong>

                  <button
                    type="button"
                    disabled={!item.available}
                    onClick={() => handleAdd(item)}
                    aria-label={`Add ${item.name} to order`}
                  >
                    {item.available
                      ? addedItemId === item.id
                        ? 'Added to cart'
                        : 'Add to order'
                      : 'Unavailable'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="menu-empty">
            <h3>No meals found</h3>
            <p>Try a different search or browse another category.</p>
            {normalizedQuery && (
              <button type="button" onClick={onClearSearch}>
                Clear search
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default MenuSection
