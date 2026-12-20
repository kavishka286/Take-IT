import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Coffee, Flame, Search, Soup, Utensils, Wheat } from 'lucide-react'
import { menu, photoUrl } from './data'

const categoryIcons = [Soup, Utensils, Soup, Flame, Utensils, Wheat, Coffee]

const featuredDishes = [
  { image: 'food-rice', name: 'Chicken Fried Rice', alt: 'Chicken fried rice with vegetables and a wedge of lime' },
  { image: 'food-kottu', name: 'Chicken Kottu', alt: 'Chopped kottu roti tossed with chicken and vegetables' },
  { image: 'food-devilled', name: 'Devilled Chicken', alt: 'Devilled chicken with red onions and bell peppers' },
]

export default function FoodMenu() {
  const [category, setCategory] = useState('Fried Rice')
  const [query, setQuery] = useState('')
  const reducedMotion = useReducedMotion()
  const search = query.trim().toLowerCase()
  const matching = menu.flatMap((group, index) =>
    (category === 'All' || category === group.category ? group.items : [])
      .filter(item => item.toLowerCase().includes(search))
      .map(item => ({ item, category: group.category, Icon: categoryIcons[index] ?? Utensils })),
  )

  return <section className="section food-menu" id="menu">
    <div className="shell">
      <div className="menu-heading">
        <div><p className="eyebrow ruled">Our menu</p><h2>Find your <em>favorite.</em></h2>
          <p>Browse our dishes and contact the restaurant for today’s availability and prices.</p>
        </div>
      </div>
      <div className="featured-dishes">
        {featuredDishes.map(dish => <figure className="featured-dish" key={dish.image}>
          <img src={photoUrl(dish.image)} alt={dish.alt} loading="lazy" width="900" height="600" />
          <figcaption>{dish.name}</figcaption>
        </figure>)}
      </div>
      <p className="photo-note">Illustrative food images</p>
      <div className="menu-tools">
        <div className="filters" role="group" aria-label="Filter by menu category">
          {['All', ...menu.map(group => group.category)].map(label => <button key={label} type="button" aria-pressed={category === label} onClick={() => setCategory(label)}>{label}</button>)}
        </div>
        <label className="search"><Search size={18} /><input type="search" aria-label="Search dishes" placeholder="Search dishes" value={query} onChange={event => setQuery(event.target.value)} /></label>
      </div>
      <div className="menu-grid">
        {matching.map(({ item, category: group, Icon }) => <motion.article key={item}
          initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .2 }} className="dish">
          <span className="dish-icon"><Icon size={23} /></span>
          <div className="dish-name"><p>{group}</p><h3>{item}</h3></div>
        </motion.article>)}
      </div>
      {matching.length === 0 && <p role="status" className="empty">No dishes match your search in this category.</p>}
    </div>
  </section>
}