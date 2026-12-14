import { useState } from 'react'
import OccasionDropdown from './OccasionDropdown.jsx'

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [selectedDate, setSelectedDate] = useState('')
  const [timeSelection, setTimeSelection] = useState(() => ({
    availableTimes,
    value: '',
  }))
  const [guests, setGuests] = useState('2')
  const [occasion, setOccasion] = useState('')
  const [submissionError, setSubmissionError] = useState('')

  if (timeSelection.availableTimes !== availableTimes) {
    setTimeSelection({
      availableTimes,
      value: availableTimes.includes(timeSelection.value)
        ? timeSelection.value
        : '',
    })
  }

  function handleDateChange(event) {
    const date = event.target.value
    setSelectedDate(date)
    dispatch({ type: 'DATE_CHANGED', date })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmissionError('')

    if (!event.currentTarget.checkValidity()) {
      setSubmissionError('Please complete the required booking details.')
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
      <div className="booking-field">
        <label htmlFor="booking-date">Date</label>
        <input
          className="booking-input"
          id="booking-date"
          name="date"
          type="date"
          value={selectedDate}
          onChange={handleDateChange}
          required
        />
      </div>

      <div className="booking-field">
        <label htmlFor="booking-time">Time</label>
        <select
          className="booking-input"
          id="booking-time"
          name="time"
          value={timeSelection.value}
          onChange={(event) =>
            setTimeSelection({ availableTimes, value: event.target.value })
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
      </div>

      <div className="booking-field booking-field--wide">
        <label htmlFor="booking-guests">Number of guests</label>
        <div className="booking-guests-control">
          <input
            className="booking-input"
            id="booking-guests"
            name="guests"
            type="number"
            min="1"
            max="10"
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
            required
          />
          <span className="booking-guests-unit" aria-hidden="true">
            guests
          </span>
        </div>
      </div>

      <div className="booking-field booking-field--wide">
        <label id="booking-occasion-label" htmlFor="booking-occasion">
          Occasion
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
        <button className="booking-submit" type="submit">
          Book Table
        </button>
      </div>
    </form>
  )
}

export default BookingForm
