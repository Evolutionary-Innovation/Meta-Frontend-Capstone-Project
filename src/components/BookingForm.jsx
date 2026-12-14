import { useRef, useState } from 'react'
import OccasionDropdown from './OccasionDropdown.jsx'

const initialAvailableTimes = [
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
]

function BookingForm() {
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [guests, setGuests] = useState('2')
  const [occasion, setOccasion] = useState('')
  const [availableTimes] = useState(initialAvailableTimes)
  const [occasionError, setOccasionError] = useState(false)
  const occasionTriggerRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()

    if (!occasion) {
      setOccasionError(true)
      occasionTriggerRef.current?.focus()
    }
  }

  function handleOccasionChange(value) {
    setOccasion(value)
    setOccasionError(false)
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
          onChange={(event) => setSelectedDate(event.target.value)}
          required
        />
      </div>

      <div className="booking-field">
        <label htmlFor="booking-time">Time</label>
        <select
          className="booking-input"
          id="booking-time"
          name="time"
          value={selectedTime}
          onChange={(event) => setSelectedTime(event.target.value)}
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
          onChange={handleOccasionChange}
          error={occasionError}
          triggerRef={occasionTriggerRef}
        />
      </div>

      <div className="booking-form-actions">
        <p>Review your booking details before continuing.</p>
        <button className="booking-submit" type="submit">
          Continue
        </button>
      </div>
    </form>
  )
}

export default BookingForm
