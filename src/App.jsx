import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import WeatherMetrics from './components/WeatherMetrics.jsx';
import DailyForecast from './components/DailyForecast.jsx';
import HourlyForecast from './components/HourlyForecast.jsx';
import { mockWeather } from './mockData.js';
import styles from './App.module.css';

export default function App() {
  const weather = mockWeather;

  return (
    <div className={styles.container}>
      <Header />
      <main>
        <h1 className={styles.title}>How’s the sky looking today?</h1>
        <SearchBar />
        <div className={styles.dashboard}>
          <div className={styles.primary}>
            <CurrentWeather
              location={weather.location}
              date={weather.date}
              temperature={weather.current.temperature}
              weatherCode={weather.current.weatherCode}
            />
            <WeatherMetrics current={weather.current} units={weather.units} />
            <DailyForecast days={weather.daily} />
          </div>
          <HourlyForecast hours={weather.hourly} selectedDay={weather.selectedDay} />
        </div>
      </main>
    </div>
  );
}
