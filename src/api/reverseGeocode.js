const REVERSE_GEOCODING_URL = 'https://api.bigdatacloud.net/data/reverse-geocode-client';

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });

function countryName(code, fallback) {
  try {
    return code ? regionNames.of(code) : fallback;
  } catch {
    return fallback;
  }
}

export async function reverseGeocode({ latitude, longitude }, { signal } = {}) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    localityLanguage: 'en',
  });
  const response = await fetch(`${REVERSE_GEOCODING_URL}?${params}`, { signal });
  if (!response.ok) {
    throw new Error(`Reverse geocoding failed with status ${response.status}`);
  }
  const data = await response.json();

  const name = data.city || data.locality;
  if (!name) return null;
  return { name, country: countryName(data.countryCode, data.countryName ?? '') };
}
