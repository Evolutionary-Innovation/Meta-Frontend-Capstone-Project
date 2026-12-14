import BookingForm from '../components/BookingForm.jsx'
import './BookingPage.css'

function BookingPage({ availableTimes, dispatch, submitForm }) {
  return (
    <main className="booking-page" id="main-content" tabIndex="-1">
      <div className="booking-container">
        <div className="booking-content">
          <h1 className="booking-title">Reserve a table</h1>
          <p className="booking-description">
            Choose a date, time and party size for your visit.
          </p>
          <BookingForm
            availableTimes={availableTimes}
            dispatch={dispatch}
            submitForm={submitForm}
          />
        </div>
      </div>
    </main>
  )
}

export default BookingPage
