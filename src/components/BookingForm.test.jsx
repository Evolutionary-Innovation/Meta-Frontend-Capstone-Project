import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import { afterEach, describe, expect, jest, test } from '@jest/globals'
import { isValidDateValue } from '../bookingDateValidation.js'
import { MemoryRouter } from 'react-router-dom'
import BookingPage from '../pages/BookingPage.jsx'

const defaultAvailableTimes = [
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
]

function renderBookingPage({
  availableTimes = defaultAvailableTimes,
  dispatch = jest.fn(),
  submitForm = jest.fn(() => true),
} = {}) {
  const view = render(
    <MemoryRouter>
      <BookingPage
        availableTimes={availableTimes}
        dispatch={dispatch}
        submitForm={submitForm}
      />
    </MemoryRouter>,
  )

  return { ...view, dispatch, submitForm }
}

function setFixedDate(date = new Date(2027, 0, 14, 12)) {
  jest.useFakeTimers()
  jest.setSystemTime(date)
}

afterEach(() => {
  jest.useRealTimers()
})

test('validates valid and impossible calendar date values', () => {
  expect(isValidDateValue('2027-02-28')).toBe(true)
  expect(isValidDateValue('2027-02-30')).toBe(false)
  expect(isValidDateValue('not-a-date')).toBe(false)
})

