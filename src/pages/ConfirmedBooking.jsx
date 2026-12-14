import './BookingPage.css'

function ConfirmedBooking() {
  return (
    <main className="booking-page">
      <div className="booking-container">
        <section className="booking-content" aria-labelledby="confirmation-title">
          <h1 className="booking-title" id="confirmation-title">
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
