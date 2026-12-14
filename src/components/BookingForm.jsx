import { useState } from 'react'
import { isValidDateValue } from '../bookingDateValidation.js'
import OccasionDropdown from './OccasionDropdown.jsx'

function getLocalDateValue(date = new Date()) {
  // Use local calendar fields; converting through UTC can shift the minimum date.
  const year = String(date.getFullYear()).padStart(4, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const minimumDate = getLocalDateValue()
  const [selectedDate, setSelectedDate] = useState('')
  const [timeSelection, setTimeSelection] = useState(() => ({
    availableTimes,
    value: '',
  }))
  const [guests, setGuests] = useState('2')
  const [occasion, setOccasion] = useState('')
  const [submissionError, setSubmissionError] = useState('')
  const [touched, setTouched] = useState({
    date: false,
    time: false,
    guests: false,
  })

  if (timeSelection.availableTimes !== availableTimes) {
    // A changed date may invalidate the selected time, so retain it only if still available.
    setTimeSelection({
      availableTimes,
      value: availableTimes.includes(timeSelection.value)
        ? timeSelection.value
        : '',
    })
  }

  const dateError = !selectedDate
    ? 'Choose a reservation date.'
    : !isValidDateValue(selectedDate)
      ? 'Enter a valid reservation date.'
      : selectedDate < minimumDate
        ? 'Choose today or a future date.'
        : ''
  const timeError = !timeSelection.value
    ? 'Choose an available reservation time.'
    : !availableTimes.includes(timeSelection.value)
      ? 'Choose a time available for the selected date.'
      : ''
  const guestCount = Number(guests)
  const guestsError =
    guests === '' ||
    !Number.isInteger(guestCount) ||
    guestCount < 1 ||
    guestCount > 10
      ? 'Enter a whole number from 1 to 10.'
      : ''
  const isFormValid = !dateError && !timeError && !guestsError

  function markTouched(field) {
    setTouched((current) => ({ ...current, [field]: true }))
  }

  function handleDateChange(event) {
    const date = event.target.value
    setSelectedDate(date)
    dispatch({ type: 'DATE_CHANGED', date })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmissionError('')

    if (!isFormValid || !event.currentTarget.checkValidity()) {
      setTouched({ date: true, time: true, guests: true })
      return
    }

    const formData = {
      date: selectedDate,
      time: timeSelection.value,
      guests: Number(guests),
      occasion,
    }

    if (submitForm(formData) !== true) {
      setSubmissionError('We could not confirm your reservation. Please try again.')
    }
  }

  return (
    <form
      className="booking-form"
      aria-label="Reservation details"
      onSubmit={handleSubmit}
    >
      <p className="booking-required-note">
        Fields marked with <span aria-hidden="true">*</span> are required.
      </p>
      <div className="booking-field">
        <label className="booking-field-label--required" htmlFor="booking-date">
          Date
        </label>
        <input
          className="booking-input"
          id="booking-date"
          name="date"
          type="date"
          value={selectedDate}
          min={minimumDate}
          onChange={handleDateChange}
          onBlur={() => markTouched('date')}
          aria-invalid={touched.date && dateError ? 'true' : undefined}
          aria-describedby={
            touched.date && dateError ? 'booking-date-error' : undefined
          }
          required
        />
        {touched.date && dateError && (
          <p className="booking-error" id="booking-date-error" role="alert">
            {dateError}
          </p>
        )}
      </div>

      <div className="booking-field">
        <label className="booking-field-label--required" htmlFor="booking-time">
          Time
        </label>
        <select
          className="booking-input"
          id="booking-time"
          name="time"
          value={timeSelection.value}
          onChange={(event) =>
            setTimeSelection({ availableTimes, value: event.target.value })
          }
          onBlur={() => markTouched('time')}
          aria-invalid={touched.time && timeError ? 'true' : undefined}
          aria-describedby={
            touched.time && timeError ? 'booking-time-error' : undefined
          }
          required
        >
          <option value="" disabled>
            Select a time
          </option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {touched.time && timeError && (
          <p className="booking-error" id="booking-time-error" role="alert">
            {timeError}
          </p>
        )}
      </div>

      <div className="booking-field booking-field--wide">
        <label
          className="booking-field-label--required"
          htmlFor="booking-guests"
        >
          Number of guests
        </label>
        <div className="booking-guests-control">
          <input
            className="booking-input"
            id="booking-guests"
            name="guests"
            type="number"
            min="1"
            max="10"
            step="1"
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
            onBlur={() => markTouched('guests')}
            aria-invalid={touched.guests && guestsError ? 'true' : undefined}
            aria-describedby={
              touched.guests && guestsError ? 'booking-guests-error' : undefined
            }
            required
          />
          <span className="booking-guests-unit" aria-hidden="true">
            guests
          </span>
        </div>
        {touched.guests && guestsError && (
          <p className="booking-error" id="booking-guests-error" role="alert">
            {guestsError}
          </p>
        )}
      </div>

      <div className="booking-field booking-field--wide">
        <label id="booking-occasion-label" htmlFor="booking-occasion">
          Occasion (optional)
        </label>
        <OccasionDropdown
          id="booking-occasion"
          labelId="booking-occasion-label"
          value={occasion}
          onChange={setOccasion}
        />
      </div>

      <div className="booking-form-actions">
        <p>Review your booking details before continuing.</p>
        {submissionError && (
          <p className="booking-error" role="alert">
            {submissionError}
          </p>
        )}
        <button
          className="booking-submit"
          type="submit"
          disabled={!isFormValid}
        >
          Book Table
        </button>
      </div>
    </form>
  )
}

export default BookingForm
