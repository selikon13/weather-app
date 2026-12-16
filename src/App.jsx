import { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherMetrics from './components/WeatherMetrics';
import DailyForecast from './components/DailyForecast';
import HourlyForecast from './components/HourlyForecast';
import ErrorState from './components/ErrorState';
import { useWeather } from './hooks/useWeather.js';
import { useUnits } from './hooks/useUnits.js';
import { formatFullDate } from './utils/format.js';
import styles from './App.module.css';

const LOCATE_ERRORS = {
  denied: 'Location access is blocked. Allow it in your browser or search for a city.',
  unavailable: 'We couldn’t find your location. Try again or search for a city.',
};

export default function App() {
  const { weather, status, searchStatus, locateStatus, search, selectLocation, locate, retry } = useWeather();
  const [units, setUnits] = useUnits();
  const [selectedDate, setSelectedDate] = useState(null);

  const data = status === 'success' ? weather : null;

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
            <SearchBar
              onSearch={search}
              onSelect={selectLocation}
              onLocate={locate}
              isSearching={searchStatus === 'searching'}
              isLocating={locateStatus === 'locating'}
            />

            {LOCATE_ERRORS[locateStatus] && (
              <p className={styles.notice} role="alert">
                {LOCATE_ERRORS[locateStatus]}
              </p>
            )}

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
      <footer className={styles.footer}>
        Weather data by{' '}
        <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
          Open-Meteo
        </a>{' '}
        (
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
          CC BY 4.0
        </a>
        )
      </footer>
    </div>
  );
}
