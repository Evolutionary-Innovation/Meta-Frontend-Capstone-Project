import BookingForm from '../components/BookingForm.jsx'
import './BookingPage.css'

function BookingPage() {
  return (
    <main className="booking-page">
      <div className="booking-container">
        <p className="booking-step">Step 1 of 3 / Reservation details</p>
        <h1 className="booking-title">Reserve a table</h1>
        <p className="booking-description">
          Choose a date, time and party size for your visit.
        </p>
        <BookingForm />
      </div>
    </main>
  )
}

export default BookingPage
