import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, jest, test } from '@jest/globals'
import { MemoryRouter } from 'react-router-dom'
import Main from './Main.jsx'
import {
  initializeTimes,
  updateTimes,
} from './reducers/bookingAvailability.js'

let originalFetchAPI
let originalSubmitAPI

beforeEach(() => {
  originalFetchAPI = globalThis.fetchAPI
  originalSubmitAPI = globalThis.submitAPI
})

afterEach(() => {
  jest.useRealTimers()
  restoreGlobal('fetchAPI', originalFetchAPI)
  restoreGlobal('submitAPI', originalSubmitAPI)
})

function restoreGlobal(name, originalValue) {
  if (originalValue === undefined) {
    delete globalThis[name]
  } else {
    globalThis[name] = originalValue
  }
}

function renderReservations() {
  return render(
    <MemoryRouter initialEntries={['/reservations']}>
      <Main />
    </MemoryRouter>,
  )
}

function fillValidReservation() {
  const date = screen.getByLabelText('Date')
  const time = screen.getByLabelText('Time')
  const guests = screen.getByLabelText('Number of guests')

  fireEvent.change(date, { target: { value: '2027-01-15' } })
  fireEvent.change(time, { target: { value: '19:00' } })
  fireEvent.change(guests, { target: { value: '4' } })

  return { date, time, guests }
}

describe('booking availability reducer', () => {
  test('initializeTimes uses today and returns the API availability', () => {
    const today = new Date(2027, 0, 15, 12)
    const expectedTimes = ['17:00', '18:30', '20:00']
    const fetchMock = jest.fn(() => expectedTimes)
    jest.useFakeTimers()
    jest.setSystemTime(today)
    globalThis.fetchAPI = fetchMock

    expect(initializeTimes()).toEqual(expectedTimes)
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(today)
  })

  test('updateTimes fetches date-dependent availability using a local date', () => {
    const availabilityByDay = {
      15: ['17:00', '18:30'],
      16: ['19:00', '21:30'],
    }
    const fetchMock = jest.fn((date) => availabilityByDay[date.getDate()])
    globalThis.fetchAPI = fetchMock

    expect(
      updateTimes(['17:00'], {
        type: 'DATE_CHANGED',
        date: '2027-01-15',
      }),
    ).toEqual(availabilityByDay[15])
    expect(fetchMock).toHaveBeenLastCalledWith(new Date(2027, 0, 15))

    expect(
      updateTimes(['17:00'], {
        type: 'DATE_CHANGED',
        date: '2027-01-16',
      }),
    ).toEqual(availabilityByDay[16])
    expect(fetchMock).toHaveBeenLastCalledWith(new Date(2027, 0, 16))
  })

  test('updateTimes does not mutate the previous availability state', () => {
    const availableTimes = Object.freeze(['17:00', '18:00'])
    const fetchedTimes = ['19:00']
    globalThis.fetchAPI = jest.fn(() => fetchedTimes)

    const nextAvailableTimes = updateTimes(availableTimes, {
      type: 'DATE_CHANGED',
      date: '2027-01-15',
    })

    expect(nextAvailableTimes).toEqual(fetchedTimes)
    expect(nextAvailableTimes).not.toBe(availableTimes)
    expect(availableTimes).toEqual(['17:00', '18:00'])
  })
})

describe('Main reservations route', () => {
  test('loads API availability and updates the reservations route by date', () => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date(2027, 0, 14, 12))
    globalThis.fetchAPI = jest.fn((date) =>
      date.getDate() === 14 ? ['17:00', '18:30'] : ['20:00', '21:30'],
    )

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
    ).toEqual(['', '17:00', '18:30'])

    const date = screen.getByLabelText('Date')
    fireEvent.change(date, { target: { value: '2027-01-15' } })

    expect(date.value).toBe('2027-01-15')
    expect(globalThis.fetchAPI).toHaveBeenLastCalledWith(new Date(2027, 0, 15))
    expect(
      within(screen.getByLabelText('Time'))
        .getAllByRole('option')
        .map((option) => option.value),
    ).toEqual(['', '20:00', '21:30'])
  })
})

