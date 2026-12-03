const groups = [
  [[0], 'Clear sky', '01'],
  [[1], 'Mainly clear', '02'],
  [[2], 'Partly cloudy', '03'],
  [[3], 'Overcast', '04'],
  [[45, 48], 'Fog', '50'],
  [[51, 53, 55], 'Drizzle', '09'],
  [[56, 57], 'Freezing drizzle', '09'],
  [[61, 63, 65], 'Rain', '10'],
  [[66, 67], 'Freezing rain', '10'],
  [[71, 73, 75], 'Snow', '13'],
  [[77], 'Snow grains', '13'],
  [[80, 81, 82], 'Rain showers', '09'],
  [[85, 86], 'Snow showers', '13'],
  [[95, 96, 99], 'Thunderstorm', '11'],
]
export function condition(code) {
  const group = groups.find(([codes]) => codes.includes(code))
  return group
    ? { label: group[1], icon: group[2] }
    : { label: 'Conditions unavailable', icon: null }
}
export function temperature(value, unit = 'C') {
  if (!Number.isFinite(value)) return '—'
  return Math.round(unit === 'F' ? (value * 9) / 5 + 32 : value) + '°'
}
export function measure(value, suffix, digits = 0) {
  return Number.isFinite(value) ? value.toFixed(digits) + suffix : '—'
}
export function compass(degrees) {
  return Number.isFinite(degrees)
    ? ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][
        ((Math.round(degrees / 45) % 8) + 8) % 8
      ]
    : ''
}
// Open-Meteo returns wall-clock strings in the searched city's timezone.
// Format the components without applying the viewer's local timezone a second time.
export function localDate(iso, options) {
  if (!iso) return '—'
  const date = new Date((iso.includes('T') ? iso : iso + 'T00:00') + 'Z')
  return new Intl.DateTimeFormat('en-US', {
    ...options,
    timeZone: 'UTC',
  }).format(date)
}
export function hourIndex(hourlyTimes, time) {
  return hourlyTimes.findIndex(
    (hour) => hour.slice(0, 13) === time.slice(0, 13)
  )
}
export function region(city) {
  return [
    ...new Set(
      [city.admin1 === city.name ? '' : city.admin1, city.country].filter(
        Boolean
      )
    ),
  ].join(', ')
}
export function coords(city) {
  const coordinate = (n, positive, negative) =>
    Math.abs(n).toFixed(2) + '°' + (n < 0 ? negative : positive)
  return (
    coordinate(city.latitude, 'N', 'S') +
    '   ' +
    coordinate(city.longitude, 'E', 'W')
  )
}
