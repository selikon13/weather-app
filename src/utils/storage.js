const LOCATION_KEY = 'weather-app:location';

export function loadLocation() {
  try {
    const saved = JSON.parse(localStorage.getItem(LOCATION_KEY));
    if (saved && Number.isFinite(saved.latitude) && Number.isFinite(saved.longitude)) {
      return saved;
    }
  } catch {
    // Ignore unreadable or blocked storage and fall back to the default.
  }
  return null;
}

export function saveLocation(location) {
  try {
    const { name, country, latitude, longitude } = location;
    localStorage.setItem(LOCATION_KEY, JSON.stringify({ name, country, latitude, longitude }));
  } catch {
    // Storage may be full or disabled; the app still works without it.
  }
}
