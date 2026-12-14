/* global submitAPI */

import { useReducer } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import {
  initializeTimes,
  updateTimes,
} from './reducers/bookingAvailability.js'
import BookingPage from './pages/BookingPage.jsx'
import ConfirmedBooking from './pages/ConfirmedBooking.jsx'
import Homepage from './pages/Homepage.jsx'
import {
  About,
  Login,
  Menu,
  OrderOnline,
} from './pages/PlaceholderPages.jsx'

function Main() {
  const navigate = useNavigate()
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    undefined,
    initializeTimes,
  )

  function submitForm(formData) {
    if (typeof submitAPI !== 'function') {
      return false
    }

    let succeeded
    try {
      succeeded = submitAPI(formData)
    } catch {
      // Keep API failures on the form so it can show its inline error.
      return false
    }

    if (succeeded !== true) {
      return false
    }

    // The teaching API only returns success; route state carries the confirmation details.
    navigate('/booking-confirmed', { state: { booking: formData } })
    return true
  }

  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/about" element={<About />} />
      <Route path="/menu" element={<Menu />} />
      <Route
        path="/reservations"
        element={
          <BookingPage
            availableTimes={availableTimes}
            dispatch={dispatch}
            submitForm={submitForm}
          />
        }
      />
      <Route
        path="/booking-confirmed"
        element={<ConfirmedBooking />}
      />
      <Route path="/order-online" element={<OrderOnline />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}

export default Main
