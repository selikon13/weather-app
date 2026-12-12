export const METRIC = { temperature: 'celsius', wind: 'kmh', precipitation: 'mm' };
export const IMPERIAL = { temperature: 'fahrenheit', wind: 'mph', precipitation: 'inch' };

export const UNIT_OPTIONS = [
  {
    key: 'temperature',
    label: 'Temperature',
    options: [
      { value: 'celsius', label: 'Celsius (°C)' },
      { value: 'fahrenheit', label: 'Fahrenheit (°F)' },
    ],
  },
  {
    key: 'wind',
    label: 'Wind Speed',
    options: [
      { value: 'kmh', label: 'km/h' },
      { value: 'mph', label: 'mph' },
    ],
  },
  {
    key: 'precipitation',
    label: 'Precipitation',
    options: [
      { value: 'mm', label: 'Millimeters (mm)' },
      { value: 'inch', label: 'Inches (in)' },
    ],
  },
];

export function isSystem(units, system) {
  return Object.keys(system).every((key) => units[key] === system[key]);
}

// Inputs are always metric: °C, km/h, mm.
export function formatTemperature(celsius, unit) {
  const value = unit === 'fahrenheit' ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value) || 0}°`;
}

export function formatWind(kmh, unit) {
  return unit === 'mph' ? `${Math.round(kmh / 1.609344)} mph` : `${Math.round(kmh)} km/h`;
}

export function formatPrecipitation(mm, unit) {
  return unit === 'inch' ? `${Math.round((mm / 25.4) * 100) / 100} in` : `${Math.round(mm * 10) / 10} mm`;
}
