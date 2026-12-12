# Weather Now — Frontend Mentor weather app

A responsive weather app built with React and the [Open-Meteo API](https://open-meteo.com/). It is a solution to the Weather app challenge on [Frontend Mentor](https://www.frontendmentor.io).

![Screenshot of the Weather Now app showing the forecast for Berlin](./screenshot.jpg)

## Links

- Live site: https://weather-app-five-delta-77.vercel.app/
- Repository: https://github.com/selikon13/weather-app

## Features

- Search for a city, with suggestions as you type (region and country shown, so you can tell two places with the same name apart)
- Current conditions: temperature, weather icon, location and local date
- "Feels like" temperature, humidity, wind speed and precipitation
- 7-day forecast with daily highs and lows
- Hourly forecast with a day picker; today starts from the current hour
- Switch between metric and imperial, all at once or one unit at a time
- The last city you searched and your units are remembered between visits (Berlin is shown on the first visit)
- Loading skeleton, "no results" message and an API error screen with a retry button
- Layouts for mobile, tablet and desktop, from 320px wide upwards
- Keyboard support for every control: arrow keys in the menus and suggestions, Escape to close, visible focus styles

## Built with

- [React](https://react.dev/) 19 and [Vite](https://vite.dev/) 8
- CSS Modules, CSS custom properties, Flexbox and Grid
- Open-Meteo [forecast](https://open-meteo.com/en/docs) and [geocoding](https://open-meteo.com/en/docs/geocoding-api) APIs (no API key needed)

## Running locally

Requires Node.js 20.19 or newer (or 22.12+).

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## How it works

```
src/
├── api/weather.js          Open-Meteo requests; turns responses into the app's data shape
├── hooks/
│   ├── useWeather.js       current location, forecast loading, search and retry
│   ├── useLocationSearch.js  debounced search suggestions
│   ├── useUnits.js         selected units, saved to localStorage
│   └── useMenu.js          shared dropdown behaviour (keyboard, outside click)
├── components/             one component per section, each with its own CSS Module
└── utils/                  date formatting, unit conversion, icons, storage
```

Some decisions worth knowing about:

- **Units are converted in the browser.** The forecast is always fetched in metric, and switching units only changes how values are displayed, so there is no extra request.
- **Times are shown in the city's local time.** The API is called with `timezone=auto`. Its timestamps carry no offset, so they are read as wall-clock times for the selected city.
- **Requests are cancelled when they are no longer needed.** Searches and forecast requests use `AbortController`, so a slow old response can't replace a newer one.
- **The dropdowns follow the WAI-ARIA patterns.** The search box is a combobox, and the units and day pickers are menu buttons.

## Acknowledgments

Design and assets by [Frontend Mentor](https://www.frontendmentor.io). Weather data by [Open-Meteo](https://open-meteo.com/) (CC BY 4.0).
