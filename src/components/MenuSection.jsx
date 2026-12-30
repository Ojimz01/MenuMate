import './MenuSection.css'

const menuItems = [
  {
    id: 1,
    name: 'Grilled Chicken Rice',
    description: 'Seasoned grilled chicken served with fragrant rice.',
    price: 8500,
    category: 'Main Meals',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    available: true,
  },
  {
    id: 2,
    name: 'Creamy Alfredo Pasta',
    description: 'Rich creamy pasta with herbs and parmesan.',
    price: 7000,
    category: 'Main Meals',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800',
    available: true,
  },
  {
    id: 3,
    name: 'Classic Pancakes',
    description: 'Fluffy pancakes served with fresh toppings.',
    price: 4500,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800',
    available: true,
  },
  {
    id: 4,
    name: 'Chocolate Cake',
    description: 'A soft chocolate cake for a sweet finish.',
    price: 4000,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800',
    available: false,
  },
]

function MenuSection({ activeCategory, onAddToCart }) {
  const filteredItems =
    activeCategory === 'All'
      ? menuItems
      : menuItems.filter(
          (item) => item.category === activeCategory
        )

  return (
    <section className="menu-section">
      <div className="container">
        <div className="menu-heading">
          <span className="section-label">MADE WITH CARE</span>

          <h2>
            {activeCategory === 'All'
              ? 'Our favourites'
              : activeCategory}
          </h2>

          <p>Good ingredients. Beautiful flavours. Made fresh.</p>
        </div>

        <div className="menu-grid">
          {filteredItems.map((item) => (
            <article className="menu-card" key={item.id}>
              <div className="menu-card-image">
                <img src={item.image} alt={item.name} />

                {!item.available && (
                  <span className="unavailable-label">
                    Currently unavailable
                  </span>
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
                    onClick={() => onAddToCart(item)}
                  >
                    {item.available ? 'Add to order' : 'Unavailable'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p>No meals are available in this category yet.</p>
        )}
      </div>
    </section>
  )
}

export default MenuSection