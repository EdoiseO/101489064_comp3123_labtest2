import Icon from './Icon.jsx'
import WeatherIcon from './WeatherIcon.jsx'
import {
  compass,
  condition,
  coords,
  hourIndex,
  localDate,
  measure,
  region,
  tempColor,
  temperature,
} from '../weather.js'

const time = (iso) => localDate(iso, { hour: 'numeric', minute: '2-digit' })

function CurrentWeather({ city, data, unit }) {
  const c = data.current,
    d = data.daily
  return (
    <section
      className={'now' + (c.is_day ? '' : ' night')}
      style={{ '--tint': tempColor(c.temperature_2m) }}
      aria-labelledby="city-name"
    >
      <div className="now-place">
        <h1 id="city-name">{city.name}</h1>
        <p>
          {region(city) || coords(city)}
          <br />
          {localDate(c.time, { weekday: 'long', month: 'long', day: 'numeric' })}
          , {time(c.time)}
        </p>
      </div>
      <div className="now-reading">
        <p
          className="big-temp"
          aria-label={'Temperature ' + temperature(c.temperature_2m, unit) + unit}
        >
          {temperature(c.temperature_2m, unit)}
          <span className="unit">{unit}</span>
        </p>
        <div className="now-condition">
          <WeatherIcon code={c.weather_code} day={Boolean(c.is_day)} size={76} />
          <p>
            <strong>{condition(c.weather_code).label}</strong>
            Feels like {temperature(c.apparent_temperature, unit)}. High{' '}
            {temperature(d.temperature_2m_max[0], unit)}, low{' '}
            {temperature(d.temperature_2m_min[0], unit)}.
          </p>
        </div>
      </div>
    </section>
  )
}

function HourlyForecast({ data, unit, hour }) {
  const { hourly: h } = data
  if (hour < 0) return null
  return (
    <section className="block">
      <h2>Next six hours</h2>
      <ol className="hours">
        {h.time.slice(hour, hour + 6).map((t, i) => (
          <li key={t}>
            <span>{i === 0 ? 'Now' : localDate(t, { hour: 'numeric' })}</span>
            <span
              title={condition(h.weather_code[hour + i]).label}
              aria-label={condition(h.weather_code[hour + i]).label}
              role="img"
            >
              <WeatherIcon
                code={h.weather_code[hour + i]}
                day={Boolean(h.is_day[hour + i])}
                size={54}
              />
            </span>
            <b>{temperature(h.temperature_2m[hour + i], unit)}</b>
          </li>
        ))}
      </ol>
    </section>
  )
}

function DailyForecast({ data, unit }) {
  const d = data.daily
  const lows = d.temperature_2m_min.filter(Number.isFinite)
  const highs = d.temperature_2m_max.filter(Number.isFinite)
  const floor = Math.min(...lows),
    span = Math.max(...highs) - floor || 1
  return (
    <section className="block">
      <h2>Five-day outlook</h2>
      <ul className="days">
        {d.time.map((date, i) => {
          const low = d.temperature_2m_min[i],
            high = d.temperature_2m_max[i]
          return (
            <li key={date}>
              <span className="day-name">
                {i === 0 ? 'Today' : localDate(date, { weekday: 'short' })}
              </span>
              <WeatherIcon code={d.weather_code[i]} size={46} />
              <span className="day-condition">
                {condition(d.weather_code[i]).label}
                <small>
                  {measure(d.precipitation_probability_max[i], '%')} chance of
                  precipitation
                </small>
              </span>
              <span className="day-range">
                <span aria-label={'Low ' + temperature(low, unit)}>
                  {temperature(low, unit)}
                </span>
                <span className="bar" aria-hidden="true">
                  <span
                    style={{
                      left: ((low - floor) / span) * 100 + '%',
                      width: ((high - low) / span) * 100 + '%',
                      background:
                        'linear-gradient(90deg, ' +
                        tempColor(low) +
                        ', ' +
                        tempColor(high) +
                        ')',
                    }}
                  />
                </span>
                <b aria-label={'High ' + temperature(high, unit)}>
                  {temperature(high, unit)}
                </b>
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function WeatherDetails({ data, hour }) {
  const c = data.current,
    d = data.daily,
    visibility = hour < 0 ? null : data.hourly.visibility[hour]
  const rows = [
    ['wind', 'Wind', measure(c.wind_speed_10m, ' km/h') + ' ' + compass(c.wind_direction_10m)],
    ['drop', 'Humidity', measure(c.relative_humidity_2m, '%')],
    ['gauge', 'Pressure', measure(c.pressure_msl, ' hPa')],
    ['eye', 'Visibility', Number.isFinite(visibility) ? measure(visibility / 1000, ' km', 1) : '—'],
    ['cloud', 'Cloud cover', measure(c.cloud_cover, '%')],
    ['rain', 'Precipitation', measure(c.precipitation, ' mm', 1)],
    ['sunrise', 'Sunrise', time(d.sunrise[0])],
    ['sunset', 'Sunset', time(d.sunset[0])],
  ]
  return (
    <section className="block">
      <h2>Conditions now</h2>
      <dl className="details">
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

export default function Forecast({ city, data, unit }) {
  const hour = hourIndex(data.hourly.time, data.current.time)
  return (
    <>
      <CurrentWeather city={city} data={data} unit={unit} />
      <HourlyForecast data={data} hour={hour} unit={unit} />
      <DailyForecast data={data} unit={unit} />
      <WeatherDetails data={data} hour={hour} />
    </>
  )
}
