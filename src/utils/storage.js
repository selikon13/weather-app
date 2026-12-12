const LOCATION_KEY = 'weather-app:location';
const UNITS_KEY = 'weather-app:units';

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    // Unreadable or blocked storage: behave as if nothing was saved.
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be full or disabled; the app still works without it.
  }
}

export function loadLocation() {
  const saved = read(LOCATION_KEY);
  return saved && Number.isFinite(saved.latitude) && Number.isFinite(saved.longitude) ? saved : null;
}

export function saveLocation({ name, country, latitude, longitude }) {
  write(LOCATION_KEY, { name, country, latitude, longitude });
}

export function loadUnits(validValues) {
  const saved = read(UNITS_KEY);
  if (!saved) return null;
  const isValid = Object.entries(validValues).every(([key, values]) => values.includes(saved[key]));
  return isValid ? saved : null;
}

export function saveUnits(units) {
  write(UNITS_KEY, units);
}
