import { useState } from 'react';
import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import WeatherMetrics from './components/WeatherMetrics.jsx';
import DailyForecast from './components/DailyForecast.jsx';
import HourlyForecast from './components/HourlyForecast.jsx';
import ErrorState from './components/ErrorState.jsx';
import { useWeather } from './hooks/useWeather.js';
import { useUnits } from './hooks/useUnits.js';
import { formatFullDate } from './utils/format.js';
import styles from './App.module.css';

export default function App() {
  const { weather, status, searchStatus, search, selectLocation, retry } = useWeather();
  const [units, setUnits] = useUnits();
  const [selectedDate, setSelectedDate] = useState(null);

  // Show the skeleton whenever a forecast is loading, including city changes.
  const data = status === 'success' ? weather : null;

  // Fall back to the first day when the stored date isn't in the new forecast.
  const activeDate = data?.daily.some((day) => day.date === selectedDate) ? selectedDate : data?.daily[0].date;

  return (
    <div className={styles.container}>
      <Header units={units} onUnitsChange={setUnits} />
      <main>
        {status === 'error' ? (
          <ErrorState onRetry={retry} />
        ) : (
          <>
            <h1 className={styles.title}>How’s the sky looking today?</h1>
            <SearchBar onSearch={search} onSelect={selectLocation} isSearching={searchStatus === 'searching'} />

            {searchStatus === 'not-found' ? (
              <p className={styles.noResults} role="status">
                No search result found!
              </p>
            ) : (
              <div className={styles.dashboard} aria-busy={!data}>
                <div className={styles.primary}>
                  <CurrentWeather
                    isLoading={!data}
                    location={data?.location.label}
                    date={data && formatFullDate(data.currentTime)}
                    temperature={data?.current.temperature}
                    weatherCode={data?.current.weatherCode}
                    temperatureUnit={units.temperature}
                  />
                  <WeatherMetrics current={data?.current} units={units} />
                  <DailyForecast days={data?.daily} temperatureUnit={units.temperature} />
                </div>
                <HourlyForecast
                  hours={data?.hourly}
                  days={data?.daily}
                  selectedDate={activeDate}
                  currentTime={data?.currentTime}
                  onSelectDate={setSelectedDate}
                  temperatureUnit={units.temperature}
                />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
