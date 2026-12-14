import { useEffect, useRef } from 'react'
import './BookingPage.css'

function ConfirmedBooking() {
  const confirmationHeading = useRef(null)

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
            Your reservation has been confirmed!
          </h1>
          <p className="booking-description">
            Thank you for choosing Little Lemon. We look forward to welcoming
            you.
          </p>
        </section>
      </div>
    </main>
  )
}

export default ConfirmedBooking
