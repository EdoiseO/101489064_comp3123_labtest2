import { useEffect, useState } from 'react'
import CitySearch from './components/CitySearch.jsx'
import Forecast from './components/Forecast.jsx'
import Icon from './components/Icon.jsx'
import { getForecast, TORONTO } from './api.js'
import './styles.css'

export default function App() {
  const [city, setCity] = useState(TORONTO)
  const [unit, setUnit] = useState('C')
  const [attempt, setAttempt] = useState(0)
  const [report, setReport] = useState(null)
  useEffect(() => {
    const controller = new AbortController()
    let active = true
    const timer = setTimeout(() => controller.abort(), 16000)
    getForecast(city, controller.signal)
      .then((data) => {
        if (active) setReport({ cityId: city.id, attempt, data })
      })
      .catch((err) => {
        if (active)
          setReport({
            cityId: city.id,
            attempt,
            error:
              err.name === 'AbortError'
                ? 'The request timed out.'
                : err instanceof TypeError
                  ? 'Check your connection and try again.'
                  : err.message,
          })
      })
      .finally(() => clearTimeout(timer))
    return () => {
      active = false
      clearTimeout(timer)
      controller.abort()
    }
  }, [city, attempt])

  const ready = report?.cityId === city.id && report.attempt === attempt
  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <img src="/atlas.svg" alt="" width="28" height="28" />
          <span>Weather Atlas</span>
        </div>
        <div className="units" role="group" aria-label="Temperature unit">
          {['C', 'F'].map((u) => (
            <button
              key={u}
              type="button"
              aria-label={u === 'C' ? 'Celsius' : 'Fahrenheit'}
              aria-pressed={unit === u}
              onClick={() => setUnit(u)}
            >
              °{u}
            </button>
          ))}
        </div>
      </header>
      <main>
        <CitySearch onSelect={setCity} />
        {!ready ? (
          <section className="status" role="status">
            <span className="spinner" />
            <h2>Loading weather for {city.name}…</h2>
          </section>
        ) : report.error ? (
          <section className="status" role="alert">
            <Icon name="cloud" size={32} />
            <h2>Weather unavailable for {city.name}</h2>
            <p>{report.error}</p>
            <button className="retry" onClick={() => setAttempt((a) => a + 1)}>
              <Icon name="retry" size={15} />
              Try again
            </button>
          </section>
        ) : (
          <Forecast city={city} data={report.data} unit={unit} />
        )}
      </main>
      <footer>
        Weather by <a href="https://open-meteo.com/">Open-Meteo</a>. Places by{' '}
        <a href="https://www.geonames.org/">GeoNames</a>. Icons by{' '}
        <a href="https://openweathermap.org/weather-conditions">OpenWeatherMap</a>.
      </footer>
    </div>
  )
}
