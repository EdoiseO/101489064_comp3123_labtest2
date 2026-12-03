import Icon from './Icon.jsx'
import WeatherIcon from './WeatherIcon.jsx'
import Landscape from './Landscape.jsx'
import {
  compass,
  condition,
  coords,
  hourIndex,
  localDate,
  measure,
  region,
  temperature,
} from '../weather.js'

const time = (iso) => localDate(iso, { hour: 'numeric', minute: '2-digit' })
const dayName = (iso) => localDate(iso, { weekday: 'short' })

function CurrentWeather({ city, data, unit }) {
  const c = data.current,
    d = data.daily
  const night = !c.is_day,
    wet = c.weather_code >= 51,
    cloudy = c.weather_code >= 2
  return (
    <section
      className={'current ' + (night ? 'night' : wet ? 'wet' : 'day')}
      aria-labelledby="city-name"
    >
      <Landscape night={night} wet={wet} cloudy={cloudy} />
      <div className="hero-info">
        <p className="eyebrow live">
          <span />
          Current conditions
        </p>
        <h2 id="city-name">{city.name}</h2>
        <p className="region">
          <Icon name="pin" size={14} />
          {region(city) || coords(city)}
        </p>
        <div className="reading">
          <div
            className="big-temp"
            aria-label={
              'Temperature ' + temperature(c.temperature_2m, unit) + unit
            }
          >
            {temperature(c.temperature_2m, unit)}
            <small>{unit}</small>
          </div>
          <div className="condition">
            <span className="current-icon">
              <WeatherIcon
                code={c.weather_code}
                day={Boolean(c.is_day)}
                size={38}
              />
            </span>
            <div>
              <strong>{condition(c.weather_code).label}</strong>
              <small>
                Feels like {temperature(c.apparent_temperature, unit)}
              </small>
            </div>
          </div>
        </div>
        <div className="range">
          <span>
            <Icon name="up" size={14} />
            High <b>{temperature(d.temperature_2m_max[0], unit)}</b>
          </span>
          <span>
            <Icon name="down" size={14} />
            Low <b>{temperature(d.temperature_2m_min[0], unit)}</b>
          </span>
        </div>
      </div>
      <div className="hero-foot">
        <span>
          <Icon name="clock" size={15} />
          Updated {time(c.time)} local
        </span>
        <span className="coordinates">{coords(city)}</span>
      </div>
    </section>
  )
}

function WeatherDetails({ data, hour }) {
  const c = data.current,
    visibility = data.hourly.visibility[hour]
  const rows = [
    [
      'wind',
      'Wind',
      measure(c.wind_speed_10m, ' km/h') + ' ' + compass(c.wind_direction_10m),
    ],
    ['drop', 'Humidity', measure(c.relative_humidity_2m, '%')],
    ['gauge', 'Pressure', measure(c.pressure_msl, ' hPa')],
    [
      'eye',
      'Visibility',
      Number.isFinite(visibility) ? measure(visibility / 1000, ' km', 1) : '—',
    ],
    ['cloud', 'Cloud cover', measure(c.cloud_cover, '%')],
    ['rain', 'Precipitation', measure(c.precipitation, ' mm', 1)],
  ]
  return (
    <section className="panel details">
      <div className="section-title">
        <h2>Weather details</h2>
        <span className="tag">Current</span>
      </div>
      <dl className="metrics">
        {rows.map(([icon, label, value]) => (
          <div key={label}>
            <dt>
              <Icon name={icon} size={17} />
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function DailyForecast({ data, unit }) {
  const d = data.daily
  return (
    <section className="panel daily">
      <div className="section-title">
        <h2>Five-day outlook</h2>
        <Icon name="compass" />
      </div>
      <ul>
        {d.time.map((date, i) => (
          <li key={date}>
            <span className="day-name">
              <b>{i === 0 ? 'Today' : dayName(date)}</b>
              <small>
                {localDate(date, { month: 'short', day: 'numeric' })}
              </small>
            </span>
            <span className="day-condition">
              <WeatherIcon code={d.weather_code[i]} size={35} />
              <span>
                {condition(d.weather_code[i]).label}
                <small>
                  Precip. {measure(d.precipitation_probability_max[i], '%')}
                </small>
              </span>
            </span>
            <span className="day-temps">
              <b
                aria-label={
                  'High ' + temperature(d.temperature_2m_max[i], unit)
                }
              >
                {temperature(d.temperature_2m_max[i], unit)}
              </b>
              <small
                aria-label={'Low ' + temperature(d.temperature_2m_min[i], unit)}
              >
                {temperature(d.temperature_2m_min[i], unit)}
              </small>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function HourlyForecast({ data, unit, hour }) {
  const { hourly: h } = data
  if (hour < 0) return null
  return (
    <section className="panel hourly">
      <div className="section-title">
        <h2>Hourly forecast</h2>
        <span className="tag">6 hours</span>
      </div>
      <ol>
        {h.time.slice(hour, hour + 6).map((t, i) => (
          <li key={t}>
            <small>{localDate(t, { hour: 'numeric' })}</small>
            <span
              title={condition(h.weather_code[hour + i]).label}
              aria-label={condition(h.weather_code[hour + i]).label}
              role="img"
            >
              <WeatherIcon
                code={h.weather_code[hour + i]}
                day={Boolean(h.is_day[hour + i])}
                size={36}
              />
            </span>
            <b>{temperature(h.temperature_2m[hour + i], unit)}</b>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Daylight({ data }) {
  const d = data.daily
  return (
    <section className="panel daylight">
      <div className="section-title">
        <h2>Daylight</h2>
        <span className="tag">City time</span>
      </div>
      <dl>
        {[
          ['sunrise', 'Sunrise', d.sunrise[0]],
          ['sunset', 'Sunset', d.sunset[0]],
        ].map(([icon, label, t]) => (
          <div key={label}>
            <span className="sun-disc">
              <Icon name={icon} size={24} />
            </span>
            <div>
              <dt>{label}</dt>
              <dd>{time(t)}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default function Forecast({ city, data, unit }) {
  const hour = hourIndex(data.hourly.time, data.current.time)
  return (
    <>
      <CurrentWeather city={city} data={data} unit={unit} />
      <div className="report-grid">
        <div className="column">
          <WeatherDetails data={data} hour={hour} />
          <HourlyForecast data={data} hour={hour} unit={unit} />
        </div>
        <div className="column">
          <DailyForecast data={data} unit={unit} />
          <Daylight data={data} />
        </div>
      </div>
    </>
  )
}
