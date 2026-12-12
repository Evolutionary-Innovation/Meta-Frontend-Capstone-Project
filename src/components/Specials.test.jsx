import { render, screen, within } from '@testing-library/react'
import { describe, expect, test } from '@jest/globals'
import { MemoryRouter } from 'react-router-dom'
import Specials from './Specials.jsx'
import specials from '../data/specials.js'

function renderSpecials() {
  return render(
    <MemoryRouter>
      <Specials />
    </MemoryRouter>,
  )
}

describe('Specials', () => {
  test('renders one card for each special', () => {
    renderSpecials()

    expect(screen.getAllByRole('article')).toHaveLength(specials.length)
  })

  test('displays each dish name, description, price, and image', () => {
    renderSpecials()

    const cards = screen.getAllByRole('article')
    specials.forEach((special, index) => {
      const card = within(cards[index])

      expect(
        card.getByRole('heading', { name: special.name }),
      ).toBeDefined()
      expect(card.getByText(special.description)).toBeDefined()
      expect(card.getByText(special.price)).toBeDefined()
      expect(
        card.getByRole('img', { name: special.imageAlt }).getAttribute('src'),
      ).toBe(special.image)
    })
  })

  test('links every card to online ordering', () => {
    renderSpecials()

    const cards = screen.getAllByRole('article')
    cards.forEach((article) => {
      expect(
        within(article)
          .getByRole('link', { name: 'Order a delivery' })
          .getAttribute('href'),
      ).toBe('/order-online')
    })
  })
})
