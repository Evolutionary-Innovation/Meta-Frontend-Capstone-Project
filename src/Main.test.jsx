import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, test } from '@jest/globals'
import { MemoryRouter } from 'react-router-dom'
import Main from './Main.jsx'
import {
  initializeTimes,
  updateTimes,
} from './reducers/bookingAvailability.js'

describe('booking availability reducer', () => {
  test('initializeTimes returns the six required times in order', () => {
    expect(initializeTimes()).toEqual([
      '17:00',
      '18:00',
      '19:00',
      '20:00',
      '21:00',
      '22:00',
    ])
  })

  test('updateTimes returns the existing times for a date-change action', () => {
    const availableTimes = initializeTimes()

    expect(
      updateTimes(availableTimes, {
        type: 'DATE_CHANGED',
        date: '2027-01-15',
      }),
    ).toEqual(availableTimes)
  })

  test('updateTimes preserves state identity without mutating available times', () => {
    const availableTimes = Object.freeze(initializeTimes())

    const nextAvailableTimes = updateTimes(availableTimes, {
      type: 'DATE_CHANGED',
      date: '2027-01-15',
    })

    expect(nextAvailableTimes).toBe(availableTimes)
    expect(availableTimes).toEqual([
      '17:00',
      '18:00',
      '19:00',
      '20:00',
      '21:00',
      '22:00',
    ])
  })
})

describe('Main reservations route', () => {
  test('initializes availability and renders the booking form route', () => {
    render(
      <MemoryRouter initialEntries={['/reservations']}>
        <Main />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: 'Reserve a table' }),
    ).toBeDefined()
    expect(
      within(screen.getByLabelText('Time'))
        .getAllByRole('option')
        .map((option) => option.value),
    ).toEqual(['', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'])

    const date = screen.getByLabelText('Date')
    fireEvent.change(date, { target: { value: '2027-01-15' } })

    expect(date.value).toBe('2027-01-15')
    expect(
      within(screen.getByLabelText('Time'))
        .getAllByRole('option')
        .map((option) => option.value),
    ).toEqual(['', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'])
  })
})
