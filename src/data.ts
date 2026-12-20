export const phone = '+94 71 530 0116'
export const phoneLink = 'tel:+94715300116'
export const email = 'roshanmadurangamanage@gmail.com'
export const directions = 'https://maps.app.goo.gl/tmw7H19E2vPq4DnE9?g_st=aw'
export const whatsApp = () => 'https://wa.me/94715300116'

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'menu', label: 'Our Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
]

export const menu = [
  { category: 'Fried Rice', items: ['Chicken Fried Rice', 'Egg Fried Rice', 'Vegetable Fried Rice', 'Seafood Fried Rice', 'Mixed Fried Rice'] },
  { category: 'Kottu', items: ['Chicken Kottu', 'Egg Kottu', 'Vegetable Kottu', 'Cheese Kottu', 'Seafood Kottu', 'Mixed Kottu', 'Chicken Cheese Kottu'] },
  { category: 'Noodles', items: ['Chicken Noodles', 'Egg Noodles', 'Vegetable Noodles', 'Seafood Noodles', 'Mixed Noodles'] },
  { category: 'Devilled Dishes', items: ['Devilled Chicken', 'Devilled Fish', 'Devilled Prawns', 'Devilled Cuttlefish', 'Devilled Sausages', 'Mixed Devilled'] },
  { category: 'Bites', items: ['Fried Chicken', 'Chicken Wings', 'Chicken Bites', 'Sausage Bites', 'Fried Cuttlefish', 'French Fries'] },
  { category: 'Short Eats', items: ['Samosas', 'Fish Rolls', 'Patties', 'Cutlets'] },
  { category: 'Beverages', items: ['Fresh Fruit Juices', 'Soft Drinks', 'Milkshakes', 'Tea', 'Coffee'] },
]

export const photos = [
  { id: 'entrance', alt: 'Glass entrance to TAKE IT Restaurant with a wooden open sign' },
  { id: 'interior', alt: 'Striped booths and timber tables under warm lighting in the teal dining room' },
  { id: 'sign', alt: 'Illuminated TAKE IT Restaurant sign framed by trees and string lights' },
  { id: 'pendants', alt: 'Three illuminated brass pendant lamps on a teal ceiling' },
  { id: 'booths', alt: 'View through the front door toward rows of striped booths' },
  { id: 'seating', alt: 'Restaurant seating beside a warm wood-paneled wall' },
  { id: 'dining', alt: 'Dining room with teal walls, timber tables and an illuminated display case' },
]

export const photoUrl = (id: string, small = false) =>
  import.meta.env.BASE_URL + 'images/' + id + (small ? '-small' : '') + '.webp'

const colomboHour = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Colombo',
  hour: 'numeric',
  hourCycle: 'h23',
})

export function isOpen(now = new Date()) {
  return Number(colomboHour.format(now)) >= 9
}