import { render, screen, within } from '@testing-library/react'
import { describe, expect, test } from '@jest/globals'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import Nav from './Nav.jsx'

describe('application semantics and navigation', () => {
  test('exposes named landmarks, sections, and accessible navigation links', () => {
    render(<App />)

    expect(screen.getByRole('banner')).toBeDefined()
    expect(screen.getByRole('main')).toBeDefined()
    expect(screen.getByRole('contentinfo')).toBeDefined()
    expect(screen.getByRole('main').id).toBe('main-content')
    expect(screen.getByText('Social profiles coming soon.')).toBeDefined()
    expect(screen.queryByRole('link', { name: 'Social media link' })).toBeNull()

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
    expect(
      within(footerNavigation).getByRole('heading', { name: 'Quick Links' }),
    ).toBeDefined()
    const skipLink = screen.getByRole('link', {
      name: 'Skip to main content',
    })
    expect(skipLink.getAttribute('href')).toBe('#main-content')
    expect(screen.getByRole('main').getAttribute('tabindex')).toBe('-1')
    expect(screen.getByRole('region', { name: 'This week’s specials!' })).toBeDefined()
    expect(screen.getByRole('region', { name: 'Testimonials' })).toBeDefined()
    expect(screen.getByRole('region', { name: 'Contact' })).toBeDefined()
    expect(
      screen.getByRole('region', { name: 'Social Media Links' }),
    ).toBeDefined()
    expect(screen.getAllByRole('article')).toHaveLength(7)
  })

  test('marks the active main navigation link visually and semantically', () => {
    render(
      <MemoryRouter initialEntries={['/reservations']}>
        <Nav />
      </MemoryRouter>,
    )

    const activeLink = screen.getByRole('link', { name: 'Reservations' })
    const inactiveLink = screen.getByRole('link', { name: 'Home' })

    expect(activeLink.getAttribute('aria-current')).toBe('page')
    expect(activeLink.classList.contains('nav-link--active')).toBe(true)
    expect(inactiveLink.getAttribute('aria-current')).toBeNull()
    expect(inactiveLink.classList.contains('nav-link--active')).toBe(false)
  })

  test('gives every content image meaningful alternative text', () => {
    render(<App />)

    const images = [...document.querySelectorAll('img')]

    expect(images.length).toBeGreaterThan(0)
    expect(images.every((image) => image.alt.trim().length > 0)).toBe(true)
  })

  test('shows the supplied restaurant description in the About section', () => {
    render(<App />)

    expect(
      screen.getByText(
        'Little Lemon is a charming neighbourhood bistro that serves simple food and classic cocktails in a lively, but casual environment. The restaurant features a locally sourced menu with daily specials.',
      ),
    ).toBeDefined()
  })
})
