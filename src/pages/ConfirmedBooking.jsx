import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './BookingPage.css'

function ConfirmedBooking() {
  const confirmationHeading = useRef(null)
  const { state } = useLocation()
  const booking = state?.booking
  const hasBookingDetails =
    typeof booking?.date === 'string' &&
    booking.date.length > 0 &&
    typeof booking.time === 'string' &&
    booking.time.length > 0 &&
    Number.isInteger(booking.guests) &&
    booking.guests >= 1 &&
    booking.guests <= 10 &&
    (booking.occasion === undefined ||
      typeof booking.occasion === 'string')

  useEffect(() => {
    confirmationHeading.current?.focus()
  }, [])

  return (
    <main className="booking-page" id="main-content" tabIndex="-1">
      <div className="booking-container">
        <section className="booking-content" aria-labelledby="confirmation-title">
          <h1
            className="booking-title"
            id="confirmation-title"
            ref={confirmationHeading}
            tabIndex="-1"
          >
            {hasBookingDetails
              ? 'Your reservation has been confirmed!'
              : 'Reservation details unavailable'}
          </h1>
          <p className="booking-description">
            Thank you for choosing Little Lemon. We look forward to welcoming
            you.
          </p>
          {hasBookingDetails ? (
            <section
              className="booking-summary"
              aria-labelledby="reservation-summary-title"
            >
              <h2 id="reservation-summary-title">Reservation details</h2>
              <dl>
                <div>
                  <dt>Reservation date</dt>
                  <dd>{booking.date}</dd>
                </div>
                <div>
                  <dt>Reservation time</dt>
                  <dd>{booking.time}</dd>
                </div>
                <div>
                  <dt>Number of guests</dt>
                  <dd>{booking.guests}</dd>
                </div>
                {booking.occasion && (
                  <div>
                    <dt>Occasion</dt>
                    <dd>{booking.occasion}</dd>
                  </div>
                )}
              </dl>
            </section>
          ) : (
            <p className="booking-description">
              No reservation details are available.{' '}
              <Link to="/reservations">Start a reservation</Link>.
            </p>
          )}
        </section>
      </div>
    </main>
  )
}

export default ConfirmedBooking
