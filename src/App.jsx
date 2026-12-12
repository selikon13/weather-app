import { useState } from 'react';
import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import WeatherMetrics from './components/WeatherMetrics.jsx';
import DailyForecast from './components/DailyForecast.jsx';
import HourlyForecast from './components/HourlyForecast.jsx';
import { useWeather } from './hooks/useWeather.js';
import { formatFullDate } from './utils/format.js';
import styles from './App.module.css';

export default function App() {
  const { weather, status, searchStatus, search, retry } = useWeather();
  const [selectedDate, setSelectedDate] = useState(null);

  if (status === 'error') {
    // Placeholder; the designed error screen comes in stage 4.
    return (
      <div className={styles.container}>
        <Header />
        <main className={styles.message}>
          <h1 className={styles.title}>Something went wrong</h1>
          <button type="button" onClick={retry}>
            Retry
          </button>
        </main>
      </div>
    );
  }

  // Fall back to the first day when the stored date isn't in the new forecast.
  const activeDate = weather?.daily.some((day) => day.date === selectedDate)
    ? selectedDate
    : weather?.daily[0].date;

  return (
    <div className={styles.container}>
      <Header />
      <main>
        <h1 className={styles.title}>How’s the sky looking today?</h1>
        <SearchBar onSearch={search} isSearching={searchStatus === 'searching'} />

        {searchStatus === 'not-found' && <p className={styles.message}>No search result found!</p>}

        {weather ? (
          <div className={styles.dashboard} aria-busy={status === 'loading'}>
            <div className={styles.primary}>
              <CurrentWeather
                location={weather.location.label}
                date={formatFullDate(weather.currentTime)}
                temperature={weather.current.temperature}
                weatherCode={weather.current.weatherCode}
              />
              <WeatherMetrics current={weather.current} units={weather.units} />
              <DailyForecast days={weather.daily} />
            </div>
            <HourlyForecast
              hours={weather.hourly}
              days={weather.daily}
              selectedDate={activeDate}
              currentTime={weather.currentTime}
              onSelectDate={setSelectedDate}
            />
          </div>
        ) : (
          <p className={styles.message}>Loading…</p>
        )}
      </main>
    </div>
  );
}