describe('BookingPage', () => {
  test('renders the reservation form fields and submit button', () => {
    renderBookingPage()

    expect(screen.getByRole('heading', { name: 'Reserve a table' })).toBeDefined()
    const date = screen.getByLabelText('Date')
    const time = screen.getByLabelText('Time')
    const guests = screen.getByLabelText('Number of guests')
    const occasion = screen.getByRole('combobox', { name: 'Occasion' })

    expect(date.type).toBe('date')
    expect(date.required).toBe(true)
    expect(date.validity.valueMissing).toBe(true)
    expect(date.getAttribute('aria-invalid')).toBeNull()
    expect(time.tagName).toBe('SELECT')
    expect(time.required).toBe(true)
    expect(time.validity.valueMissing).toBe(true)
    expect(guests.type).toBe('number')
    expect(guests.required).toBe(true)
    expect(guests.min).toBe('1')
    expect(guests.max).toBe('10')
    expect(guests.step).toBe('1')
    expect(occasion.textContent).toContain('Select occasion')
    expect(occasion.getAttribute('aria-required')).toBeNull()
    const submitButton = screen.getByRole('button', { name: 'Book Table' })
    expect(submitButton.type).toBe('submit')
    expect(submitButton.disabled).toBe(true)
    expect(screen.queryByRole('alert')).toBeNull()
  })

  test('controls date, time and guest values with React state', () => {
    renderBookingPage()

    const date = screen.getByLabelText('Date')
    const time = screen.getByLabelText('Time')
    const guests = screen.getByLabelText('Number of guests')

    fireEvent.change(date, { target: { value: '2027-01-15' } })
    fireEvent.change(time, { target: { value: '19:00' } })
    fireEvent.change(guests, { target: { value: '10' } })

    expect(date.value).toBe('2027-01-15')
    expect(time.value).toBe('19:00')
    expect(guests.value).toBe('10')
    expect(guests.min).toBe('1')
    expect(guests.max).toBe('10')
    expect(guests.checkValidity()).toBe(true)
  })

  test('renders the six available reservation times', () => {
    renderBookingPage()

    const options = within(screen.getByLabelText('Time')).getAllByRole('option')

    expect(options.map((option) => option.value)).toEqual([
      '',
      '17:00',
      '18:00',
      '19:00',
      '20:00',
      '21:00',
      '22:00',
    ])
  })

  test('renders the available times supplied through props', () => {
    renderBookingPage({ availableTimes: ['16:00', '23:00'] })

    const options = within(screen.getByLabelText('Time')).getAllByRole('option')

    expect(options.map((option) => option.value)).toEqual([
      '',
      '16:00',
      '23:00',
    ])
  })

  test('updates the controlled date and dispatches its selected value', () => {
    const dispatch = jest.fn()
    renderBookingPage({ dispatch })

    const date = screen.getByLabelText('Date')
    fireEvent.change(date, { target: { value: '2027-01-15' } })

    expect(date.value).toBe('2027-01-15')
    expect(dispatch).toHaveBeenCalledWith({
      type: 'DATE_CHANGED',
      date: '2027-01-15',
    })
  })

  test('preserves the selected time when it remains available', async () => {
    const dispatch = jest.fn()
    const { rerender } = renderBookingPage({
      availableTimes: ['17:00', '19:00'],
      dispatch,
    })
    const time = screen.getByLabelText('Time')
    fireEvent.change(time, { target: { value: '19:00' } })

    rerender(
      <MemoryRouter>
        <BookingPage
          availableTimes={['18:00', '19:00']}
          dispatch={dispatch}
        />
      </MemoryRouter>,
    )

    await waitFor(() => expect(time.value).toBe('19:00'))
  })

  test('clears the selected time when it is unavailable in updated availability', async () => {
    const dispatch = jest.fn()
    const submitForm = jest.fn()
    const { rerender } = renderBookingPage({
      availableTimes: ['17:00', '19:00'],
      dispatch,
      submitForm,
    })
    const date = screen.getByLabelText('Date')
    fireEvent.change(date, { target: { value: date.min } })
    const time = screen.getByLabelText('Time')
    fireEvent.change(time, { target: { value: '19:00' } })
    fireEvent.change(screen.getByLabelText('Number of guests'), {
      target: { value: '4' },
    })
    expect(screen.getByRole('button', { name: 'Book Table' }).disabled).toBe(
      false,
    )

    rerender(
      <MemoryRouter>
        <BookingPage
          availableTimes={['17:00', '18:00']}
          dispatch={dispatch}
          submitForm={submitForm}
        />
      </MemoryRouter>,
    )

    await waitFor(() => expect(time.value).toBe(''))
    expect(screen.getByRole('button', { name: 'Book Table' }).disabled).toBe(
      true,
    )
    fireEvent.submit(screen.getByRole('form', { name: 'Reservation details' }))
    expect(submitForm).not.toHaveBeenCalled()

    rerender(
      <MemoryRouter>
        <BookingPage
          availableTimes={['17:00', '19:00']}
          dispatch={dispatch}
          submitForm={submitForm}
        />
      </MemoryRouter>,
    )

    await waitFor(() => expect(time.value).toBe(''))
  })

  test('allows selecting all Figma occasions and reflects the controlled value', () => {
    renderBookingPage()

    const trigger = screen.getByRole('combobox', { name: 'Occasion' })
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.getAttribute('aria-haspopup')).toBe('listbox')
    expect(trigger.getAttribute('aria-controls')).toBe(
      'booking-occasion-listbox',
    )
    fireEvent.click(trigger)

    const listbox = screen.getByRole('listbox', { name: 'Occasion' })
    expect(
      within(listbox)
        .getAllByRole('option')
        .map((option) => option.textContent),
    ).toEqual(['Birthday', 'Engagement', 'Anniversary'])

    for (const occasion of ['Birthday', 'Engagement', 'Anniversary']) {
      fireEvent.click(within(listbox).getByRole('option', { name: occasion }))

      expect(trigger.textContent).toContain(occasion)
      expect(trigger.getAttribute('aria-expanded')).toBe('false')
      expect(trigger.classList.contains('occasion-trigger--selected')).toBe(true)

      fireEvent.click(trigger)
      expect(
        within(listbox)
          .getByRole('option', { name: occasion })
          .getAttribute('aria-selected'),
      ).toBe('true')
    }
  })

  test('supports keyboard selection and returns focus to the combobox on Escape', () => {
    renderBookingPage()

    const trigger = screen.getByRole('combobox', { name: 'Occasion' })
    trigger.focus()
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })

    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-activedescendant')).toBe(
      'booking-occasion-option-0',
    )

    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    fireEvent.keyDown(trigger, { key: 'Enter' })

    expect(trigger.textContent).toContain('Engagement')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(trigger)

    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    fireEvent.keyDown(trigger, { key: 'Escape' })

    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(trigger)

    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    fireEvent.keyDown(trigger, { key: ' ' })

    expect(trigger.textContent).toContain('Anniversary')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(trigger)
  })

  test('submits valid reservation details without selecting an occasion', () => {
    setFixedDate()
    const submitForm = jest.fn(() => true)
    renderBookingPage({ submitForm })

    fireEvent.change(screen.getByLabelText('Date'), {
      target: { value: '2027-01-15' },
    })
    fireEvent.change(screen.getByLabelText('Time'), {
      target: { value: '19:00' },
    })
    fireEvent.change(screen.getByLabelText('Number of guests'), {
      target: { value: '4' },
    })

    const form = screen.getByRole('form', { name: 'Reservation details' })
    expect(screen.getByRole('button', { name: 'Book Table' }).disabled).toBe(
      false,
    )
    const observeSubmit = jest.fn()
    form.addEventListener('submit', observeSubmit)

    fireEvent.click(screen.getByRole('button', { name: 'Book Table' }))

    expect(observeSubmit).toHaveBeenCalledTimes(1)
    const [submitEvent] = observeSubmit.mock.calls[0]
    expect(submitEvent.defaultPrevented).toBe(true)
    expect(submitForm).toHaveBeenCalledWith({
      date: '2027-01-15',
      time: '19:00',
      guests: 4,
      occasion: '',
    })
    expect(screen.queryByRole('alert')).toBeNull()
    expect(
      screen.getByRole('combobox', { name: 'Occasion' }).textContent,
    ).toContain('Select occasion')
  })

  test('includes a selected occasion in the submitted booking data', () => {
    setFixedDate()
    const submitForm = jest.fn(() => true)
    renderBookingPage({ submitForm })

    fireEvent.change(screen.getByLabelText('Date'), {
      target: { value: '2027-01-15' },
    })
    fireEvent.change(screen.getByLabelText('Time'), {
      target: { value: '19:00' },
    })
    fireEvent.click(screen.getByRole('combobox', { name: 'Occasion' }))
    fireEvent.click(screen.getByRole('option', { name: 'Birthday' }))
    fireEvent.click(screen.getByRole('button', { name: 'Book Table' }))

    expect(submitForm).toHaveBeenCalledWith({
      date: '2027-01-15',
      time: '19:00',
      guests: 2,
      occasion: 'Birthday',
    })
  })

  test('does not call submitForm for invalid required fields', () => {
    const submitForm = jest.fn()
    renderBookingPage({ submitForm })

    fireEvent.submit(screen.getByRole('form', { name: 'Reservation details' }))

    expect(submitForm).not.toHaveBeenCalled()
    expect(screen.getAllByRole('alert').map((alert) => alert.textContent)).toEqual(
      [
        'Choose a reservation date.',
        'Choose an available reservation time.',
      ],
    )
  })

  test('uses the local date as the minimum and rejects dates in the past', () => {
    setFixedDate(new Date(2027, 0, 15, 23, 30))
    renderBookingPage()

    const date = screen.getByLabelText('Date')
    expect(date.min).toBe('2027-01-15')

    fireEvent.change(date, { target: { value: '2027-01-14' } })
    fireEvent.blur(date)

    expect(date.validity.rangeUnderflow).toBe(true)
    expect(date.getAttribute('aria-invalid')).toBe('true')
    expect(date.getAttribute('aria-describedby')).toBe('booking-date-error')
    expect(screen.getByText('Choose today or a future date.')).toBeDefined()
    expect(screen.getByRole('button', { name: 'Book Table' }).disabled).toBe(
      true,
    )
  })

  test('shows accessible required feedback for time after interaction', () => {
    setFixedDate()
    renderBookingPage()

    fireEvent.change(screen.getByLabelText('Date'), {
      target: { value: '2027-01-15' },
    })
    const time = screen.getByLabelText('Time')
    fireEvent.blur(time)

    expect(time.validity.valueMissing).toBe(true)
    expect(time.getAttribute('aria-invalid')).toBe('true')
    expect(time.getAttribute('aria-describedby')).toBe('booking-time-error')
    expect(
      screen.getByText('Choose an available reservation time.'),
    ).toBeDefined()
  })

  test('requires an integer guest count between one and ten', () => {
    setFixedDate()
    renderBookingPage()

    fireEvent.change(screen.getByLabelText('Date'), {
      target: { value: '2027-01-15' },
    })
    fireEvent.change(screen.getByLabelText('Time'), {
      target: { value: '17:00' },
    })
    const guests = screen.getByLabelText('Number of guests')

    fireEvent.change(guests, { target: { value: '' } })
    fireEvent.blur(guests)
    expect(guests.validity.valueMissing).toBe(true)
    expect(guests.getAttribute('aria-invalid')).toBe('true')

    fireEvent.change(guests, { target: { value: '2.5' } })

    expect(guests.validity.stepMismatch).toBe(true)
    expect(guests.getAttribute('aria-invalid')).toBe('true')
    expect(guests.getAttribute('aria-describedby')).toBe(
      'booking-guests-error',
    )
    expect(
      screen.getByText('Enter a whole number from 1 to 10.'),
    ).toBeDefined()
    expect(screen.getByRole('button', { name: 'Book Table' }).disabled).toBe(
      true,
    )

    fireEvent.change(guests, { target: { value: '0' } })
    expect(guests.validity.rangeUnderflow).toBe(true)
    fireEvent.change(guests, { target: { value: '11' } })
    expect(guests.validity.rangeOverflow).toBe(true)
  })

  test('enables Book Table for valid required values with no occasion selected', () => {
    setFixedDate()
    renderBookingPage()

    fireEvent.change(screen.getByLabelText('Date'), {
      target: { value: '2027-01-15' },
    })
    fireEvent.change(screen.getByLabelText('Time'), {
      target: { value: '17:00' },
    })
    fireEvent.change(screen.getByLabelText('Number of guests'), {
      target: { value: '1' },
    })

    expect(screen.getByRole('combobox', { name: 'Occasion' }).textContent).toContain(
      'Select occasion',
    )
    expect(screen.getByRole('button', { name: 'Book Table' }).disabled).toBe(
      false,
    )
  })
})
