export const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search'
export const FORECAST_API = 'https://api.open-meteo.com/v1/forecast'

export const TORONTO = {
  id: 6167865,
  name: 'Toronto',
  admin1: 'Ontario',
  country: 'Canada',
  latitude: 43.70643,
  longitude: -79.39864,
}

export function cityUrl(query) {
  const params = new URLSearchParams({
    name: query.trim(),
    count: '6',
    language: 'en',
    format: 'json',
  })
  return GEOCODING_API + '?' + params
}
export function forecastUrl({ latitude, longitude }) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    timezone: 'auto',
    forecast_days: '5',
    current:
      'temperature_2m,apparent_temperature,relative_humidity_2m,is_day,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,cloud_cover,precipitation',
    hourly: 'temperature_2m,weather_code,visibility,is_day',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max',
  })
  return FORECAST_API + '?' + params
}
export async function readJson(response) {
  if (!response.ok) {
    if (response.status === 429)
      throw new Error('The weather service is busy. Try again in a moment.')
    throw new Error('The weather service could not complete the request.')
  }
  return response.json()
}
export async function getForecast(city, signal) {
  const data = await readJson(await fetch(forecastUrl(city), { signal }))
  if (
    !data.current?.time ||
    !Number.isFinite(data.current.temperature_2m) ||
    !data.daily?.time?.length ||
    !data.hourly?.time?.length
  ) {
    throw new Error('The service returned an incomplete forecast.')
  }
  return data
}
