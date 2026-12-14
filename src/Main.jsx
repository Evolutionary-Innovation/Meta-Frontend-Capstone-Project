import { useReducer } from 'react'
import { Route, Routes } from 'react-router-dom'
import {
  initializeTimes,
  updateTimes,
} from './reducers/bookingAvailability.js'
import BookingPage from './pages/BookingPage.jsx'
import Homepage from './pages/Homepage.jsx'
import {
  About,
  Login,
  Menu,
  OrderOnline,
} from './pages/PlaceholderPages.jsx'

function Main() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    undefined,
    initializeTimes,
  )

  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/about" element={<About />} />
      <Route path="/menu" element={<Menu />} />
      <Route
        path="/reservations"
        element={
          <BookingPage availableTimes={availableTimes} dispatch={dispatch} />
        }
      />
      <Route path="/order-online" element={<OrderOnline />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}

export default Main
