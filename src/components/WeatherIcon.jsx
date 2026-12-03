import { useState } from 'react'
import { condition } from '../weather.js'
import Icon from './Icon.jsx'

export default function WeatherIcon({ code, day = true, size = 40 }) {
  const { icon } = condition(code)
  const url = icon
    ? 'https://openweathermap.org/img/wn/' +
      icon +
      (day ? 'd' : 'n') +
      '@2x.png'
    : null
  const [failed, setFailed] = useState('')
  if (!url || failed === url)
    return (
      <Icon
        name={
          icon === '01' || icon === '02'
            ? 'sun'
            : ['09', '10', '11'].includes(icon)
              ? 'rain'
              : 'cloud'
        }
        size={size}
      />
    )
  return (
    <img
      className="weather-icon"
      width={size}
      height={size}
      src={url}
      alt=""
      onError={() => setFailed(url)}
    />
  )
}
