// Static data matching the design, used until the API is wired up.
export const mockWeather = {
  location: 'Berlin, Germany',
  date: 'Tuesday, Aug 5, 2025',
  current: {
    temperature: 20,
    weatherCode: 0,
    feelsLike: 18,
    humidity: 46,
    wind: 14,
    precipitation: 0,
  },
  units: { wind: 'km/h', precipitation: 'mm' },
  daily: [
    { day: 'Tue', weatherCode: 61, max: 20, min: 14 },
    { day: 'Wed', weatherCode: 53, max: 21, min: 15 },
    { day: 'Thu', weatherCode: 0, max: 24, min: 14 },
    { day: 'Fri', weatherCode: 2, max: 25, min: 13 },
    { day: 'Sat', weatherCode: 95, max: 21, min: 15 },
    { day: 'Sun', weatherCode: 71, max: 25, min: 16 },
    { day: 'Mon', weatherCode: 45, max: 24, min: 15 },
  ],
  selectedDay: 'Tuesday',
  hourly: [
    { time: '3 PM', weatherCode: 3, temperature: 20 },
    { time: '4 PM', weatherCode: 2, temperature: 20 },
    { time: '5 PM', weatherCode: 0, temperature: 20 },
    { time: '6 PM', weatherCode: 3, temperature: 19 },
    { time: '7 PM', weatherCode: 71, temperature: 18 },
    { time: '8 PM', weatherCode: 45, temperature: 18 },
    { time: '9 PM', weatherCode: 71, temperature: 17 },
    { time: '10 PM', weatherCode: 3, temperature: 17 },
  ],
};
