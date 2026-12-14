import { render, screen, within } from '@testing-library/react'
import { describe, expect, test } from '@jest/globals'
import App from './App.jsx'

describe('application semantics and navigation', () => {
  test('exposes named landmarks, sections, and accessible navigation links', () => {
    render(<App />)

    expect(screen.getByRole('banner')).toBeDefined()
    expect(screen.getByRole('main')).toBeDefined()
    expect(screen.getByRole('contentinfo')).toBeDefined()

    const mainNavigation = screen.getByRole('navigation', {
      name: 'Main navigation',
    })
    const footerNavigation = screen.getByRole('navigation', {
      name: 'Footer navigation',
    })

    expect(
      within(mainNavigation).getByRole('link', { name: 'Home' }),
    ).toBeDefined()
    expect(
      within(footerNavigation).getByRole('link', { name: 'Home' }),
    ).toBeDefined()
    expect(screen.getByRole('region', { name: 'This week’s specials!' })).toBeDefined()
    expect(screen.getByRole('region', { name: 'Testimonials' })).toBeDefined()
    expect(screen.getByRole('region', { name: 'Contact' })).toBeDefined()
    expect(
      screen.getByRole('region', { name: 'Social Media Links' }),
    ).toBeDefined()
    expect(screen.getAllByRole('article')).toHaveLength(7)
  })

  test('gives every content image meaningful alternative text', () => {
    render(<App />)

    const images = [...document.querySelectorAll('img')]

    expect(images.length).toBeGreaterThan(0)
    expect(images.every((image) => image.alt.trim().length > 0)).toBe(true)
  })
})
