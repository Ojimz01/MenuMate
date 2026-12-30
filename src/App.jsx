
import { useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import MenuSection from './components/MenuSection'
import About from './components/About'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [activeCategory, setActiveCategory] = useState('All')

  return (
    <div className="app">
      <Navbar />
      <Hero />

      <Categories
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <MenuSection activeCategory={activeCategory} />

      <About />
      <Footer />
    </div>
  )
}

export default App
