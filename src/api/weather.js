const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export const DEFAULT_LOCATION = {
  name: 'Berlin',
  country: 'Germany',
  latitude: 52.52437,
  longitude: 13.41053,
};

async function getJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

// Returns up to `count` matching places, or an empty array when nothing matches.
export async function searchLocations(query, { count = 5, signal } = {}) {
  const params = new URLSearchParams({
    name: query,
    count: String(count),
    language: 'en',
    format: 'json',
  });
  const data = await getJson(`${GEOCODING_URL}?${params}`, signal);

  return (data.results ?? []).map((place) => ({
    id: place.id,
    name: place.name,
    country: place.country ?? '',
    region: place.admin1 ?? '',
    latitude: place.latitude,
    longitude: place.longitude,
  }));
}

export async function fetchForecast(location, { signal } = {}) {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m',
    hourly: 'temperature_2m,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
    forecast_days: '7',
  });
  const data = await getJson(`${FORECAST_URL}?${params}`, signal);
  return toWeather(data, location);
}

// Times come back in the location's local time without an offset
// ("2025-08-05T15:00"), so they are parsed as wall-clock times.
function toWeather(data, location) {
  const { current, daily, hourly } = data;

  // Values stay in metric (°C, km/h, mm) and unrounded; display code converts them.
  return {
    location: {
      ...location,
      label: [location.name, location.country].filter(Boolean).join(', '),
    },
    currentTime: current.time,
    current: {
      temperature: current.temperature_2m,
      feelsLike: current.apparent_temperature,
      humidity: Math.round(current.relative_humidity_2m),
      wind: current.wind_speed_10m,
      precipitation: current.precipitation,
      weatherCode: current.weather_code,
    },
    daily: daily.time.map((date, i) => ({
      date,
      weatherCode: daily.weather_code[i],
      max: daily.temperature_2m_max[i],
      min: daily.temperature_2m_min[i],
    })),
    hourly: hourly.time.map((time, i) => ({
      time,
      date: time.slice(0, 10),
      weatherCode: hourly.weather_code[i],
      temperature: hourly.temperature_2m[i],
    })),
  };
}
