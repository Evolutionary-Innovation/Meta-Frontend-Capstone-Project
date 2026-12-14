export function initializeTimes() {
  return ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00']
}

export function updateTimes(availableTimes, { type, date }) {
  if (type === 'DATE_CHANGED' && typeof date === 'string') {
    return availableTimes
  }

  return availableTimes
}