describe('booking submission and confirmation', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date(2027, 0, 14, 12))
    globalThis.fetchAPI = jest.fn(() => ['19:00'])
  })

  test('does not call submitAPI while required booking values are invalid', () => {
    globalThis.submitAPI = jest.fn(() => true)
    renderReservations()

    const submitButton = screen.getByRole('button', { name: 'Book Table' })
    expect(submitButton.disabled).toBe(true)
    fireEvent.click(submitButton)

    expect(globalThis.submitAPI).not.toHaveBeenCalled()
    expect(
      screen.getByRole('heading', { name: 'Reserve a table' }),
    ).toBeDefined()
  })

  test('clears a selected time when changing date makes it unavailable', () => {
    globalThis.fetchAPI = jest.fn((date) =>
      date.getDate() === 14 ? ['17:00'] : ['20:00'],
    )
    globalThis.submitAPI = jest.fn(() => true)
    renderReservations()

    const date = screen.getByLabelText('Date')
    const time = screen.getByLabelText('Time')
    const guests = screen.getByLabelText('Number of guests')
    fireEvent.change(date, { target: { value: '2027-01-14' } })
    fireEvent.change(time, { target: { value: '17:00' } })
    fireEvent.change(guests, { target: { value: '4' } })
    expect(screen.getByRole('button', { name: 'Book Table' }).disabled).toBe(
      false,
    )

    fireEvent.change(date, { target: { value: '2027-01-15' } })

    expect(time.value).toBe('')
    expect(screen.getByRole('button', { name: 'Book Table' }).disabled).toBe(
      true,
    )
    fireEvent.submit(screen.getByRole('form', { name: 'Reservation details' }))
    expect(globalThis.submitAPI).not.toHaveBeenCalled()
  })

  test('submits booking data and displays its confirmation summary on success', () => {
    globalThis.submitAPI = jest.fn(() => true)
    renderReservations()

    fillValidReservation()
    fireEvent.click(
      screen.getByRole('combobox', { name: 'Occasion (optional)' }),
    )
    fireEvent.click(screen.getByRole('option', { name: 'Birthday' }))
    fireEvent.click(screen.getByRole('button', { name: 'Book Table' }))

    expect(globalThis.submitAPI).toHaveBeenCalledWith({
      date: '2027-01-15',
      time: '19:00',
      guests: 4,
      occasion: 'Birthday',
    })
    expect(
      screen.getByRole('heading', {
        name: 'Your reservation has been confirmed!',
      }),
    ).toBeDefined()
    expect(screen.getByRole('main')).toBeDefined()
    expect(
      screen.getByRole('region', { name: 'Reservation details' }),
    ).toBeDefined()
    expect(screen.getByText('Reservation date').nextElementSibling.textContent).toBe(
      '2027-01-15',
    )
    expect(screen.getByText('Reservation time').nextElementSibling.textContent).toBe(
      '19:00',
    )
    expect(screen.getByText('Number of guests').nextElementSibling.textContent).toBe(
      '4',
    )
    expect(screen.getByText('Occasion').nextElementSibling.textContent).toBe(
      'Birthday',
    )
    expect(document.activeElement).toBe(
      screen.getByRole('heading', {
        name: 'Your reservation has been confirmed!',
      }),
    )
  })

  test('omits the occasion from the confirmation summary when left empty', () => {
    globalThis.submitAPI = jest.fn(() => true)
    renderReservations()

    fillValidReservation()
    fireEvent.click(screen.getByRole('button', { name: 'Book Table' }))

    expect(screen.getByText('Reservation date').nextElementSibling.textContent).toBe(
      '2027-01-15',
    )
    expect(screen.getByText('Reservation time').nextElementSibling.textContent).toBe(
      '19:00',
    )
    expect(screen.getByText('Number of guests').nextElementSibling.textContent).toBe(
      '4',
    )
    expect(screen.queryByText('Occasion', { selector: 'dt' })).toBeNull()
  })

  test.each([
    ['a false API response', () => false],
    [
      'an API exception',
      () => {
        throw new Error('Temporary API failure')
      },
    ],
  ])('stays on the form and preserves values after %s', (_case, response) => {
    globalThis.submitAPI = jest.fn(response)
    renderReservations()

    const { date, time, guests } = fillValidReservation()
    fireEvent.click(screen.getByRole('button', { name: 'Book Table' }))

    expect(
      screen.getByRole('heading', { name: 'Reserve a table' }),
    ).toBeDefined()
    expect(screen.getByRole('alert').textContent).toBe(
      'We could not confirm your reservation. Please try again.',
    )
    expect(date.value).toBe('2027-01-15')
    expect(time.value).toBe('19:00')
    expect(guests.value).toBe('4')
    expect(
      screen.queryByRole('heading', {
        name: 'Your reservation has been confirmed!',
      }),
    ).toBeNull()
    expect(
      screen.queryByRole('region', { name: 'Reservation details' }),
    ).toBeNull()
  })

  test('shows a fallback when confirmation is opened without reservation data', () => {
    globalThis.submitAPI = jest.fn(() => true)
    render(
      <MemoryRouter initialEntries={['/booking-confirmed']}>
        <Main />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', {
        name: 'Your reservation has been confirmed!',
      }),
    ).toBeDefined()
    expect(
      screen.getByText((_, element) =>
        element?.textContent.startsWith('No reservation details are available.'),
      ),
    ).toBeDefined()
    expect(
      screen.getByRole('link', { name: 'Start a reservation' }).getAttribute('href'),
    ).toBe('/reservations')
    expect(
      screen.queryByRole('region', { name: 'Reservation details' }),
    ).toBeNull()
    expect(document.activeElement).toBe(
      screen.getByRole('heading', {
        name: 'Your reservation has been confirmed!',
      }),
    )
  })
})
