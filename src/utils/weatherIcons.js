// Maps WMO weather codes (used by Open-Meteo) to icons and descriptions.
const ICONS = {
  sunny: { src: '/assets/images/icon-sunny.webp', label: 'Clear sky' },
  partlyCloudy: { src: '/assets/images/icon-partly-cloudy.webp', label: 'Partly cloudy' },
  overcast: { src: '/assets/images/icon-overcast.webp', label: 'Overcast' },
  fog: { src: '/assets/images/icon-fog.webp', label: 'Fog' },
  drizzle: { src: '/assets/images/icon-drizzle.webp', label: 'Drizzle' },
  rain: { src: '/assets/images/icon-rain.webp', label: 'Rain' },
  snow: { src: '/assets/images/icon-snow.webp', label: 'Snow' },
  storm: { src: '/assets/images/icon-storm.webp', label: 'Thunderstorm' },
};

export function getWeatherIcon(code) {
  if (code === 0) return ICONS.sunny;
  if (code === 1 || code === 2) return ICONS.partlyCloudy;
  if (code === 3) return ICONS.overcast;
  if (code === 45 || code === 48) return ICONS.fog;
  if (code >= 51 && code <= 57) return ICONS.drizzle;
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return ICONS.rain;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ICONS.snow;
  if (code >= 95) return ICONS.storm;
  return ICONS.overcast;
}
