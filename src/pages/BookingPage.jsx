import BookingForm from '../components/BookingForm.jsx'
import './BookingPage.css'

function BookingPage() {
  return (
    <main className="booking-page">
      <div className="booking-container">
        <div className="booking-content">
          <h1 className="booking-title">Reserve a table</h1>
          <p className="booking-description">
            Choose a date, time and party size for your visit.
          </p>
          <BookingForm />
        </div>
      </div>
    </main>
  )
}

export default BookingPage
