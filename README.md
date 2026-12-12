# 🌤️ Weather Now

Project link: https://weather-app-five-delta-77.vercel.app/

## Description

A responsive weather app built with React and the free [Open-Meteo API](https://open-meteo.com/). Search for any city, or use your current location, to see the current conditions, a 7-day forecast and an hourly forecast. It is a solution to the Weather app challenge on [Frontend Mentor](https://www.frontendmentor.io).

## Features

1. 🔎 **City search** with suggestions as you type. Region and country are shown, so two places with the same name are easy to tell apart
2. 📍 **My location**: the crosshair button in the search field shows the weather where you are
3. 🌡️ **Current weather**: temperature, icon, local date, "feels like", humidity, wind and precipitation
4. 📅 **7-day forecast** with daily highs and lows
5. 🕒 **Hourly forecast** with a day picker. For today it shows the next 24 hours, with a label where the next day starts
6. ⚖️ **Metric and imperial units**: switch everything at once or one unit at a time
7. 💾 **Remembers your choices**: the last city and your units are saved in `localStorage`. Berlin is shown on the first visit
8. ⏳ **Loading, "no results" and error states**, with a Retry button if the API is down
9. 📱 **Fully responsive**, from 320px to large screens
10. ⌨️ **Keyboard friendly**: arrow keys in menus and suggestions, Escape to close, visible focus styles

## Installation and configuration

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/selikon13/weather-app.git
cd weather-app
npm install
npm run dev
```

Then open http://localhost:5173. No API keys are needed.

| Command | What it does |
| --- | --- |
| `npm run dev` | start the dev server |
| `npm run build` | build for production into `dist/` |
| `npm run preview` | serve the production build locally |

## Screenshots

### Desktop

![Desktop](screenshots/desktop.jpg)

### Mobile

<img src="screenshots/mobile.jpg" alt="Mobile" width="375">

## Technologies

- **React 19** with hooks, built with **Vite 8**
- **CSS Modules** and CSS custom properties, Flexbox, Grid, fluid sizes with `clamp()`
- **Open-Meteo** forecast and geocoding APIs
- **BigDataCloud** reverse geocoding, to turn your coordinates into a city name
- **Browser APIs**: Geolocation, `localStorage`, `AbortController`, `Intl`
- Deployed on **Vercel**

## Structure

```
src/
  api/          requests to Open-Meteo and BigDataCloud
  components/   one folder per component: Component.jsx, Component.module.css, index.js
  hooks/        weather loading, search suggestions, units, dropdown behaviour
  styles/       global styles and the shared dropdown styles
  utils/        dates, unit conversion, weather icons, geolocation, storage
public/assets/  fonts and images
docs/           the Frontend Mentor designs and style guide
screenshots/    images for this README
```

## How it works

- **Units are converted in the browser.** The forecast is always loaded in metric, so switching units is instant and doesn't need a new request.
- **Times are in the city's local time.** The API is called with `timezone=auto`, and its times are shown as they are.
- **Old requests are cancelled.** Search and forecast requests use `AbortController`, so a slow old response can't replace a newer one.
- **Accessible dropdowns.** The search box follows the WAI-ARIA combobox pattern, and the units and day pickers follow the menu button pattern.

## Acknowledgments

Design and assets by [Frontend Mentor](https://www.frontendmentor.io). Weather data by [Open-Meteo](https://open-meteo.com/) (CC BY 4.0). Reverse geocoding by [BigDataCloud](https://www.bigdatacloud.com/).
