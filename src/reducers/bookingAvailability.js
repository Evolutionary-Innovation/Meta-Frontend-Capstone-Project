/* global fetchAPI */

function getAvailableTimes(date) {
  if (typeof fetchAPI !== 'function') {
    throw new Error(
      'Coursera fetchAPI is unavailable. Check that the API script loaded before the application.',
    )
  }

  const availableTimes = fetchAPI(date)
  if (!Array.isArray(availableTimes)) {
    throw new TypeError('Coursera fetchAPI did not return an array of times.')
  }

  return availableTimes
}

function dateFromInputValue(value) {
  const [year, month, day] = value.split('-').map(Number)
  // Parse the calendar date locally; UTC parsing can shift an input date by a day.
  const date = new Date(year, month - 1, day)

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    throw new RangeError(`Invalid booking date: ${value}`)
  }

  return date
}

export function initializeTimes() {
  return getAvailableTimes(new Date())
}

export function updateTimes(availableTimes, action) {
  if (action.type !== 'DATE_CHANGED') {
    return availableTimes
  }

  if (action.date === '') {
    return []
  }

  if (typeof action.date !== 'string') {
    throw new TypeError('DATE_CHANGED requires a date string.')
  }

  return getAvailableTimes(dateFromInputValue(action.date))
}
