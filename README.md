# Weather Atlas

[Open the live weather app](https://101489064-comp3123-labtest2.vercel.app/) · COMP3123 Lab Test 2 · 101489064

Weather Atlas opens with the weather in Toronto. Search for another city to see its current conditions, the next six hourly readings and a five-day outlook. All dates and daylight times follow the selected city.

![Toronto dashboard with current conditions, weather details and a five-day outlook](screenshots/toronto.png)

The top card shows the temperature, condition, feels-like temperature, today's high and low and the city's local date and time. Its colour follows the temperature, from blue when cold to red when hot, and turns dark at night. Below it are the next six hours, a five-day outlook with each day's temperature range and chance of precipitation, and the current wind, humidity, pressure, visibility, cloud cover, precipitation, sunrise and sunset.

## Run locally

Use Node.js 22.12 or later and npm. No API key or environment file is required.

```sh
git clone https://github.com/EdoiseO/101489064_comp3123_labtest2.git
cd 101489064_comp3123_labtest2
npm ci
npm run dev
```

Open the local URL printed by Vite. If you start from the ZIP, extract it and run the last two commands inside the folder containing `package.json`.

| Command | Purpose |
| --- | --- |
| `npm test` | Run the unit tests for weather formatting, API requests and observable search behaviour. |
| `npm run build` | Build the production site in `dist/`. |
| `npm run preview` | Serve the production build locally after building. |

## Find a city

Type at least two characters. Matches show a region or country so you can distinguish places with the same name. Select a match or press Enter to use the first result. Escape closes the list.

![A Tokyo search showing matching locations before selection](screenshots/city-search.png)

Use **°C** or **°F** to change the current, hourly and daily temperatures together. Wind, pressure, visibility and precipitation keep their displayed metric units. This Tokyo capture uses Fahrenheit and Tokyo local time.

![Tokyo weather in Fahrenheit after choosing the Japanese city](screenshots/tokyo-fahrenheit.png)

On a phone the page keeps the same single column, with the search box and unit switch at the top.

<img src="screenshots/mobile.png" width="260" alt="Tokyo forecast on a narrow phone screen" />

## Data and implementation

This project uses **Open-Meteo**, the alternative weather API chosen for the lab. The [Geocoding API](https://open-meteo.com/en/docs/geocoding-api) looks up names and coordinates. The [Forecast API](https://open-meteo.com/en/docs) returns current, hourly and daily model data for those coordinates with `timezone=auto`. The app requests fresh data on load and when a city is selected. A failed forecast shows a retry button. The screenshots record the values at capture time.

- React function components use `useState` for the city, units and request state. A `useEffect` in `App` loads the forecast with Fetch and aborts obsolete requests. `Forecast` receives the city, response and unit as props.
- The search box sends text into an RxJS `Subject`. A 300 ms delay avoids a request on every keystroke. `switchMap` cancels an older lookup as soon as the query changes.
- Weather codes select condition labels and [OpenWeatherMap icons](https://openweathermap.org/weather-conditions). The page uses the Bricolage Grotesque typeface, bundled with the app through Fontsource. Place names come from [GeoNames](https://www.geonames.org/) through Open-Meteo.

## Check the API in Postman

Import the [Postman collection](postman/weather-atlas.postman_collection.json) and run both requests. The geocoding check looks for Toronto, Canada and its coordinates. The forecast check validates the current temperature and weather code, hourly readings, five daily entries, local timezone and Celsius units. With the Postman CLI installed, run the same checks locally.

```sh
postman collection run postman/weather-atlas.postman_collection.json --no-report-events
```
