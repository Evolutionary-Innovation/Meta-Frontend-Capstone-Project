import { render, screen, within } from '@testing-library/react'
import { describe, expect, test } from '@jest/globals'
import CustomersSay from './CustomersSay.jsx'
import TestimonialCard from './TestimonialCard.jsx'
import testimonials from '../data/testimonials.js'

describe('CustomersSay', () => {
  test('renders one card for each testimonial', () => {
    render(<CustomersSay />)

    expect(screen.getAllByRole('article')).toHaveLength(testimonials.length)
    expect(screen.queryByRole('img', { name: 'Reviewer avatar placeholder' })).toBeNull()
  })

  test('displays testimonial details and accessible rating descriptions', () => {
    render(<CustomersSay />)

    const cards = screen.getAllByRole('article')
    testimonials.forEach((testimonial, index) => {
      const card = within(cards[index])
      const rating = card.getByRole('img', {
        name: `${testimonial.rating} out of 5 stars`,
      })

      expect(card.getByText(testimonial.name)).toBeDefined()
      expect(card.getByText(testimonial.handle)).toBeDefined()
      expect(card.getByText(testimonial.quote)).toBeDefined()
      expect(rating.textContent).toBe('★'.repeat(testimonial.rating))
    })
  })

  test('renders the rating value supplied through props', () => {
    render(
      <TestimonialCard
        testimonial={{
          id: 'three-star-review',
          name: 'Test Reviewer',
          handle: 'test',
          quote: 'A sample review.',
          rating: 3,
        }}
      />,
    )

    expect(screen.getByRole('img', { name: '3 out of 5 stars' }).textContent).toBe(
      '★★★',
    )
  })
})
