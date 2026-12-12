// Promise wrapper around the browser Geolocation API.
// Rejects with an Error whose `code` is 'unsupported', 'denied', 'unavailable' or 'timeout'.
export function getCurrentPosition({ timeout = 10000 } = {}) {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(Object.assign(new Error('Geolocation is not supported'), { code: 'unsupported' }));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      (error) => {
        const code = { 1: 'denied', 2: 'unavailable', 3: 'timeout' }[error.code] ?? 'unavailable';
        reject(Object.assign(new Error(error.message), { code }));
      },
      { timeout, maximumAge: 5 * 60 * 1000 },
    );
  });
}
