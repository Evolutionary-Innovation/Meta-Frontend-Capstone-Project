import greekSaladImage from '../assets/little-lemon/greek-salad.webp'
import bruschettaImage from '../assets/little-lemon/bruschetta.webp'
import lemonDessertImage from '../assets/little-lemon/lemon-dessert.webp'

const specials = [
  {
    id: 'greek-salad',
    name: 'Greek salad',
    description:
      'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    price: '$12.99',
    image: greekSaladImage,
    imageAlt: 'Greek salad with tomatoes, cucumber, olives, and feta',
  },
  {
    id: 'bruschetta',
    name: 'Bruschetta',
    description:
      'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
    price: '$5.89',
    image: bruschettaImage,
    imageAlt: 'Bruschetta topped with tomatoes and herbs',
  },
  {
    id: 'lemon-dessert',
    name: 'Lemon Dessert',
    description:
      'This comes straight from grandma’s recipe book, every last ingredient has been sourced and is as authentic as can be imagined.',
    price: '$5.00',
    image: lemonDessertImage,
    imageAlt: 'Slice of lemon dessert with fresh lemons',
  },
]

export default specials
